import { motion } from 'framer-motion';
import { MapPin, Clock, User, CheckCircle, AlertCircle } from 'lucide-react';
import { WasteReport } from '@/lib/store';
import { Badge } from '@/components/ui/badge';

const statusConfig = {
  pending: { color: 'bg-amber-100 text-amber-700 border-amber-200', icon: AlertCircle },
  assigned: { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: Clock },
  completed: { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle },
};

interface Props {
  report: WasteReport;
  delay?: number;
  actions?: React.ReactNode;
}

const ReportCard = ({ report, delay = 0, actions }: Props) => {
  const status = statusConfig[report.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -2 }}
      className="glass-card rounded-2xl p-5 flex flex-col gap-3"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold font-display text-sm">{report.title}</h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{report.description}</p>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${status.color}`}>
          <StatusIcon className="w-3 h-3" />
          <span className="capitalize">{report.status}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {report.lat.toFixed(3)}, {report.lng.toFixed(3)}
        </span>
        <span className="px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-medium capitalize">
          {report.wasteType}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {new Date(report.createdAt).toLocaleDateString()}
        </span>
      </div>

      {report.workerName && (
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <User className="w-3 h-3" />
          Assigned to: {report.workerName}
        </div>
      )}

      {actions && <div className="flex gap-2 mt-1">{actions}</div>}
    </motion.div>
  );
};

export default ReportCard;
