import Sidebar from "../components/crm/Sidebar";
import StatCard from "../components/crm/StatCard";
import ChannelCards from "../components/crm/ChannelCard";
import TicketsLineChart from "../components/crm/TicketsLineChart";
import TicketsByTypeDonut from "../components/crm/TicketsByTypeDonut";
import NewVsReturnedDonut from "../components/crm/NewVsReturnedDonut";
import ReplyTimeAreaChart from "../components/crm/ReplyTimeAreaChart";
import WeekdayBarChart from "../components/crm/WeekdayBarChart";

const CrmDashboard = () => (
  <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#1d1e3c] p-3 font-['Roboto',sans-serif] sm:p-6 xl:p-10">
    {/* background glow circles */}
    <div className="pointer-events-none absolute -left-40 -top-56 h-[620px] w-[620px] rounded-full bg-[#6d4f86]/60" />
    <div className="pointer-events-none absolute -bottom-72 -right-40 h-[620px] w-[620px] rounded-full bg-[#2c7a96]/40" />

    <div className="relative flex w-full max-w-[1240px] flex-col overflow-hidden rounded-3xl bg-[#0f1126] shadow-[0_30px_80px_rgba(0,0,0,0.6)] xl:h-[700px] xl:flex-row xl:rounded-[40px]">
      <Sidebar />

      <main className="grid min-w-0 flex-1 gap-4 p-4 sm:p-6 md:grid-cols-1 xl:grid-cols-[622fr_300fr] xl:gap-[21px] xl:px-[43px] xl:py-12">
        {/* left block */}
        <div className="grid min-h-0 gap-4 xl:grid-rows-[76fr_160fr_160fr] xl:gap-[21px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-[21px]">
            <StatCard
              label="Avg First Reply Time"
              hours="30"
              minutes="15"
              gradient="bg-gradient-to-br from-[#d86bf0] to-[#8e7cf5] shadow-[#b45df5]/30"
            />
            <StatCard
              label="Avg Full Resolve Time"
              hours="22"
              minutes="40"
              gradient="bg-gradient-to-r from-[#1fe3d0] to-[#7e6cf0] shadow-[#1fe3d0]/20"
            />
            <ChannelCards />
          </div>

          <TicketsLineChart />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:gap-[21px]">
            <TicketsByTypeDonut />
            <NewVsReturnedDonut />
          </div>
        </div>

        {/* right column */}
        <div className="grid min-h-0 gap-4 md:grid-cols-2 xl:grid-cols-1 xl:grid-rows-[183fr_228fr] xl:gap-[21px]">
          <ReplyTimeAreaChart />
          <WeekdayBarChart />
        </div>
      </main>
    </div>
  </div>
);

export default CrmDashboard;
