/**
 * Lightweight hero backdrop: CSS grid, ambient glows, a scan line and a pulsing
 * node graph. No canvas and no JS, so it costs nothing on the main thread.
 */
const nodes = [
  { x: 8, y: 22 },
  { x: 22, y: 68 },
  { x: 35, y: 30 },
  { x: 52, y: 78 },
  { x: 64, y: 18 },
  { x: 78, y: 55 },
  { x: 90, y: 28 },
  { x: 94, y: 80 },
];

const links: Array<[number, number]> = [
  [0, 2], [2, 1], [2, 4], [1, 3], [3, 5], [4, 5], [4, 6], [5, 7], [6, 7],
];

export function CyberBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_40%,transparent_100%)]" />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-cyan/10 blur-[120px]" />
      <div className="absolute -bottom-40 right-[-10%] h-[380px] w-[520px] rounded-full bg-green/[0.06] blur-[120px]" />

      <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
        {links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="var(--color-cyan)"
            strokeOpacity="0.16"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <span
          key={i}
          className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 animate-pulse-soft rounded-full bg-cyan shadow-[0_0_12px_var(--color-cyan)]"
          style={{ left: `${n.x}%`, top: `${n.y}%`, animationDelay: `${i * 0.4}s` }}
        />
      ))}

      <div className="absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-cyan/[0.06] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}
