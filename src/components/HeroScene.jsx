import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const styles = getComputedStyle(container);
    const getVar = (name, fallback) =>
      styles.getPropertyValue(name).trim() || fallback;

    const sceneConfig = {
      fov: Number(getVar('--scene-fov', '60')),
      near: Number(getVar('--scene-near', '0.1')),
      far: Number(getVar('--scene-far', '1000')),
      cameraZ: Number(getVar('--scene-camera-z', '80')),
      particleCount: Number(getVar('--scene-particle-count', '200')),
      spreadX: Number(getVar('--scene-spread-x', '140')),
      spreadY: Number(getVar('--scene-spread-y', '80')),
      spreadZ: Number(getVar('--scene-spread-z', '60')),
      pointSize: Number(getVar('--scene-point-size', '1.8')),
      pointOpacity: Number(getVar('--scene-point-opacity', '0.65')),
      rotY: Number(getVar('--scene-rot-y', '0.0008')),
      rotX: Number(getVar('--scene-rot-x', '0.0004')),
      swayRange: Number(getVar('--scene-sway-range', '20')),
      swayScale: Number(getVar('--scene-sway-scale', '0.5')),
      swayEase: Number(getVar('--scene-sway-ease', '0.05')),
      colorBlue: getVar('--accent-blue', '#307FE2'),
      colorCyan: getVar('--accent-cyan', '#05C3DE'),
      colorViolet: getVar('--accent-violet', '#7784F8'),
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      sceneConfig.fov,
      container.clientWidth / container.clientHeight,
      sceneConfig.near,
      sceneConfig.far
    );
    camera.position.z = sceneConfig.cameraZ;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(sceneConfig.particleCount * 3);
    const colors = new Float32Array(sceneConfig.particleCount * 3);

    const color1 = new THREE.Color(sceneConfig.colorBlue);
    const color2 = new THREE.Color(sceneConfig.colorCyan);
    const color3 = new THREE.Color(sceneConfig.colorViolet);

    for (let i = 0; i < sceneConfig.particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * sceneConfig.spreadX;
      positions[i * 3 + 1] = (Math.random() - 0.5) * sceneConfig.spreadY;
      positions[i * 3 + 2] = (Math.random() - 0.5) * sceneConfig.spreadZ;

      const mixedColor = i % 3 === 0 ? color1 : i % 3 === 1 ? color2 : color3;
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: sceneConfig.pointSize,
      vertexColors: true,
      transparent: true,
      opacity: sceneConfig.pointOpacity,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (e.clientX / innerWidth - 0.5) * sceneConfig.swayRange;
      mouseY = (e.clientY / innerHeight - 0.5) * sceneConfig.swayRange;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      particles.rotation.y += sceneConfig.rotY;
      particles.rotation.x += sceneConfig.rotX;

      camera.position.x +=
        (mouseX * sceneConfig.swayScale - camera.position.x) *
        sceneConfig.swayEase;
      camera.position.y +=
        (-mouseY * sceneConfig.swayScale - camera.position.y) *
        sceneConfig.swayEase;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="bytelyx-hero-scene pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden"/>
  );
}

export default HeroScene;