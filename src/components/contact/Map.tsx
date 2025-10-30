'use client';

import { useEffect, useRef } from 'react';

export default function Map() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This would be replaced with actual map initialization
    // For example, with Google Maps API
    if (mapRef.current) {
      // Simulate map loading
      mapRef.current.innerHTML = `
        <div style="width:100%;height:400px;background:#f0f0f0;display:flex;align-items:center;justify-content:center;color:#666;">
          Map would be displayed here
        </div>
      `;
    }
  }, []);

  return (
    <div className="rounded-lg overflow-hidden shadow-md">
      <div ref={mapRef} className="w-full h-[400px]">
        Loading map...
      </div>
    </div>
  );
}