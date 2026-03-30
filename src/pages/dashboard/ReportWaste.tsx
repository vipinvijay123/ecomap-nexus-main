import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, MapPin, Brain, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import WasteMap from '@/components/dashboard/WasteMap';
import { useAppStore, WasteType } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

const wasteTypes: WasteType[] = ['plastic', 'paper', 'glass', 'organic', 'metal', 'electronic', 'hazardous', 'mixed'];

const ReportWaste = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [wasteType, setWasteType] = useState<WasteType>('plastic');
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const addReport = useAppStore((s) => s.addReport);
  const user = useAppStore((s) => s.user);
  const reports = useAppStore((s) => s.reports);
  const { toast } = useToast();

  const handleMapClick = (clickLat: number, clickLng: number) => {
    setLat(clickLat);
    setLng(clickLng);
  };

  const handleAiDetect = () => {
    setAnalyzing(true);
    setAiResult(null);
    setTimeout(() => {
      const detected = wasteTypes[Math.floor(Math.random() * wasteTypes.length)];
      setAiResult(detected);
      setWasteType(detected);
      setAnalyzing(false);
    }, 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lat || !lng) {
      toast({ title: 'Select location', description: 'Click on the map to set report location.', variant: 'destructive' });
      return;
    }

    const report = {
      id: crypto.randomUUID(),
      title,
      description,
      wasteType,
      imageUrl: '',
      lat,
      lng,
      status: 'pending' as const,
      citizenId: user?.id || '1',
      citizenName: user?.name || 'User',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addReport(report);
    setSubmitted(true);
    toast({ title: 'Report submitted!', description: 'Your waste report has been filed.' });

    setTimeout(() => {
      setTitle('');
      setDescription('');
      setLat(null);
      setLng(null);
      setAiResult(null);
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Report Waste 📍</h1>
        <p className="text-muted-foreground text-sm mt-1">Click on the map and fill in the details.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold font-display mb-4">Select Location</h2>
          <WasteMap reports={reports} className="h-[350px]" onMapClick={handleMapClick} />
          {lat && lng && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-primary mt-2 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              Location: {lat.toFixed(4)}, {lng.toFixed(4)}
            </motion.p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Plastic bottles near park" className="mt-1" required />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the waste..." className="mt-1" required />
          </div>
          <div>
            <Label>Waste Type</Label>
            <Select value={wasteType} onValueChange={(v) => setWasteType(v as WasteType)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {wasteTypes.map((t) => (
                  <SelectItem key={t} value={t} className="capitalize">{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* AI Detection */}
          <div className="glass-card rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium flex items-center gap-2">
                <Brain className="w-4 h-4 text-primary" />
                AI Waste Detection
              </span>
              <Button type="button" size="sm" variant="outline" onClick={handleAiDetect} disabled={analyzing}>
                {analyzing ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : null}
                {analyzing ? 'Analyzing...' : 'Detect'}
              </Button>
            </div>
            <AnimatePresence>
              {analyzing && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground py-2">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    Analyzing waste image with AI...
                  </div>
                  <div className="h-2 bg-accent rounded-full overflow-hidden">
                    <motion.div className="h-full eco-gradient" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2.5 }} />
                  </div>
                </motion.div>
              )}
              {aiResult && !analyzing && (
                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-sm text-primary py-1">
                  <CheckCircle className="w-4 h-4" />
                  Detected: <span className="font-semibold capitalize">{aiResult}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-center gap-2 py-4 text-primary">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Report submitted successfully!</span>
              </motion.div>
            ) : (
              <Button type="submit" className="w-full eco-gradient text-primary-foreground py-5 rounded-xl">
                <Upload className="w-4 h-4 mr-2" />
                Submit Report
              </Button>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
};

export default ReportWaste;
