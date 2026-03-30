import { motion } from 'framer-motion';
import { User, Shield, Wrench } from 'lucide-react';
import { useAppStore } from '@/lib/store';

const roleIcons = { citizen: User, worker: Wrench, admin: Shield };

const AdminUsers = () => {
  const users = useAppStore((s) => s.users);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-display">Manage Users 👥</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((u, i) => {
          const Icon = roleIcons[u.role];
          return (
            <motion.div
              key={u.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full eco-gradient flex items-center justify-center text-primary-foreground font-bold">
                {u.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{u.name}</p>
                <p className="text-xs text-muted-foreground">{u.email}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Icon className="w-3 h-3 text-primary" />
                  <span className="text-xs text-primary capitalize font-medium">{u.role}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminUsers;
