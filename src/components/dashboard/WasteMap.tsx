import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { WasteReport } from '@/lib/store';

// Fix leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const statusColors: Record<string, string> = {
  pending: '#f59e0b',
  assigned: '#3b82f6',
  completed: '#22c55e',
};

interface Props {
  reports: WasteReport[];
  className?: string;
  center?: [number, number];
  zoom?: number;
  onMapClick?: (lat: number, lng: number) => void;
}

const WasteMap = ({ reports, className = '', center = [40.758, -73.985], zoom = 12, onMapClick }: Props) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView(center, zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
    }).addTo(map);

    if (onMapClick) {
      map.on('click', (e: L.LeafletMouseEvent) => {
        onMapClick(e.latlng.lat, e.latlng.lng);
      });
    }

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });

    reports.forEach((r) => {
      const color = statusColors[r.status] || '#888';
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="width:24px;height:24px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      L.marker([r.lat, r.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="min-width:200px">
            <h3 style="font-weight:bold;margin:0 0 4px">${r.title}</h3>
            <p style="margin:0;color:#666;font-size:13px">${r.description}</p>
            <div style="margin-top:8px;display:flex;gap:8px">
              <span style="padding:2px 8px;border-radius:12px;font-size:11px;background:${color}20;color:${color};font-weight:600">${r.status}</span>
              <span style="padding:2px 8px;border-radius:12px;font-size:11px;background:#e5e7eb;font-weight:500">${r.wasteType}</span>
            </div>
          </div>
        `);
    });
  }, [reports]);

  return <div ref={mapRef} className={`rounded-2xl overflow-hidden ${className}`} style={{ minHeight: 400 }} />;
};

export default WasteMap;
