import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: string;
  delay?: number;
}

const StatsCard = ({ icon: Icon, label, value, trend, delay = 0 }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    whileHover={{ y: -2 }}
    className="glass-card rounded-2xl p-5"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold font-display mt-1">{value}</p>
        {trend && <p className="text-xs text-primary mt-1">{trend}</p>}
      </div>
      <div className="w-10 h-10 rounded-xl eco-gradient flex items-center justify-center">
        <Icon className="w-5 h-5 text-primary-foreground" />
      </div>
    </div>
  </motion.div>
);

export default StatsCard;
