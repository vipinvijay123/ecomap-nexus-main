import { FileText, MapPin, CheckCircle, Clock } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import ReportCard from '@/components/dashboard/ReportCard';
import WasteMap from '@/components/dashboard/WasteMap';
import { useAppStore } from '@/lib/store';

const CitizenDashboard = () => {
  const reports = useAppStore((s) => s.reports);
  const user = useAppStore((s) => s.user);

  const myReports = reports.filter((r) => r.citizenId === '1' || r.citizenId === user?.id);
  const pending = myReports.filter((r) => r.status === 'pending').length;
  const completed = myReports.filter((r) => r.status === 'completed').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Welcome back, {user?.name} 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">Here's your cleanup activity overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={FileText} label="Total Reports" value={myReports.length} trend="+2 this week" delay={0} />
        <StatsCard icon={Clock} label="Pending" value={pending} delay={0.1} />
        <StatsCard icon={MapPin} label="Assigned" value={myReports.filter((r) => r.status === 'assigned').length} delay={0.2} />
        <StatsCard icon={CheckCircle} label="Completed" value={completed} trend="75% rate" delay={0.3} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold font-display">Recent Reports</h2>
          {myReports.slice(0, 4).map((r, i) => (
            <ReportCard key={r.id} report={r} delay={i * 0.05} />
          ))}
        </div>
        <div>
          <h2 className="text-lg font-semibold font-display mb-4">Report Locations</h2>
          <WasteMap reports={myReports} className="h-[400px]" />
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
