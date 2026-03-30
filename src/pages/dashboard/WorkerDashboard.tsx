import { ClipboardList, CheckCircle, MapPin, Clock } from 'lucide-react';
import StatsCard from '@/components/dashboard/StatsCard';
import ReportCard from '@/components/dashboard/ReportCard';
import WasteMap from '@/components/dashboard/WasteMap';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const WorkerDashboard = () => {
  const reports = useAppStore((s) => s.reports);
  const updateReport = useAppStore((s) => s.updateReport);
  const user = useAppStore((s) => s.user);
  const { toast } = useToast();

  const assigned = reports.filter((r) => r.status === 'assigned');
  const completed = reports.filter((r) => r.status === 'completed');

  const handleComplete = (id: string) => {
    updateReport(id, { status: 'completed' });
    toast({ title: 'Task completed!', description: 'Great work keeping the city clean!' });
  };

  const handleAccept = (id: string) => {
    updateReport(id, { status: 'assigned', workerId: user?.id, workerName: user?.name });
    toast({ title: 'Task accepted!', description: 'You can now complete this task.' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Worker Dashboard 🛠️</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your assigned cleanup tasks.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={ClipboardList} label="Assigned" value={assigned.length} delay={0} />
        <StatsCard icon={CheckCircle} label="Completed" value={completed.length} trend="+3 today" delay={0.1} />
        <StatsCard icon={Clock} label="Pending Pickup" value={reports.filter((r) => r.status === 'pending').length} delay={0.2} />
        <StatsCard icon={MapPin} label="Total Reports" value={reports.length} delay={0.3} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold font-display">Available & Assigned Tasks</h2>
          {reports.filter((r) => r.status !== 'completed').map((r, i) => (
            <ReportCard
              key={r.id}
              report={r}
              delay={i * 0.05}
              actions={
                r.status === 'pending' ? (
                  <Button size="sm" className="eco-gradient text-primary-foreground text-xs" onClick={() => handleAccept(r.id)}>
                    Accept Task
                  </Button>
                ) : r.status === 'assigned' ? (
                  <Button size="sm" className="eco-gradient text-primary-foreground text-xs" onClick={() => handleComplete(r.id)}>
                    Mark Complete
                  </Button>
                ) : null
              }
            />
          ))}
        </div>
        <div>
          <h2 className="text-lg font-semibold font-display mb-4">Task Map</h2>
          <WasteMap reports={reports.filter((r) => r.status !== 'completed')} className="h-[400px]" />
        </div>
      </div>
    </div>
  );
};

export default WorkerDashboard;
