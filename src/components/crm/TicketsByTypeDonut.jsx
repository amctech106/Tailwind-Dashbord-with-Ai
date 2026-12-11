import Panel from "./Panel";

const R = 52, SW = 26, C = 2 * Math.PI * R, CX = 75, CY = 75;
const segments = [
  { label: "Setup", value: 25, color: "#13719b" },
  { label: "Sales", value: 12, color: "#18e6ee" },
  { label: "Features", value: 19, color: "#0a50ff" },
  { label: "Bug", value: 44, color: "#1a8cff" },
];
const legend = [
  { label: "Sales", color: "#18e6ee" },
  { label: "Setup", color: "#13719b" },
  { label: "Bug", color: "#1a8cff" },
  { label: "Features", color: "#0a50ff" },
];

const TicketsByTypeDonut = () => {
  let acc = 0;
  return (
    <Panel title="Tickets By Type" className="min-h-[240px] xl:min-h-0">
      <div className="flex flex-1 items-center">
        <svg viewBox="0 0 150 150" className="h-[150px] w-[150px]">
          {segments.map((s) => {
            const start = acc;
            acc += s.value;
            const len = (s.value / 100) * C;
            const mid = ((start + s.value / 2) / 100) * 2 * Math.PI - Math.PI / 2;
            return (
              <g key={s.label}>
                <circle
                  cx={CX} cy={CY} r={R} fill="none" stroke={s.color} strokeWidth={SW}
                  strokeDasharray={`${len - 1.5} ${C - len + 1.5}`}
                  strokeDashoffset={-(start / 100) * C}
                  transform={`rotate(-90 ${CX} ${CY})`}
                />
                <text
                  x={CX + R * Math.cos(mid)} y={CY + R * Math.sin(mid) + 2.5}
                  textAnchor="middle" fontSize="7" fill="#08122e"
                >
                  {s.value}%
                </text>
              </g>
            );
          })}
        </svg>

        <ul className="ml-6 space-y-2.5">
          {legend.map((l) => (
            <li key={l.label} className="flex items-center gap-2 text-[8px] text-[#c7cae6]">
              <span
                className="h-[11px] w-[11px] rounded-full border-[3px]"
                style={{ borderColor: l.color }}
              />
              {l.label}
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
};

export default TicketsByTypeDonut;
