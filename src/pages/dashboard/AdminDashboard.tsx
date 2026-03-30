import { FileText, Users, CheckCircle, AlertCircle, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';
import StatsCard from '@/components/dashboard/StatsCard';
import ReportCard from '@/components/dashboard/ReportCard';
import WasteMap from '@/components/dashboard/WasteMap';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const AdminDashboard = () => {
  const reports = useAppStore((s) => s.reports);
  const users = useAppStore((s) => s.users);
  const updateReport = useAppStore((s) => s.updateReport);
  const { toast } = useToast();

  const pending = reports.filter((r) => r.status === 'pending');
  const completed = reports.filter((r) => r.status === 'completed');

  const wasteTypeData = Object.entries(
    reports.reduce<Record<string, number>>((acc, r) => {
      acc[r.wasteType] = (acc[r.wasteType] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const statusData = [
    { name: 'Pending', count: pending.length },
    { name: 'Assigned', count: reports.filter((r) => r.status === 'assigned').length },
    { name: 'Completed', count: completed.length },
  ];

  const handleAssign = (reportId: string) => {
    const worker = users.find((u) => u.role === 'worker');
    if (worker) {
      updateReport(reportId, { status: 'assigned', workerId: worker.id, workerName: worker.name });
      toast({ title: 'Worker assigned!', description: `${worker.name} assigned to the task.` });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Admin Dashboard 📊</h1>
        <p className="text-muted-foreground text-sm mt-1">Complete overview of waste management operations.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={FileText} label="Total Reports" value={reports.length} trend="+12% this month" delay={0} />
        <StatsCard icon={AlertCircle} label="Pending" value={pending.length} delay={0.1} />
        <StatsCard icon={CheckCircle} label="Completed" value={completed.length} trend="87% rate" delay={0.2} />
        <StatsCard icon={Users} label="Active Users" value={users.length} delay={0.3} />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-5"
        >
          <h3 className="font-semibold font-display mb-4">Reports by Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(155, 60%, 38%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-5"
        >
          <h3 className="font-semibold font-display mb-4">Waste Types Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={wasteTypeData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name }) => name}>
                {wasteTypeData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-lg font-semibold font-display">Pending Reports</h2>
          {pending.map((r, i) => (
            <ReportCard
              key={r.id}
              report={r}
              delay={i * 0.05}
              actions={
                <Button size="sm" className="eco-gradient text-primary-foreground text-xs" onClick={() => handleAssign(r.id)}>
                  Assign Worker
                </Button>
              }
            />
          ))}
          {pending.length === 0 && (
            <p className="text-sm text-muted-foreground p-4 text-center glass-card rounded-2xl">No pending reports 🎉</p>
          )}
        </div>
        <div>
          <h2 className="text-lg font-semibold font-display mb-4">All Report Locations</h2>
          <WasteMap reports={reports} className="h-[400px]" />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
