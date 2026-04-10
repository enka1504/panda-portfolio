const fract = (value: number) => value - Math.floor(value);
const seed = (n: number) => fract(Math.sin(n * 91.2218) * 43758.5453);

const stars = Array.from({ length: 84 }, (_, index) => ({
  left: `${seed(index + 1) * 100}%`,
  top: `${seed(index + 101) * 100}%`,
  size: 1 + Math.floor(seed(index + 201) * 3),
  delay: `${seed(index + 301) * 6}s`,
  duration: `${3 + seed(index + 401) * 5}s`,
  opacity: 0.25 + seed(index + 501) * 0.75,
}));

const orbiters = Array.from({ length: 5 }, (_, index) => ({
  radius: 96 + index * 28,
  size: 7 + (index % 3) * 3,
  duration: `${20 + index * 5}s`,
  delay: `${-index * 1.4}s`,
  color: index % 2 === 0 ? 'rgba(34,211,238,0.88)' : 'rgba(96,165,250,0.84)',
}));

export function GalaxyBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden bg-[#01030c]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(8,47,73,0.22),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(76,29,149,0.14),transparent_24%),linear-gradient(180deg,rgba(1,3,12,0.84),rgba(0,0,0,0.98))]" />

      <div className="galaxy galaxy-main" />
      <div className="galaxy galaxy-secondary" />
      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />

      <div className="absolute inset-0">
        {stars.map((star) => (
          <span
            key={`${star.left}-${star.top}`}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      <div className="galaxy-orbit" style={{ left: '76%', top: '16%' }}>
        {orbiters.map((orbiter) => (
          <span
            key={`${orbiter.radius}-${orbiter.size}`}
            className="orbiter"
            style={{
              width: orbiter.size,
              height: orbiter.size,
              background: orbiter.color,
              boxShadow: `0 0 14px ${orbiter.color}`,
              ['--orbit-radius' as string]: `${orbiter.radius}px`,
              animationDuration: orbiter.duration,
              animationDelay: orbiter.delay,
            }}
          />
        ))}
      </div>

      <div className="shooting shooting-one" />
    </div>
  );
}
