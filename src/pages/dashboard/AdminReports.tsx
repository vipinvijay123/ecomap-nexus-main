import ReportCard from '@/components/dashboard/ReportCard';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const AdminReports = () => {
  const reports = useAppStore((s) => s.reports);
  const users = useAppStore((s) => s.users);
  const updateReport = useAppStore((s) => s.updateReport);
  const { toast } = useToast();

  const handleAssign = (id: string) => {
    const worker = users.find((u) => u.role === 'worker');
    if (worker) {
      updateReport(id, { status: 'assigned', workerId: worker.id, workerName: worker.name });
      toast({ title: 'Assigned!', description: `${worker.name} assigned.` });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-display">All Reports 📊</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {reports.map((r, i) => (
          <ReportCard
            key={r.id}
            report={r}
            delay={i * 0.05}
            actions={
              r.status === 'pending' ? (
                <Button size="sm" className="eco-gradient text-primary-foreground text-xs" onClick={() => handleAssign(r.id)}>Assign Worker</Button>
              ) : null
            }
          />
        ))}
      </div>
    </div>
  );
};

export default AdminReports;
