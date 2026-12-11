import Panel from "./Panel";
import ChartBox from "./ChartBox";
import { smoothPath } from "../../utils/chartUtils";

// [x position (0 se 1), height value]
const front = [
  [0, 72], [0.12, 68], [0.25, 52], [0.38, 32], [0.55, 14], [0.68, 42],
  [0.8, 64], [0.9, 50], [1, 38],
];
const back = [
  [0, 60], [0.15, 54], [0.3, 38], [0.45, 22], [0.55, 10], [0.7, 30],
  [0.82, 50], [0.92, 32], [1, 24],
];

const Chart = ({ W, H }) => {
  const Y = (v) => ((24 + v * 0.78) / 125) * H;
  const toPts = (a) => a.map(([f, v]) => [f * W, Y(v)]);
  const close = (d) => `${d} L ${W} ${H} L 0 ${H} Z`;
  const peakX = 0.55 * W;
  const peakY = Y(14);

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
      <defs>
        <linearGradient id="gBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a56e8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#3d2f8f" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="gFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f86e0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#1b3f78" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="gTip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1fdad0" />
          <stop offset="1" stopColor="#3b8de0" />
        </linearGradient>
      </defs>
      <path d={close(smoothPath(toPts(back)))} fill="url(#gBack)" />
      <path d={close(smoothPath(toPts(front)))} fill="url(#gFront)" />
      <path d={smoothPath(toPts(front))} fill="none" stroke="#6bb4f5" strokeWidth="1.5" />

      <g transform={`translate(${peakX - 28}, ${Math.max(peakY - 32, 0)})`}>
        <rect width="46" height="22" rx="2" fill="url(#gTip)" />
        <text x="23" y="9" textAnchor="middle" fontSize="5.5" fill="#d9fffb">
          Average
        </text>
        <text x="23" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">
          2.5 hours
        </text>
      </g>
      <circle cx={peakX} cy={peakY} r="7" fill="#3aa0e8" fillOpacity="0.35" />
      <circle cx={peakX} cy={peakY} r="4" fill="#2f8fe0" stroke="#d8ecff" strokeWidth="1" />
    </svg>
  );
};

const ReplyTimeAreaChart = () => (
  <Panel title="First Reply and Full Resolve Time" className="h-[270px] md:h-auto xl:h-auto">
    <ChartBox className="mt-2 min-h-[100px]">{(w, h) => <Chart W={w} H={h} />}</ChartBox>
    <div className="mt-3 flex h-[32px] shrink-0 items-center justify-between rounded-lg bg-[#212446] px-3">
      <span className="text-[8px] text-white">View full statement</span>
      <span className="text-[12px] font-bold leading-none tracking-widest text-[#2f9cff]">...</span>
    </div>
  </Panel>
);

export default ReplyTimeAreaChart;
