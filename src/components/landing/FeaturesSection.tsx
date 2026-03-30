import { motion } from 'framer-motion';
import { MapPin, Brain, Users, BarChart3, Shield, Zap } from 'lucide-react';

const features = [
  { icon: MapPin, title: 'Interactive Maps', desc: 'Report waste with precise GPS location and see all reports on a live map.' },
  { icon: Brain, title: 'AI Detection', desc: 'Our AI analyzes images to automatically classify waste types.' },
  { icon: Users, title: 'Role-Based Access', desc: 'Citizens report, workers clean, admins manage — seamless collaboration.' },
  { icon: BarChart3, title: 'Live Analytics', desc: 'Real-time dashboards with beautiful charts tracking cleanup progress.' },
  { icon: Shield, title: 'Verified Reports', desc: 'Image verification ensures accurate and legitimate waste reports.' },
  { icon: Zap, title: 'Instant Updates', desc: 'Real-time status updates from report to completion.' },
];

const FeaturesSection = () => (
  <section className="py-24 relative">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
          Everything You Need for{' '}
          <span className="eco-gradient-text">Smart Cleanup</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          A complete platform connecting citizens, workers, and administrators.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="glass-card rounded-2xl p-6 group cursor-default"
          >
            <div className="w-12 h-12 rounded-xl eco-gradient flex items-center justify-center mb-4 group-hover:animate-pulse-glow transition-shadow">
              <f.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-lg font-semibold font-display mb-2">{f.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
