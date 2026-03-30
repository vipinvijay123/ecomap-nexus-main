import WasteMap from '@/components/dashboard/WasteMap';
import { useAppStore } from '@/lib/store';

const MapView = () => {
  const reports = useAppStore((s) => s.reports);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Waste Map 🗺️</h1>
        <p className="text-muted-foreground text-sm mt-1">All reported waste locations in real-time.</p>
      </div>
      <div className="flex gap-4 flex-wrap">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded-full" style={{ background: '#f59e0b' }} /> Pending
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded-full" style={{ background: '#3b82f6' }} /> Assigned
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded-full" style={{ background: '#22c55e' }} /> Completed
        </div>
      </div>
      <WasteMap reports={reports} className="h-[calc(100vh-220px)]" />
    </div>
  );
};

export default MapView;
