import Panel from "./Panel";

const R = 55, SW = 13, C = 2 * Math.PI * R, CX = 75, CY = 75;
const NEW = 37.2; // % New Tickets
const RET = 62.8; // % Returned Tickets

const NewVsReturnedDonut = () => {
  const newLen = (NEW / 100) * C;
  const retLen = (RET / 100) * C;
  return (
    <Panel title="New Tickets vs Returned Tickets" className="min-h-[240px] xl:min-h-0">
      <div className="relative flex flex-1 items-center">
        <svg viewBox="0 0 150 150" className="h-[150px] w-[150px]">
          <circle cx={CX} cy={CY} r={R - 12} fill="none" stroke="#b60fd0" strokeOpacity="0.6" strokeWidth="1" />
          <circle
            cx={CX} cy={CY} r={R} fill="none" stroke="#c400d6" strokeWidth={SW}
            strokeDasharray={`${retLen - 2} ${C - retLen + 2}`}
            strokeDashoffset={-newLen}
            transform={`rotate(-90 ${CX} ${CY})`}
          />
          <circle
            cx={CX} cy={CY} r={R} fill="none" stroke="#9a1fff" strokeWidth={SW + 3}
            strokeDasharray={`${newLen - 2} ${C - newLen + 2}`}
            transform={`rotate(-90 ${CX} ${CY})`}
          />
          <text x={CX} y={CY - 2} textAnchor="middle" fontSize="7.5" fill="#fff">
            Returned Tickets
          </text>
          <text x={CX} y={CY + 10} textAnchor="middle" fontSize="8.5" fill="#fff">
            1.200
          </text>
        </svg>

        <ul className="absolute bottom-0 right-0 space-y-2">
          <li className="flex items-center gap-2">
            <span className="h-[11px] w-[11px] rounded-full border-[3px] border-[#a020f0]" />
            <span className="text-[7px] leading-tight text-[#8c90b4]">
              {NEW}%
              <br />
              <span className="text-[8px] text-white">New Tickets</span>
            </span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-[11px] w-[11px] rounded-full border-[3px] border-[#c400d6]" />
            <span className="text-[7px] leading-tight text-[#8c90b4]">
              {RET}%
              <br />
              <span className="text-[8px] text-white">Returned Tickets</span>
            </span>
          </li>
        </ul>
      </div>
    </Panel>
  );
};

export default NewVsReturnedDonut;
