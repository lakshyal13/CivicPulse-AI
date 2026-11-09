import React, { useEffect, useRef } from 'react';
import { Map as MapLibreMap, Marker, NavigationControl, Popup, LngLatBounds, MapMouseEvent } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Complaint } from '../types';

interface MapLibreViewProps {
  height?: string;
  center?: [number, number]; // [lng, lat]
  zoom?: number;
  interactivePin?: { lat: number; lng: number };
  onPinChange?: (lat: number, lng: number) => void;
  complaints?: Complaint[];
  selectedComplaintId?: string;
  onSelectComplaint?: (c: Complaint) => void;
  showNavigationControls?: boolean;
}

const OSM_RASTER_STYLE: any = {
  version: 8,
  sources: {
    'osm-raster': {
      type: 'raster',
      tiles: [
        'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
      ],
      tileSize: 256,
      attribution: '© OpenStreetMap Contributors'
    }
  },
  layers: [
    {
      id: 'osm-raster-layer',
      type: 'raster',
      source: 'osm-raster',
      minzoom: 0,
      maxzoom: 19
    }
  ]
};

export const MapLibreView: React.FC<MapLibreViewProps> = ({
  height = 'h-72',
  center = [73.8567, 18.5204], // Pune central default [lng, lat]
  zoom = 12,
  interactivePin,
  onPinChange,
  complaints = [],
  selectedComplaintId,
  onSelectComplaint,
  showNavigationControls = true
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const pinMarkerRef = useRef<Marker | null>(null);
  const complaintMarkersRef = useRef<Marker[]>([]);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const initialCenter: [number, number] = interactivePin 
      ? [interactivePin.lng, interactivePin.lat]
      : center;

    const map = new MapLibreMap({
      container: mapContainerRef.current,
      style: OSM_RASTER_STYLE,
      center: initialCenter,
      zoom: interactivePin ? 14 : zoom
    });

    if (showNavigationControls) {
      map.addControl(new NavigationControl({ showCompass: false }), 'top-right');
    }

    mapRef.current = map;

    // Handle map click when in interactive pin mode
    if (onPinChange) {
      map.on('click', (e: MapMouseEvent) => {
        const lat = parseFloat(e.lngLat.lat.toFixed(6));
        const lng = parseFloat(e.lngLat.lng.toFixed(6));
        onPinChange(lat, lng);
      });
    }

    // Resize observer to ensure tiles render immediately when modal opens
    const resizeObserver = new ResizeObserver(() => {
      map.resize();
    });
    resizeObserver.observe(mapContainerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update Interactive Pin
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (interactivePin) {
      const pinCoords: [number, number] = [interactivePin.lng, interactivePin.lat];

      if (!pinMarkerRef.current) {
        // Create custom draggable pin element
        const el = document.createElement('div');
        el.className = 'civic-map-pin flex flex-col items-center cursor-grab active:cursor-grabbing';
        el.innerHTML = `
          <div style="background-color: #0f2942; color: white; padding: 4px 8px; border-radius: 9999px; font-weight: 700; font-size: 11px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.3); border: 2px solid white; display: flex; align-items: center; gap: 4px;">
            <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background-color:#38bdf8;"></span>
            <span>Pin</span>
          </div>
          <div style="width: 0; height: 0; border-left: 6px solid transparent; border-right: 6px solid transparent; border-top: 8px solid #0f2942; margin-top: -1px;"></div>
        `;

        const marker = new Marker({ element: el, draggable: Boolean(onPinChange) })
          .setLngLat(pinCoords)
          .addTo(map);

        if (onPinChange) {
          marker.on('dragend', () => {
            const lngLat = marker.getLngLat();
            onPinChange(parseFloat(lngLat.lat.toFixed(6)), parseFloat(lngLat.lng.toFixed(6)));
          });
        }

        pinMarkerRef.current = marker;
      } else {
        pinMarkerRef.current.setLngLat(pinCoords);
      }

      // Fly to pin location smoothly if far
      map.easeTo({ center: pinCoords, zoom: Math.max(map.getZoom(), 13) });
    } else if (pinMarkerRef.current) {
      pinMarkerRef.current.remove();
      pinMarkerRef.current = null;
    }
  }, [interactivePin?.lat, interactivePin?.lng]);

  // Update Complaint Markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing complaint markers
    complaintMarkersRef.current.forEach(m => m.remove());
    complaintMarkersRef.current = [];

    if (!complaints || complaints.length === 0) return;

    complaints.forEach((c) => {
      if (!c.location || !c.location.latitude || !c.location.longitude) return;

      const isCritical = c.priorityScore.tier === 'CRITICAL';
      const isHigh = c.priorityScore.tier === 'HIGH';
      const isResolved = c.status === 'RESOLVED' || c.status === 'CLOSED';
      const isSelected = selectedComplaintId === c.complaintId;

      const color = isResolved ? '#059669' : isCritical ? '#dc2626' : isHigh ? '#d97706' : '#2563eb';

      const el = document.createElement('div');
      el.className = 'complaint-marker cursor-pointer transition-transform hover:scale-110';
      el.style.transformOrigin = 'bottom center';
      el.innerHTML = `
        <div style="background-color: ${color}; color: white; padding: ${isSelected ? '4px 8px' : '2px 6px'}; border-radius: 6px; font-weight: 700; font-size: 10px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.3); border: ${isSelected ? '2px solid white' : '1.5px solid rgba(255,255,255,0.9)'}; display: flex; align-items: center; gap: 3px;">
          <span>#${c.complaintId}</span>
          <span style="opacity: 0.85; font-size: 9px;">${c.priorityScore.totalScore}</span>
        </div>
        <div style="width: 0; height: 0; border-left: 5px solid transparent; border-right: 5px solid transparent; border-top: 6px solid ${color}; margin: -1px auto 0 auto;"></div>
      `;

      // Popup
      const popupContent = document.createElement('div');
      popupContent.className = 'p-1 text-slate-800 text-xs font-sans';
      popupContent.innerHTML = `
        <div style="font-weight: 700; font-size: 12px; margin-bottom: 2px;">#${c.complaintId} · ${c.title}</div>
        <div style="font-size: 11px; color: #475569; margin-bottom: 4px;">${c.location.address || c.location.sectionName}</div>
        <div style="display: flex; align-items: center; justify-content: space-between; font-size: 10px; margin-bottom: 6px;">
          <span style="background: ${isCritical ? '#fee2e2' : '#dbeafe'}; color: ${isCritical ? '#991b1b' : '#1e40af'}; padding: 1px 4px; border-radius: 4px; font-weight: 600;">
            ${c.priorityScore.tier} (${c.priorityScore.totalScore})
          </span>
          <span style="font-weight: 600; color: #334155;">${c.status.replace('_', ' ')}</span>
        </div>
        <button id="btn-view-${c.complaintId}" style="width: 100%; padding: 4px 8px; background: #0f2942; color: white; border-radius: 4px; font-weight: 600; font-size: 11px; cursor: pointer; border: none;">
          View Details
        </button>
      `;

      const popup = new Popup({ offset: 15, closeButton: false }).setDOMContent(popupContent);

      const marker = new Marker({ element: el })
        .setLngLat([c.location.longitude, c.location.latitude])
        .setPopup(popup)
        .addTo(map);

      // Handle View Details click inside popup
      popup.on('open', () => {
        const btn = document.getElementById(`btn-view-${c.complaintId}`);
        if (btn && onSelectComplaint) {
          btn.onclick = (e) => {
            e.stopPropagation();
            onSelectComplaint(c);
          };
        }
      });

      complaintMarkersRef.current.push(marker);
    });

    // If there are multiple complaints, fit bounds if not locked on pin
    if (!interactivePin && complaints.length > 1) {
      const bounds = new LngLatBounds();
      complaints.forEach((c) => {
        if (c.location.longitude && c.location.latitude) {
          bounds.extend([c.location.longitude, c.location.latitude]);
        }
      });
      map.fitBounds(bounds, { padding: 40, maxZoom: 15 });
    }
  }, [complaints, selectedComplaintId]);

  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden border border-slate-300 dark:border-slate-800 shadow-inner`}>
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};
