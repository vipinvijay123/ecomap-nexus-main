import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Recycle, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppStore, UserRole } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setUser = useAppStore((s) => s.setUser);
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock login — match by email
    await new Promise((r) => setTimeout(r, 800));
    const mockAccounts: Record<string, { name: string; role: UserRole }> = {
      'citizen@eco.com': { name: 'Alex Green', role: 'citizen' },
      'worker@eco.com': { name: 'Sam Rivers', role: 'worker' },
      'admin@eco.com': { name: 'Jordan Park', role: 'admin' },
    };

    const account = mockAccounts[email];
    if (account) {
      setUser({ id: crypto.randomUUID(), email, name: account.name, role: account.role });
      toast({ title: 'Welcome back!', description: `Logged in as ${account.role}` });
      navigate(`/dashboard/${account.role === 'citizen' ? 'user' : account.role}`);
    } else {
      // Default to citizen
      setUser({ id: crypto.randomUUID(), email, name: 'User', role: 'citizen' });
      toast({ title: 'Welcome!', description: 'Logged in as Citizen' });
      navigate('/dashboard/user');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20"
        style={{ background: 'var(--eco-gradient)' }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="glass-card rounded-2xl p-8">
          <Link to="/" className="flex items-center gap-2 justify-center mb-8">
            <div className="w-10 h-10 rounded-xl eco-gradient flex items-center justify-center">
              <Recycle className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl">EcoMap Nexus</span>
          </Link>

          <h1 className="text-2xl font-bold font-display text-center mb-2">Welcome Back</h1>
          <p className="text-muted-foreground text-center text-sm mb-8">Sign in to your account</p>

          <div className="mb-6 p-3 rounded-lg bg-accent/50 text-xs text-muted-foreground">
            <p className="font-medium mb-1">Demo Accounts:</p>
            <p>citizen@eco.com · worker@eco.com · admin@eco.com</p>
            <p>Any password works</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="you@example.com" className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input id="password" type="password" placeholder="••••••••" className="pl-10" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>
            <Button type="submit" className="w-full eco-gradient text-primary-foreground py-5 rounded-xl" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'} {!loading && <ArrowRight className="ml-2 w-4 h-4" />}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-medium hover:underline">Sign Up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
