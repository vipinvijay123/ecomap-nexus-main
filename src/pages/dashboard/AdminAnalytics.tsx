import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useAppStore } from '@/lib/store';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const weeklyData = [
  { day: 'Mon', reports: 5 }, { day: 'Tue', reports: 8 }, { day: 'Wed', reports: 3 },
  { day: 'Thu', reports: 12 }, { day: 'Fri', reports: 7 }, { day: 'Sat', reports: 4 }, { day: 'Sun', reports: 2 },
];

const AdminAnalytics = () => {
  const reports = useAppStore((s) => s.reports);

  const wasteTypeData = Object.entries(
    reports.reduce<Record<string, number>>((acc, r) => { acc[r.wasteType] = (acc[r.wasteType] || 0) + 1; return acc; }, {})
  ).map(([name, value]) => ({ name, value }));

  const statusData = [
    { name: 'Pending', value: reports.filter((r) => r.status === 'pending').length },
    { name: 'Assigned', value: reports.filter((r) => r.status === 'assigned').length },
    { name: 'Completed', value: reports.filter((r) => r.status === 'completed').length },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-display">Analytics 📈</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-5">
          <h3 className="font-semibold font-display mb-4">Weekly Reports Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="reports" stroke="hsl(155, 60%, 38%)" strokeWidth={3} dot={{ r: 5, fill: 'hsl(155, 60%, 38%)' }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-2xl p-5">
          <h3 className="font-semibold font-display mb-4">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" outerRadius={100} innerRadius={50} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {statusData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-2xl p-5 lg:col-span-2">
          <h3 className="font-semibold font-display mb-4">Waste Types</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={wasteTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {wasteTypeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
