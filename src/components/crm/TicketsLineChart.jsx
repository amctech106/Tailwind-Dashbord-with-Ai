import Panel from "./Panel";
import ChartBox from "./ChartBox";
import { smoothPath } from "../../utils/chartUtils";

// [x position (0 se 1), value]
const solved = [
  [0, 20], [0.08, 34], [0.14, 44], [0.22, 40], [0.3, 36], [0.38, 40],
  [0.46, 44], [0.53, 50], [0.62, 68], [0.7, 56], [0.76, 50], [0.82, 53],
  [0.88, 50], [0.94, 53], [1, 59],
];
const created = [
  [0, 20], [0.08, 31], [0.14, 38], [0.22, 33], [0.3, 31], [0.38, 35],
  [0.46, 38], [0.53, 42], [0.62, 60], [0.7, 52], [0.76, 46], [0.82, 48],
  [0.88, 44], [0.94, 46], [1, 50],
];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
const yTicks = [90, 80, 70, 60, 50, 40, 30, 20];

const L = 30, R = 4, T = 8, B = 22;

const Legend = () => (
  <div className="flex items-center gap-5 text-[8px] text-[#8c90b4]">
    <span className="flex items-center gap-2">
      Tickets Solved
      <span className="h-[2px] w-6 rounded bg-[#4cc3f0]" />
    </span>
    <span className="flex items-center gap-2">
      Tickets Created
      <span className="w-6 border-t-2 border-dotted border-[#b24df0]" />
    </span>
  </div>
);

const Chart = ({ W, H }) => {
  const pw = W - L - R;
  const ph = H - T - B;
  const X = (f) => L + f * pw;
  const Y = (v) => T + (1 - (v - 20) / 70) * ph;
  const toPts = (arr) => arr.map(([f, v]) => [X(f), Y(v)]);
  const peakX = X(0.62);
  const peakY = Y(68);

  return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={Y(t)} y2={Y(t)} stroke="#2a2d50" strokeWidth="1" />
            <text x={L - 8} y={Y(t) + 3} textAnchor="end" fontSize="7.5" fill="#8c90b4">
              {t}
            </text>
          </g>
        ))}
        {months.map((m, i) => (
          <g key={m}>
            <line x1={X(i / 6)} x2={X(i / 6)} y1={T} y2={T + ph} stroke="#2a2d50" strokeWidth="1" />
            <text x={X(i / 6)} y={H - 6} textAnchor={i === 6 ? "end" : "middle"} fontSize="7.5" fill="#8c90b4">
              {m}
            </text>
          </g>
        ))}

        <path d={smoothPath(toPts(created))} fill="none" stroke="#b24df0" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="0.5 3.5" />
        <path d={smoothPath(toPts(solved))} fill="none" stroke="#4cc3f0" strokeWidth="1.6" />

        {/* peak marker */}
        <circle cx={peakX} cy={peakY} r="7" fill="#1fd1d6" fillOpacity="0.3" />
        <circle cx={peakX} cy={peakY} r="4.5" fill="#1fb7c4" stroke="#aef4f4" strokeWidth="1" />

        {/* tooltip */}
        <g transform={`translate(${peakX - 28}, ${peakY - 34})`}>
          <rect width="56" height="19" rx="3" fill="#c26bf2" />
          <path d="M24 19 L28 24 L32 19 Z" fill="#c26bf2" />
          <text x="28" y="13" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">
            Max - 68
          </text>
        </g>
      </svg>
  );
};

const TicketsLineChart = () => (
  <Panel
    title="Tickets Created vs Tickets Solved"
    right={<Legend />}
    className="h-[260px] xl:h-auto"
  >
    <ChartBox>{(w, h) => <Chart W={w} H={h} />}</ChartBox>
  </Panel>
);

export default TicketsLineChart;
