import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import WhereIAmMap from "./WhereIAmMap";
import WhereIAmPanel from "./WhereIAmPanel";

// 📌 Socket Server Connection
const SOCKET_SERVER_URL = "http://localhost:3000";

// Map logic (recenter and marker rendering) moved to WhereIAmMap component

const WhereIAm = () => {
  const [busData, setBusData] = useState(null);
  const [isLive, setIsLive] = useState(false);
  const [locationName, setLocationName] = useState("লোকেশন খোঁজা হচ্ছে...");
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const offlineTimerRef = useRef(null);
  const lastFetchedCoords = useRef({ lat: null, lng: null });

  // 📌 Reverse Geocoding
  const fetchLocationName = async (lat, lng) => {
    if (
      lastFetchedCoords.current.lat &&
      Math.abs(lastFetchedCoords.current.lat - lat) < 0.0001 &&
      Math.abs(lastFetchedCoords.current.lng - lng) < 0.0001
    ) {
      return;
    }

    setIsLoadingLocation(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=bn`
      );
      const data = await response.json();
      if (data && data.display_name) {
        const address = data.address;
        const name =
          address.amenity ||
          address.building ||
          address.road ||
          address.suburb ||
          address.village ||
          address.city ||
          data.display_name.split(",")[0];

        setLocationName(name);
        lastFetchedCoords.current = { lat, lng };
      } else {
        setLocationName("অজানা স্থান");
      }
    } catch (error) {
      console.error("Geocoding failed:", error);
      setLocationName("লোকেশন লোড করা যায়নি");
    } finally {
      setIsLoadingLocation(false);
    }
  };

  useEffect(() => {
    const socket = io(SOCKET_SERVER_URL);

    socket.on("bus-location", (data) => {
      if (
        data &&
        typeof data.lat === "number" &&
        typeof data.lng === "number"
      ) {
        setBusData(data);
        setIsLive(true);
        fetchLocationName(data.lat, data.lng);

        if (offlineTimerRef.current) clearTimeout(offlineTimerRef.current);

        offlineTimerRef.current = setTimeout(() => {
          setIsLive(false);
        }, 5000);
      }
    });

    return () => {
      socket.disconnect();
      if (offlineTimerRef.current) clearTimeout(offlineTimerRef.current);
    };
  }, []);

  const currentPosition = busData
    ? [busData.lat, busData.lng]
    : [25.6984, 88.6543];

  return (
    <div className="bg-slate-950 text-slate-100 font-sans h-screen flex flex-col overflow-hidden relative">
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-rose-600/20 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none z-0"></div>

      {/* Header Bar */}
      <div className="bg-slate-900/60 backdrop-blur-md border-b border-white/10 text-slate-200 h-9 flex items-center overflow-hidden z-40 relative text-xs font-semibold shrink-0 shadow-lg">
        <div className="whitespace-nowrap flex items-center justify-between px-6 w-full">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isLive ? "bg-emerald-400 animate-ping" : "bg-rose-500"
              }`}
            ></span>
            <span>
              <strong className="text-rose-400">STATUS:</strong>{" "}
              {isLive
                ? "লাইভ ট্র্যাকিং সক্রিয় রয়েছে।"
                : "জিপিএস মডিউল সংযোগ বিচ্ছিন্ন / অফলাইন।"}
            </span>
          </div>
          {isLive && (
            <span className="hidden sm:inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full text-[10px] font-mono">
              GPS ACTIVE
            </span>
          )}
        </div>
      </div>

      <main className="grow relative flex overflow-hidden z-10 p-2 md:p-4 gap-4">
        {/* Sidebar (moved to component) */}
        <WhereIAmPanel
          busData={busData}
          isLive={isLive}
          locationName={locationName}
          isLoadingLocation={isLoadingLocation}
        />

        {/* Map Container (moved to component) */}
        <WhereIAmMap
          currentPosition={currentPosition}
          isLive={isLive}
          busData={busData}
          locationName={locationName}
        />
      </main>

      <style>{`
        .leaflet-popup-content-wrapper, .leaflet-popup-tip {
          background: rgba(15, 23, 42, 0.9) !important;
          color: #f8fafc !important;
          backdrop-filter: blur(12px) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.5) !important;
        }
        .leaflet-container {
          background: #020617 !important;
        }
      `}</style>
    </div>
  );
};

export default WhereIAm;