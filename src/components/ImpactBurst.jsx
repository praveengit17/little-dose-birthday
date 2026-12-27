const PARTICLES = [
  { angle: 0, distance: 120, size: 10, color: '#ff6b9e', shape: 'circle' },
  { angle: 28, distance: 155, size: 12, color: '#ffd166', shape: 'star' },
  { angle: 56, distance: 110, size: 8, color: '#ffffff', shape: 'circle' },
  { angle: 85, distance: 145, size: 11, color: '#ff9ec0', shape: 'heart' },
  { angle: 118, distance: 135, size: 13, color: '#ffd166', shape: 'star' },
  { angle: 148, distance: 115, size: 9, color: '#e84a80', shape: 'circle' },
  { angle: 180, distance: 150, size: 12, color: '#ff9ec0', shape: 'heart' },
  { angle: 212, distance: 125, size: 10, color: '#ffffff', shape: 'circle' },
  { angle: 242, distance: 160, size: 13, color: '#ffd166', shape: 'star' },
  { angle: 272, distance: 115, size: 9, color: '#ff6b9e', shape: 'circle' },
  { angle: 304, distance: 145, size: 12, color: '#ff9ec0', shape: 'heart' },
  { angle: 332, distance: 130, size: 10, color: '#ffffff', shape: 'star' },
];

export default function ImpactBurst() {
  return (
    <div className="impact-burst" aria-hidden="true">
      <div className="impact-ring ring-outer" />
      <div className="impact-ring ring-inner" />
      {PARTICLES.map((p, index) => {
        const rad = (p.angle * Math.PI) / 180;
        const tx = Math.cos(rad) * p.distance;
        const ty = Math.sin(rad) * p.distance;

        return (
          <span
            key={index}
            className={`burst-particle shape-${p.shape}`}
            style={{
              '--tx': `${tx}px`,
              '--ty': `${ty}px`,
              '--p-size': `${p.size}px`,
              '--p-color': p.color,
            }}
          />
        );
      })}
    </div>
  );
}