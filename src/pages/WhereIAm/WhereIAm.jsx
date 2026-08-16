import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

import useAxiosSecure from "../../hooks/useAxiosSecure";

import WhereIAmMap from "./WhereIAmMap";
import WhereIAmPanel from "./WhereIAmPanel";

// ======================================================
// SOCKET SERVER
// ======================================================

const SOCKET_SERVER_URL =
  import.meta.env.VITE_BACKEND_URL ||
  "http://localhost:3000";

// ======================================================
// DEFAULT MAP LOCATION
// ======================================================

const DEFAULT_POSITION = [25.6984, 88.6543];

// ======================================================
// BUS STATUS TIMEOUT
// ======================================================

const LIVE_TIMEOUT = 30 * 1000;

// ======================================================
// MAIN COMPONENT
// ======================================================

const WhereIAm = () => {
  const axiosSecure = useAxiosSecure();

  // ====================================================
  // BUS DATA
  // ====================================================

  const [busData, setBusData] = useState(null);

  // All buses from backend
  const [buses, setBuses] = useState([]);

  // Active buses only
  const [activeBuses, setActiveBuses] = useState([]);

  // ====================================================
  // STATUS
  // ====================================================

  const [isLive, setIsLive] = useState(false);

  const [socketConnected, setSocketConnected] =
    useState(false);

  // ====================================================
  // LOCATION
  // ====================================================

  const [locationName, setLocationName] =
    useState("লোকেশন খোঁজা হচ্ছে...");

  const [isLoadingLocation, setIsLoadingLocation] =
    useState(false);

  // ====================================================
  // HISTORY
  // ====================================================

  const [tripHistory, setTripHistory] =
    useState([]);

  const [historyLoading, setHistoryLoading] =
    useState(false);

  const [historyError, setHistoryError] =
    useState("");

  // ====================================================
  // REFS
  // ====================================================

  const offlineTimerRef = useRef(null);

  const socketRef = useRef(null);

  const lastFetchedCoords = useRef({
    lat: null,
    lng: null,
  });

  // ====================================================
  // REVERSE GEOCODING
  // ====================================================

  const fetchLocationName = async (lat, lng) => {
    if (!lat || !lng) return;

    if (
      lastFetchedCoords.current.lat !== null &&
      lastFetchedCoords.current.lng !== null &&
      Math.abs(
        lastFetchedCoords.current.lat - lat
      ) < 0.0001 &&
      Math.abs(
        lastFetchedCoords.current.lng - lng
      ) < 0.0001
    ) {
      return;
    }

    setIsLoadingLocation(true);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=bn`
      );

      const data = await response.json();

      if (data?.display_name) {
        const address = data.address || {};

        const name =
          address.amenity ||
          address.building ||
          address.road ||
          address.suburb ||
          address.village ||
          address.city ||
          data.display_name.split(",")[0];

        setLocationName(name);

        lastFetchedCoords.current = {
          lat,
          lng,
        };
      } else {
        setLocationName("অজানা স্থান");
      }
    } catch (error) {
      console.error(
        "Reverse geocoding error:",
        error
      );

      setLocationName(
        "লোকেশন লোড করা যায়নি"
      );
    } finally {
      setIsLoadingLocation(false);
    }
  };

  // ====================================================
  // NORMALIZE BUS
  // ====================================================

  const normalizeBus = (bus) => {
    if (!bus) return null;

    return {
      ...bus,

      busId:
        bus.busId ||
        bus._id ||
        "UNKNOWN",

      active:
        bus.active === true,

      lat:
        Number(
          bus.lat ??
          bus.latitude ??
          0
        ),

      lng:
        Number(
          bus.lng ??
          bus.longitude ??
          0
        ),

      speed:
        Number(
          bus.speed ?? 0
        ),

      lastUpdate:
        bus.lastUpdate ||
        bus.updatedAt ||
        bus.timestamp ||
        bus.createdAt ||
        null,

      hostId:
        bus.hostId || null,

      hostName:
        bus.hostName ||
        "Phone Host",
    };
  };

  // ====================================================
  // FETCH ACTIVE BUS FROM BACKEND
  // ====================================================

  const fetchBusStatus = async () => {
    try {
      const response =
        await axiosSecure.get(
          "/api/bus/locations"
        );

      const result =
        response.data;

      let busList = [];

      if (Array.isArray(result)) {
        busList = result;
      } else if (
        Array.isArray(result?.buses)
      ) {
        busList = result.buses;
      } else if (
        Array.isArray(result?.data)
      ) {
        busList = result.data;
      }

      const normalized =
        busList
          .map(normalizeBus)
          .filter(Boolean);

      setBuses(normalized);

      // ==================================================
      // ONLY ACTIVE BUSES
      // ==================================================

      const active =
        normalized.filter(
          (bus) => bus.active === true
        );

      setActiveBuses(active);

      // ==================================================
      // SELECT ACTIVE BUS
      //
      // If multiple active buses exist:
      // first active bus will be selected.
      //
      // BUS-03 active হলে BUS-03 selected হবে।
      // ==================================================

      if (active.length > 0) {
        const selectedBus =
          active.find(
            (bus) =>
              bus.busId === "BUS-03"
          ) || active[0];

        setBusData(selectedBus);

        const timestamp =
          selectedBus.lastUpdate
            ? new Date(
                selectedBus.lastUpdate
              ).getTime()
            : NaN;

        const age =
          Number.isNaN(timestamp)
            ? Infinity
            : Date.now() -
              timestamp;

        setIsLive(
          selectedBus.active &&
          age <= LIVE_TIMEOUT
        );

        if (
          selectedBus.lat &&
          selectedBus.lng
        ) {
          fetchLocationName(
            selectedBus.lat,
            selectedBus.lng
          );
        }
      } else {
        // ================================================
        // NO ACTIVE BUS
        // ================================================

        setBusData(null);
        setIsLive(false);

        setLocationName(
          "কোনো বাস বর্তমানে Active নেই"
        );
      }
    } catch (error) {
      console.error(
        "Bus status fetch error:",
        error
      );
    }
  };

  // ====================================================
  // FETCH TRIP HISTORY
  // ====================================================

  const fetchTripHistory = async () => {
    try {
      setHistoryLoading(true);
      setHistoryError("");

      const response =
        await axiosSecure.get(
          "/api/bus/trip-history"
        );

      const result =
        response.data;

      let history = [];

      if (Array.isArray(result)) {
        history = result;
      } else if (
        Array.isArray(result?.trips)
      ) {
        history = result.trips;
      } else if (
        Array.isArray(result?.data)
      ) {
        history = result.data;
      }

      setTripHistory(history);
    } catch (error) {
      console.error(
        "Trip history error:",
        error
      );

      setHistoryError(
        "Trip history load করা যায়নি।"
      );

      setTripHistory([]);
    } finally {
      setHistoryLoading(false);
    }
  };

  // ====================================================
  // INITIAL BACKEND FETCH
  // ====================================================

  useEffect(() => {
    fetchBusStatus();
    fetchTripHistory();

    // Bus status refresh
    const busInterval =
      setInterval(
        fetchBusStatus,
        5000
      );

    // History refresh
    const historyInterval =
      setInterval(
        fetchTripHistory,
        30000
      );

    return () => {
      clearInterval(busInterval);
      clearInterval(historyInterval);
    };
  }, []);

  // ====================================================
  // SOCKET.IO
  //
  // Socket only handles LIVE LOCATION.
  // Active status comes from Axios/backend.
  // ====================================================

  useEffect(() => {
    const socket =
      io(
        SOCKET_SERVER_URL,
        {
          transports: [
            "websocket",
            "polling",
          ],

          reconnection: true,

          reconnectionAttempts:
            Infinity,

          reconnectionDelay: 1000,

          timeout: 10000,
        }
      );

    socketRef.current =
      socket;

    // ================================================
    // CONNECT
    // ================================================

    socket.on(
      "connect",
      () => {
        console.log(
          "Socket connected:",
          socket.id
        );

        setSocketConnected(true);
      }
    );

    // ================================================
    // DISCONNECT
    // ================================================

    socket.on(
      "disconnect",
      (reason) => {
        console.log(
          "Socket disconnected:",
          reason
        );

        setSocketConnected(false);
      }
    );

    // ================================================
    // BUS LOCATION
    // ================================================

    socket.on(
      "bus-location",
      (rawData) => {
        if (!rawData) return;

        const parsedLat =
          parseFloat(
            rawData.lat ??
            rawData.latitude
          );

        const parsedLng =
          parseFloat(
            rawData.lng ??
            rawData.longitude
          );

        const parsedSpeed =
          parseFloat(
            rawData.speed || 0
          );

        if (
          Number.isNaN(
            parsedLat
          ) ||
          Number.isNaN(
            parsedLng
          )
        ) {
          return;
        }

        const cleanBus =
          normalizeBus({
            ...rawData,

            lat: parsedLat,

            lng: parsedLng,

            speed:
              Number.isNaN(
                parsedSpeed
              )
                ? 0
                : parsedSpeed,

            lastUpdate:
              rawData.lastUpdate ||
              rawData.updatedAt ||
              rawData.timestamp ||
              new Date(),
          });

        // ============================================
        // Update selected bus
        // ============================================

        setBusData(
          (previous) => {
            // যদি backend-এর active bus অন্য হয়
            // তাহলে socket-এর data দিয়ে UI replace করবো না
            if (
              previous?.busId &&
              cleanBus.busId &&
              previous.busId !==
                cleanBus.busId
            ) {
              return previous;
            }

            return {
              ...previous,
              ...cleanBus,
            };
          }
        );

        // ============================================
        // Update active bus list
        // ============================================

        setActiveBuses(
          (previous) => {
            const exists =
              previous.some(
                (bus) =>
                  bus.busId ===
                  cleanBus.busId
              );

            if (exists) {
              return previous.map(
                (bus) =>
                  bus.busId ===
                  cleanBus.busId
                    ? {
                        ...bus,
                        ...cleanBus,
                        active: true,
                      }
                    : bus
              );
            }

            return [
              ...previous,
              {
                ...cleanBus,
                active: true,
              },
            ];
          }
        );

        // ============================================
        // Only selected bus location
        // ============================================

        setBusData(
          (previous) => {
            if (
              !previous ||
              previous.busId ===
                cleanBus.busId
            ) {
              return cleanBus;
            }

            return previous;
          }
        );

        setIsLive(true);

        fetchLocationName(
          parsedLat,
          parsedLng
        );

        // ============================================
        // Reset offline timer
        // ============================================

        if (
          offlineTimerRef.current
        ) {
          clearTimeout(
            offlineTimerRef.current
          );
        }

        offlineTimerRef.current =
          setTimeout(() => {
            // Backend active status আবার
            // determine করবে
            fetchBusStatus();
          }, 20000);
      }
    );

    // ================================================
    // CLEANUP
    // ================================================

    return () => {
      socket.off(
        "connect"
      );

      socket.off(
        "disconnect"
      );

      socket.off(
        "bus-location"
      );

      socket.disconnect();

      socketRef.current =
        null;

      if (
        offlineTimerRef.current
      ) {
        clearTimeout(
          offlineTimerRef.current
        );
      }
    };
  }, []);

  // ====================================================
  // CURRENT MAP POSITION
  // ====================================================

  const currentPosition =
    busData &&
    Number.isFinite(
      busData.lat
    ) &&
    Number.isFinite(
      busData.lng
    ) &&
    busData.lat !== 0 &&
    busData.lng !== 0
      ? [
          busData.lat,
          busData.lng,
        ]
      : DEFAULT_POSITION;

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <div className="bg-slate-950 text-slate-100 font-sans h-screen flex flex-col overflow-hidden relative">

      {/* Background Effects */}

      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-rose-600/20 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none z-0" />

      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="bg-slate-900/60 backdrop-blur-md border-b border-white/10 text-slate-200 h-10 flex items-center overflow-hidden z-40 relative text-xs font-semibold shrink-0 shadow-lg">

        <div className="flex items-center justify-between px-6 w-full">

          <div className="flex items-center gap-2">

            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isLive
                  ? "bg-emerald-400 animate-pulse"
                  : "bg-rose-500"
              }`}
            />

            <span>
              <strong className="text-rose-400">
                STATUS:
              </strong>{" "}

              {isLive
                ? `${busData?.busId || "BUS"} লাইভ ট্র্যাকিং চলছে`
                : activeBuses.length > 0
                ? `${activeBuses.length} টি বাস Active`
                : "কোনো বাস বর্তমানে Active নেই"}
            </span>
          </div>

          <div className="flex items-center gap-2">

            {activeBuses.length >
              0 && (
              <span className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full text-[10px]">
                {activeBuses
                  .map(
                    (bus) =>
                      bus.busId
                  )
                  .join(", ")}
              </span>
            )}

            <span
              className={`px-2 py-0.5 rounded-full text-[10px] ${
                socketConnected
                  ? "bg-blue-500/10 text-blue-300 border border-blue-500/20"
                  : "bg-slate-800 text-slate-500 border border-slate-700"
              }`}
            >
              SOCKET{" "}
              {socketConnected
                ? "CONNECTED"
                : "OFFLINE"}
            </span>
          </div>
        </div>
      </div>

      {/* ==================================================
          MAIN
      ================================================== */}

      <main className="grow relative flex overflow-hidden z-10 p-2 md:p-4 gap-4">

        {/* Sidebar */}

        <WhereIAmPanel
          busData={busData}
          buses={buses}
          activeBuses={activeBuses}
          isLive={isLive}
          locationName={
            locationName
          }
          isLoadingLocation={
            isLoadingLocation
          }
          tripHistory={
            tripHistory
          }
          historyLoading={
            historyLoading
          }
          historyError={
            historyError
          }
        />

        {/* Map */}

        <WhereIAmMap
          currentPosition={
            currentPosition
          }
          isLive={isLive}
          busData={busData}
          locationName={
            locationName
          }
          activeBuses={
            activeBuses
          }
        />
      </main>

      {/* ==================================================
          LEAFLET STYLE
      ================================================== */}

      <style>{`
        .leaflet-popup-content-wrapper,
        .leaflet-popup-tip {
          background: rgba(15, 23, 42, 0.95) !important;
          color: #f8fafc !important;
          backdrop-filter: blur(12px) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5) !important;
        }

        .leaflet-container {
          background: #020617 !important;
        }
      `}</style>
    </div>
  );
};

export default WhereIAm;