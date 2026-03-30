import ReportCard from '@/components/dashboard/ReportCard';
import { useAppStore } from '@/lib/store';

const MyReports = () => {
  const reports = useAppStore((s) => s.reports);
  const user = useAppStore((s) => s.user);
  const myReports = reports.filter((r) => r.citizenId === '1' || r.citizenId === user?.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">My Reports 📋</h1>
        <p className="text-muted-foreground text-sm mt-1">Track all your waste reports and their status.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {myReports.map((r, i) => (
          <ReportCard key={r.id} report={r} delay={i * 0.05} />
        ))}
      </div>
      {myReports.length === 0 && (
        <p className="text-center text-muted-foreground py-12">No reports yet. Start by reporting some waste!</p>
      )}
    </div>
  );
};

export default MyReports;
