export default function NodeNetwork() {
  const nodes = [
    { x: 60, y: 90, r: 5, delay: "0s" },
    { x: 220, y: 40, r: 7, delay: "0.4s" },
    { x: 360, y: 130, r: 5, delay: "0.8s" },
    { x: 160, y: 220, r: 6, delay: "1.2s" },
    { x: 330, y: 260, r: 4, delay: "0.6s" },
    { x: 40, y: 260, r: 4, delay: "1s" },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [1, 3],
    [3, 0],
    [3, 4],
    [3, 5],
  ];

  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      role="img"
      aria-label="Illustration of connected network nodes"
    >
      <defs>
        <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4C6FFF" />
          <stop offset="100%" stopColor="#8B3FF0" />
        </linearGradient>
      </defs>

      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="url(#edgeGrad)"
          strokeWidth="1.5"
          strokeOpacity="0.35"
        />
      ))}

      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill="url(#edgeGrad)"
          className="animate-pulse"
          style={{ animationDelay: n.delay, animationDuration: "3s" }}
        />
      ))}
    </svg>
  );
}
