import { useRef } from 'react';
import { prefersReducedMotion } from '../../three/webglUtils.js';

export default function TiltCard({ children, className = '', maxTilt = 5.5 }) {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    if (prefersReducedMotion() || e.pointerType !== 'mouse') return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = -(py - 0.5) * maxTilt * 2;
    node.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;
    node.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    node.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`surface-glow-host transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
