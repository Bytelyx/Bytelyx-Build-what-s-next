import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Ctafinal() {
  const stageRef = useRef(null);
  const btnRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const s = stageRef.current;
    const b = btnRef.current;
    if (!s || !b) return;

    const handleStageMove = (e) => {
      const r = s.getBoundingClientRect();
      s.style.setProperty('--mx', `${e.clientX - r.left}px`);
      s.style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    const handleBtnMove = (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px,${(e.clientY - r.top - r.height / 2) * 0.2}px)`;
    };

    const handleBtnLeave = () => {
      b.style.transform = '';
    };

    s.addEventListener('pointermove', handleStageMove);
    b.addEventListener('pointermove', handleBtnMove);
    b.addEventListener('pointerleave', handleBtnLeave);

    return () => {
      s.removeEventListener('pointermove', handleStageMove);
      b.removeEventListener('pointermove', handleBtnMove);
      b.removeEventListener('pointerleave', handleBtnLeave);
    };
  }, []);

  const handleContactClick = () => {
    navigate('/contact');
  };

  return (
    <section className="stage" id="stage" ref={stageRef}>
      <div className="core"></div>
      <div className="ring"></div>
      <div className="ring"></div>
      <div className="ring"></div>
      <div className="content">
        <span className="eyebrow r">Your move</span>
        <h1 className="r">
          Your idea deserves to <span>exist.</span>
        </h1>
        <p className="r">
          Tell us what you’re imagining. We’ll shape it into something refined, fast, and built to last.
        </p>
        <div className="r">
          <button
            type="button"
            className="glass-pill-btn"
            id="btn"
            ref={btnRef}
            onClick={handleContactClick}
          >
            <span className="glass-shine" aria-hidden="true"></span>
            <span className="rim-glint top-left" aria-hidden="true"></span>
            <span className="rim-glint bottom-right" aria-hidden="true"></span>

            <span className="btn-label">Start a project</span>

            <span className="glass-orb">
              <span className="orb-inner">
                <svg viewBox="0 0 24 24">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </span>
            </span>
          </button>
          <span className="note">Free consultation · Reply within 24 hours</span>
        </div>
      </div>
    </section>
  );
}