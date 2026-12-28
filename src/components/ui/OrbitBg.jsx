import "./OrbitBg.css";

const bubbles = [
  [0, 70], [30, 35], [65, 90], [100, 45], [140, 100], [175, 35],
  [210, 80], [245, 50], [285, 110], [320, 40],
];

const stars = Array.from({ length: 60 }, (_, i) => ({
  left: `${(i * 37.7) % 100}%`,
  top: `${(i * 61.3) % 100}%`,
  animationDelay: `${(i % 10) * 0.3}s`,
}));

export default function OrbitBg() {
  return (
    <div aria-hidden="true" className="orbit-bg">
      {stars.map((s, i) => <i key={i} className="orbit-bg__star" style={s} />)}
      <div className="orbit-bg__ring">
        {bubbles.map(([angle, size]) => (
          <span
            key={angle}
            className="orbit-bg__bubble"
            style={{
              left: `${50 + 50 * Math.cos((angle * Math.PI) / 180)}%`,
              top: `${50 + 50 * Math.sin((angle * Math.PI) / 180)}%`,
              "--size": `${size}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}