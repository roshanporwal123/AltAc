import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { prefersReducedMotion } from '../../three/webglUtils.js';

export default function MagneticButton({
  children,
  to,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  ariaLabel,
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (disabled || prefersReducedMotion() || e.pointerType !== 'mouse') return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    node.style.transform = `translate3d(${relX * 6}px, ${relY * 5}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const baseClasses =
    'group relative inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full text-sm font-medium transition-[background-color,border-color,color,box-shadow,opacity] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62C9F5] focus-visible:ring-offset-2 min-h-[44px]';

  let variantClasses = '';
  if (variant === 'primary') {
    variantClasses =
      'bg-gradient-to-r from-[#315FEA] to-[#7357E8] text-white px-6 py-2.5 shadow-[0_14px_28px_-14px_rgba(49,95,234,0.68)] hover:shadow-[0_18px_34px_-12px_rgba(115,87,232,0.78)]';
  } else if (variant === 'secondary-dark') {
    variantClasses =
      'border border-[#B8A9FF]/35 bg-[#172554]/65 text-white px-6 py-2.5 hover:border-[#62C9F5] hover:bg-[#172554]';
  } else if (variant === 'secondary') {
    variantClasses =
      'border border-[#172554]/20 bg-white text-[#172554] px-6 py-2.5 shadow-[0_8px_20px_-16px_rgba(23,37,84,0.35)] hover:border-[#315FEA] hover:bg-[#E8F0FF]/55';
  } else {
    variantClasses = 'text-[#315FEA] px-4 py-2 hover:text-[#7357E8]';
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="inline-block transition-transform duration-200 ease-out"
    >
      {to ? (
        <Link to={to} className={`${baseClasses} ${variantClasses} ${className}`} aria-label={ariaLabel}>
          {children}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`${baseClasses} ${variantClasses} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
        >
          {children}
        </button>
      )}
    </div>
  );
}
