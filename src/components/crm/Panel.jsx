// Har dark card/panel ka common wrapper
const Panel = ({ title, right, children, className = "" }) => (
  <div
    className={`flex min-h-0 flex-col rounded-xl bg-[#171934] p-4 sm:p-5 ${className}`}
  >
    {(title || right) && (
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h3 className="text-[11px] font-bold text-white">{title}</h3>
        {right}
      </div>
    )}
    {children}
  </div>
);

export default Panel;
