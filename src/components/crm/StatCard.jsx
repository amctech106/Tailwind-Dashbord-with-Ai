// Upar wale 2 gradient cards (Avg First Reply Time / Avg Full Resolve Time)
const StatCard = ({ label, hours, minutes, gradient }) => (
  <div
    className={`flex min-h-[104px] flex-col justify-center rounded-xl px-5 shadow-lg ${gradient}`}
  >
    <p className="text-[10px] text-white/90">{label}</p>
    <p className="mt-1 flex items-baseline text-white">
      <span className="text-[30px] font-bold leading-none">{hours}</span>
      <span className="mx-1.5 text-[10px] text-white/80">h</span>
      <span className="text-[30px] font-bold leading-none">{minutes}</span>
      <span className="ml-1.5 text-[10px] text-white/80">min</span>
    </p>
  </div>
);

export default StatCard;
