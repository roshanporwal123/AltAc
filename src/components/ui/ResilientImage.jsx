import { useState } from 'react';
import { Layers } from 'lucide-react';

export default function ResilientImage({
  src,
  alt,
  className = '',
  accentFrom = '#315FEA',
  accentTo = '#7357E8',
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 text-[#172554] ${className}`}
        style={{
          background: `radial-gradient(circle at 28% 24%, ${accentFrom}33, transparent 60%), radial-gradient(circle at 75% 75%, ${accentTo}2a, #E8F0FF 78%)`,
        }}
      >
        <Layers className="w-8 h-8 opacity-75 text-[#315FEA]" />
        <span className="text-xs px-4 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
