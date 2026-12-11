import { MessageIcon, MailIcon } from "./icons";

const Row = ({ icon: Icon, label, value, iconBg, iconColor, badgeClass }) => (
  <div className="flex min-h-[52px] items-center rounded-xl bg-[#171934] px-3.5">
    <span
      className={`flex h-[26px] w-[26px] items-center justify-center rounded-full ${iconBg} ${iconColor}`}
    >
      <Icon size={12} />
    </span>
    <span className="ml-3 text-[10px] text-white">{label}</span>
    <span
      className={`ml-auto rounded-md px-2 py-[3px] text-[9px] font-bold ${badgeClass}`}
    >
      {value}
    </span>
  </div>
);

// Messages / Emails wale 2 chote cards
const ChannelCards = () => (
  <div className="grid grid-cols-1 gap-2.5 sm:col-span-2 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:grid-rows-2">
    <Row
      icon={MessageIcon}
      label="Messages"
      value="-20%"
      iconBg="bg-[#e2679f]/30"
      iconColor="text-[#ff7ab5]"
      badgeClass="bg-[#4b2540] text-[#ff7a9a]"
    />
    <Row
      icon={MailIcon}
      label="Emails"
      value="+33%"
      iconBg="bg-[#2f8fd8]/30"
      iconColor="text-[#4db3ff]"
      badgeClass="bg-[#1b4d4f] text-[#2fe0b0]"
    />
  </div>
);

export default ChannelCards;
