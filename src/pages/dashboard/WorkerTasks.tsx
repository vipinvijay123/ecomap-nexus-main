import ReportCard from '@/components/dashboard/ReportCard';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const WorkerTasks = () => {
  const reports = useAppStore((s) => s.reports);
  const updateReport = useAppStore((s) => s.updateReport);
  const user = useAppStore((s) => s.user);
  const { toast } = useToast();

  const tasks = reports.filter((r) => r.status === 'assigned' || r.status === 'pending');

  const handleComplete = (id: string) => {
    updateReport(id, { status: 'completed' });
    toast({ title: 'Completed!', description: 'Task marked as done.' });
  };

  const handleAccept = (id: string) => {
    updateReport(id, { status: 'assigned', workerId: user?.id, workerName: user?.name });
    toast({ title: 'Accepted!', description: 'Task assigned to you.' });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-display">My Tasks 📋</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {tasks.map((r, i) => (
          <ReportCard
            key={r.id}
            report={r}
            delay={i * 0.05}
            actions={
              r.status === 'pending' ? (
                <Button size="sm" className="eco-gradient text-primary-foreground text-xs" onClick={() => handleAccept(r.id)}>Accept</Button>
              ) : (
                <Button size="sm" className="eco-gradient text-primary-foreground text-xs" onClick={() => handleComplete(r.id)}>Complete</Button>
              )
            }
          />
        ))}
      </div>
    </div>
  );
};

export default WorkerTasks;
