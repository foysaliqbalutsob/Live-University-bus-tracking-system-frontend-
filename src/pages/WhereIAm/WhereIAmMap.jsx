import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import appIconImg from "../../../src/assets/app_icon.png";

// Fix default marker asset paths (Leaflet)
delete L.Icon.Default.prototype._getIconUrl;

// Auto Recenter Map Component
const RecenterMap = ({ center }) => {
  const map = useMap();
  React.useEffect(() => {
    if (center && Array.isArray(center) && center[0] && center[1]) {
      map.flyTo(center, map.getZoom(), { animate: true });
    }
  }, [center, map]);
  return null;
};

// Custom marker generator (HTML)
const createCustomMarker = (isLive, locationName) =>
  L.divIcon({
    html: `
      <div class="relative flex flex-col items-center justify-center group">
        <div class="mb-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 backdrop-blur-md text-white border border-rose-500/40 shadow-lg text-[11px] font-bold whitespace-nowrap flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-400' : 'bg-rose-500'}"></span>
          <span>${locationName || 'খোঁজা হচ্ছে...'}</span>
        </div>
        <div class="relative flex items-center justify-center">
          ${isLive ? `<div class="absolute inset-0 bg-rose-500 opacity-40 rounded-full w-12 h-12 -mt-1 -ml-1 animate-ping"></div>` : ``}
          <div class="relative w-10 h-10 rounded-full bg-slate-900/80 backdrop-blur-md p-1 border-2 ${isLive ? 'border-rose-500 shadow-[0_0_15px_rgba(225,29,72,0.6)]' : 'border-slate-600 opacity-75'} overflow-hidden shadow-2xl flex items-center justify-center">
            <img src="${appIconImg}" alt="Bus Icon" class="w-full h-full object-cover rounded-full" />
          </div>
        </div>
      </div>
    `,
    className: "custom-bus-marker-wrapper",
    iconSize: [120, 80],
    iconAnchor: [60, 60],
  });

const WhereIAmMap = ({ currentPosition, isLive, busData, locationName }) => {
  return (
    <div className="grow relative bg-slate-950 border border-white/10 rounded-2xl overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
      <MapContainer
        center={currentPosition}
        zoom={15}
        zoomControl={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        touchZoom={false}
        boxZoom={false}
        keyboard={false}
        className="h-full w-full z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {isLive && <RecenterMap center={currentPosition} />}

        <Marker position={currentPosition} icon={createCustomMarker(isLive, locationName)}>
          <Popup className="dark-popup">
            <div className="p-1 min-w-[180px] bg-slate-900 text-slate-100 rounded-lg">
              <div className="flex items-center justify-between border-b border-slate-700 pb-1.5 mb-1.5">
                <p className="font-bold text-slate-100 text-xs flex items-center gap-1">🚌 {busData?.busId || "HSTU Bus"}</p>
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${isLive ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-rose-950 text-rose-400 border border-rose-800"}`}>
                  {isLive ? "LIVE" : "OFFLINE"}
                </span>
              </div>

              <div className="text-[11px] space-y-1">
                <p className="text-slate-300 font-medium leading-tight">📍 {locationName}</p>
                {isLive && <p className="text-amber-400 text-[10px] font-mono">স্পিড: {busData?.speed || 0} km/h</p>}
              </div>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default WhereIAmMap;