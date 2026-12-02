export const technologies = [
  {
    name: 'MongoDB',
    src: 'https://cdn.simpleicons.org/mongodb/47A248',
  },
  {
    name: 'Express.js',
    src: 'https://cdn.simpleicons.org/express/FFFFFF',
  },
  {
    name: 'React.js',
    src: 'https://cdn.simpleicons.org/react/61DAFB',
  },
  {
    name: 'Node.js',
    src: 'https://cdn.simpleicons.org/nodedotjs/339933',
  },
  {
    name: 'JavaScript',
    src: 'https://cdn.simpleicons.org/javascript/F7DF1E',
  },
  {
    name: 'HTML5',
    src: 'https://cdn.simpleicons.org/html5/E34F26',
  },
  {
    name: 'CSS3',
    src: 'https://cdn.simpleicons.org/css/1572B6',
  },
  {
    name: 'Tailwind CSS',
    src: 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
  },
  {
    name: 'GSAP',
    src: 'https://cdn.simpleicons.org/greensock/88CE02',
  },
  {
    name: 'Three.js',
    src: 'https://cdn.simpleicons.org/threedotjs/FFFFFF',
  },
  {
    name: 'Framer Motion',
    src: 'https://cdn.simpleicons.org/framer/0055FF',
  },
  {
    name: 'Flutter',
    src: 'https://cdn.simpleicons.org/flutter/02569B',
  },
  {
    name: 'Dart',
    src: 'https://cdn.simpleicons.org/dart/0175C2',
  },
  {
    name: 'Firebase',
    src: 'https://cdn.simpleicons.org/firebase/FFCA28',
  },
  {
    name: 'Android',
    src: 'https://cdn.simpleicons.org/android/3DDC84',
  },
  {
    name: 'macOS',
    src: 'https://cdn.simpleicons.org/macos/FFFFFF',
  },
  {
    name: 'iOS',
    src: 'https://cdn.simpleicons.org/ios/FFFFFF',
  },
  {
    name: 'Git',
    src: 'https://cdn.simpleicons.org/git/F05032',
  },
  {
    name: 'GitHub',
    src: 'https://cdn.simpleicons.org/github/FFFFFF',
  },
  {
    name: 'Postman',
    src: 'https://cdn.simpleicons.org/postman/FF6C37',
  },
];

export function getMarqueeTechnologies(repeatCount = 3) {
  const safeCount = Math.max(1, Number(repeatCount) || 1);
  return Array.from({ length: safeCount }, () => technologies).flat();
}

export const marqueeTechnologies = getMarqueeTechnologies(3);

export default technologies;