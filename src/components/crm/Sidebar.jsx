import { useState } from "react";
import {
  UserIcon,
  BarChartIcon,
  MegaphoneIcon,
  TagIcon,
  DownloadIcon,
} from "./icons";

const SectionTitle = ({ icon: Icon, children, className = "" }) => (
  <div
    className={`flex items-center gap-2 px-[34px] text-[#c95ef0] ${className}`}
  >
    <Icon size={13} />
    <span className="text-[9px] font-bold uppercase tracking-wide">
      {children}
    </span>
  </div>
);

const Item = ({ children, active = false, badge, className = "" }) => (
  <div
    className={`relative flex items-center px-[34px] text-[10px] ${
      active ? "bg-[#2a2150] text-white" : "text-[#dcdef2]"
    } ${className}`}
  >
    {active && (
      <span
        className="absolute left-0 top-1/2 h-[26px] w-[11px] -translate-y-1/2 bg-[#b45df5]"
        style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
      />
    )}
    {children}
    {badge && (
      <span className="ml-3 rounded-full bg-[#d261d8] px-2 py-[1px] text-[8px] font-bold text-white">
        {badge}
      </span>
    )}
  </div>
);

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  return (
  <aside className="flex w-full shrink-0 flex-col bg-[#13152c] xl:h-full xl:w-[210px]">
    <div className="flex h-[64px] items-center justify-between border-b border-white/5 px-6 xl:h-[71px] xl:px-[34px]">
      <h1 className="text-[12px] font-bold text-white">CRM Dashboard</h1>
      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-lg bg-white/5 xl:hidden"
      >
        <span className="h-[2px] w-[16px] rounded bg-white" />
        <span className="h-[2px] w-[16px] rounded bg-white" />
        <span className="h-[2px] w-[16px] rounded bg-white" />
      </button>
    </div>

    <div className={`${open ? "flex" : "hidden"} flex-1 flex-col xl:flex`}>

    <SectionTitle icon={UserIcon} className="h-[40px]">
      Profile
    </SectionTitle>

    <SectionTitle icon={BarChartIcon} className="h-[34px]">
      Report
    </SectionTitle>
    <Item active className="h-[30px]">
      Graphs
    </Item>
    <Item className="h-[32px] border-b border-white/5">Texts</Item>

    <SectionTitle icon={MegaphoneIcon} className="h-[46px]">
      Channels
    </SectionTitle>
    <Item className="h-[30px]">Email</Item>
    <Item className="h-[30px]">Phone Call</Item>
    <Item className="h-[28px]">Online Chat</Item>

    <SectionTitle icon={TagIcon} className="h-[48px]">
      Tickets Status
    </SectionTitle>
    <Item className="h-[31px]">Created</Item>
    <Item className="h-[31px]">Opened</Item>
    <Item className="h-[31px]">Responded</Item>
    <Item className="h-[31px]" badge="new">
      Solved
    </Item>
    <Item className="h-[31px]">Other</Item>
    <Item className="h-[31px]">Deleted</Item>

    <div className="mt-auto px-[34px] pb-9 pt-6">
      <div className="flex items-center gap-2">
        <span className="text-[9px] font-bold text-white">
          Full Tickets Report
        </span>
        <span className="h-[7px] w-[14px] rounded-sm bg-[#e0517a]" />
      </div>
      <p className="mt-1 text-[8px] text-[#5d6185]">Download report</p>
      <button className="mt-3 flex h-[22px] w-[160px] items-center justify-between rounded-full bg-gradient-to-r from-[#c36cf2] to-[#9c7cf6] px-4 text-[9px] font-bold text-white shadow-[0_6px_16px_rgba(168,85,247,0.35)]">
        Download
        <DownloadIcon size={11} />
      </button>
    </div>
    </div>
  </aside>
  );
};

export default Sidebar;
