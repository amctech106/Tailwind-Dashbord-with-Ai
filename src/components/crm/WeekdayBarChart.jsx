import Panel from "./Panel";
import ChartBox from "./ChartBox";

const data = [
  { day: "Mon", v: 0.65 },
  { day: "Tue", v: 0.13 },
  { day: "Wed", v: 0.9 },
  { day: "Thu", v: 0.49 },
  { day: "Fri", v: 1 },
  { day: "Sat", v: 0.65 },
];

const L = 6, B = 20, T = 8;

const Chart = ({ W, H }) => {
  const slot = (W - L * 2) / data.length;
  const barW = Math.min(slot * 0.64, 30);
  const ph = H - B - T;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
      <defs>
        <linearGradient id="gBar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#19e8e0" />
          <stop offset="1" stopColor="#6a5ee0" />
        </linearGradient>
      </defs>

      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`h${i}`} x1={L} x2={W - L} y1={T + (ph / 8) * i} y2={T + (ph / 8) * i} stroke="#272a4c" />
      ))}
      {Array.from({ length: data.length + 1 }).map((_, i) => (
        <line key={`v${i}`} x1={L + slot * i} x2={L + slot * i} y1={T} y2={T + ph} stroke="#272a4c" />
      ))}

      {data.map((d, i) => {
        const h = d.v * (ph - 4);
        const x = L + slot * i + (slot - barW) / 2;
        return (
          <g key={d.day}>
            <rect x={x} y={T + ph - h} width={barW} height={h} rx="2" fill="url(#gBar)" />
            <text x={x + barW / 2} y={H - 6} textAnchor="middle" fontSize="7.5" fill="#8c90b4">
              {d.day}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const WeekdayBarChart = () => (
  <Panel title="Number of Tickets / Week Day" className="h-[330px] xl:h-auto">
    <ChartBox className="mt-1">{(w, h) => <Chart W={w} H={h} />}</ChartBox>
  </Panel>
);

export default WeekdayBarChart;
