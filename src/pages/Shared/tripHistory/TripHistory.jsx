import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { io } from "socket.io-client";

import useAxiosSecure from "../../../hooks/useAxiosSecure";

// ======================================================
// HELPER FUNCTIONS
// ======================================================

const formatTime = (date) => {
  if (!date) return "--:--:--";

  try {
    return new Date(date).toLocaleTimeString("en-BD", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "--:--:--";
  }
};

const formatDateTime = (date) => {
  if (!date) return "No data";

  try {
    return new Date(date).toLocaleString("en-BD", {
      dateStyle: "medium",
      timeStyle: "medium",
    });
  } catch {
    return "No data";
  }
};

const getRelativeTime = (date) => {
  if (!date) return "No update";

  const timestamp = new Date(date).getTime();

  if (Number.isNaN(timestamp)) {
    return "No update";
  }

  const diff = Math.floor(
    (Date.now() - timestamp) / 1000
  );

  if (diff < 0 || diff < 5) {
    return "Just now";
  }

  if (diff < 60) {
    return `${diff}s ago`;
  }

  const minutes = Math.floor(diff / 60);

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);

  return `${days}d ago`;
};

// ======================================================
// TRAFFIC STATUS
// ======================================================

const getTrafficStatus = (speed) => {
  const value = Number(speed || 0);

  if (value <= 0.5) {
    return {
      label: "Stopped",
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
      dot: "bg-rose-400",
    };
  }

  if (value < 8) {
    return {
      label: "Heavy Traffic",
      color: "text-red-400",
      bg: "bg-red-500/10",
      border: "border-red-500/20",
      dot: "bg-red-400",
    };
  }

  if (value < 18) {
    return {
      label: "Moderate Traffic",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
      dot: "bg-amber-400",
    };
  }

  return {
    label: "Normal Traffic",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    dot: "bg-emerald-400",
  };
};

// ======================================================
// NORMALIZE BUS DATA
// ======================================================

const normalizeBusData = (payload) => {
  if (!payload) return null;

  return {
    ...payload,

    busId:
      payload.busId ||
      payload._id ||
      payload.id ||
      "UNKNOWN",

    name:
      payload.name ||
      `HSTU ${payload.busId || "Bus"}`,

    lat: Number(
      payload.lat ??
        payload.latitude ??
        0
    ),

    lng: Number(
      payload.lng ??
        payload.longitude ??
        0
    ),

    speed: Number(
      payload.speed ?? 0
    ),

    accuracy: Number(
      payload.accuracy ?? 0
    ),

    sats:
      payload.sats ??
      payload.satellites ??
      payload.satelliteCount ??
      0,

    direction:
      payload.direction ||
      "unknown",

    hostId:
      payload.hostId || null,

    hostName:
      payload.hostName ||
      "Phone Host",

    source:
      payload.source ||
      "unknown",

    active:
      Boolean(
        payload.active ??
          payload.online ??
          false
      ),

    online:
      Boolean(
        payload.online ??
          payload.active ??
          false
      ),

    updatedAt:
      payload.lastGpsUpdate ||
      payload.lastUpdate ||
      payload.updatedAt ||
      payload.timestamp ||
      payload.createdAt ||
      null,
  };
};

// ======================================================
// BUS STATUS
// ======================================================

const getBusStatus = (bus) => {
  if (!bus) {
    return {
      label: "Unknown",
      color: "text-slate-400",
      bg: "bg-slate-500/10",
      border: "border-slate-500/20",
      dot: "bg-slate-400",
    };
  }

  if (bus.active || bus.online) {
    return {
      label: "ACTIVE",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      dot: "bg-emerald-400",
    };
  }

  return {
    label: "INACTIVE",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    dot: "bg-rose-400",
  };
};

// ======================================================
// MAIN COMPONENT
// ======================================================

const AnalyticsAndHistoryPanel = () => {
  // ====================================================
  // AXIOS SECURE
  // ====================================================

  const axiosSecure = useAxiosSecure();

  // ====================================================
  // STATES
  // ====================================================

  const [allBuses, setAllBuses] = useState([]);

  const [selectedBusId, setSelectedBusId] =
    useState("BUS-01");

  const [tripHistory, setTripHistory] =
    useState([]);

  const [aiInsight, setAiInsight] =
    useState(null);

  const [selectedDay, setSelectedDay] =
    useState(
      new Date().toLocaleDateString(
        "en-US",
        {
          weekday: "long",
        }
      )
    );

  const [loading, setLoading] =
    useState(false);

  const [busLoading, setBusLoading] =
    useState(false);

  const [liveBus, setLiveBus] =
    useState(null);

  const [socketConnected, setSocketConnected] =
    useState(false);

  const [lastUpdate, setLastUpdate] =
    useState(null);

  const [currentTime, setCurrentTime] =
    useState(new Date());

  const [speedHistory, setSpeedHistory] =
    useState([]);

  const [historyLoading, setHistoryLoading] =
    useState(false);

  const [historyError, setHistoryError] =
    useState("");

  const [busError, setBusError] =
    useState("");

  const [aiError, setAiError] =
    useState("");

  const [gpsOnline, setGpsOnline] =
    useState(false);

  const socketRef = useRef(null);

  // ====================================================
  // LIVE CLOCK
  // ====================================================

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  // ====================================================
  // GPS ONLINE CHECK
  // ====================================================

  useEffect(() => {
    if (!lastUpdate) {
      setGpsOnline(false);
      return;
    }

    const checkGPS = () => {
      const timestamp =
        new Date(lastUpdate).getTime();

      if (Number.isNaN(timestamp)) {
        setGpsOnline(false);
        return;
      }

      const diff =
        (Date.now() - timestamp) / 1000;

      setGpsOnline(diff <= 60);
    };

    checkGPS();

    const interval = setInterval(
      checkGPS,
      3000
    );

    return () => {
      clearInterval(interval);
    };
  }, [lastUpdate]);

  // ====================================================
  // SOCKET.IO
  // ====================================================

  useEffect(() => {
    const SOCKET_URL =
      import.meta.env.VITE_BACKEND_URL ||
      "http://localhost:3000";

    console.log(
      "🔌 Connecting Socket.IO:",
      SOCKET_URL
    );

    const socket = io(
      SOCKET_URL,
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

    socketRef.current = socket;

    // --------------------------------------------------
    // CONNECT
    // --------------------------------------------------

    socket.on("connect", () => {
      console.log(
        "✅ Socket connected:",
        socket.id
      );

      setSocketConnected(true);
    });

    // --------------------------------------------------
    // DISCONNECT
    // --------------------------------------------------

    socket.on(
      "disconnect",
      (reason) => {
        console.log(
          "❌ Socket disconnected:",
          reason
        );

        setSocketConnected(false);
      }
    );

    // --------------------------------------------------
    // CONNECTION ERROR
    // --------------------------------------------------

    socket.on(
      "connect_error",
      (error) => {
        console.error(
          "❌ Socket error:",
          error.message
        );

        setSocketConnected(false);
      }
    );

    // --------------------------------------------------
    // LIVE BUS LOCATION
    // --------------------------------------------------

    socket.on(
      "bus-location",
      (payload) => {
        console.log(
          "📡 Bus location received:",
          payload
        );

        const normalized =
          normalizeBusData(
            payload
          );

        if (!normalized) {
          return;
        }

        // Update selected bus only
        if (
          normalized.busId ===
          selectedBusId
        ) {
          setLiveBus(
            normalized
          );

          setLastUpdate(
            normalized.updatedAt
          );

          setGpsOnline(
            normalized.active
          );

          const currentSpeed =
            Number(
              normalized.speed ||
                0
            );

          setSpeedHistory(
            (previous) => {
              const newPoint = {
                speed:
                  currentSpeed,
                time:
                  new Date(),
              };

              return [
                ...previous,
                newPoint,
              ].slice(-30);
            }
          );
        }

        // Update all bus list
        setAllBuses(
          (previous) => {
            const exists =
              previous.some(
                (bus) =>
                  bus.busId ===
                  normalized.busId
              );

            if (!exists) {
              return [
                ...previous,
                normalized,
              ];
            }

            return previous.map(
              (bus) =>
                bus.busId ===
                normalized.busId
                  ? {
                      ...bus,
                      ...normalized,
                    }
                  : bus
            );
          }
        );
      }
    );

    // --------------------------------------------------
    // HOST STARTED
    // --------------------------------------------------

    socket.on(
      "bus-host-started",
      (payload) => {
        console.log(
          "🟢 Bus host started:",
          payload
        );

        if (!payload?.busId) {
          return;
        }

        setAllBuses(
          (previous) =>
            previous.map(
              (bus) =>
                bus.busId ===
                payload.busId
                  ? {
                      ...bus,
                      active: true,
                      online: true,
                      hostId:
                        payload.hostId,
                      hostName:
                        payload.hostName ||
                        bus.hostName,
                      updatedAt:
                        payload.timestamp,
                    }
                  : bus
            )
        );
      }
    );

    // --------------------------------------------------
    // HOST STOPPED
    // --------------------------------------------------

    socket.on(
      "bus-host-stopped",
      (payload) => {
        console.log(
          "🔴 Bus host stopped:",
          payload
        );

        if (!payload?.busId) {
          return;
        }

        setAllBuses(
          (previous) =>
            previous.map(
              (bus) =>
                bus.busId ===
                payload.busId
                  ? {
                      ...bus,
                      active: false,
                      online: false,
                      speed: 0,
                      updatedAt:
                        payload.timestamp,
                    }
                  : bus
            )
        );

        if (
          payload.busId ===
          selectedBusId
        ) {
          setGpsOnline(false);
        }
      }
    );

    // --------------------------------------------------
    // TRIP COMPLETED
    // --------------------------------------------------

    socket.on(
      "trip-completed",
      (trip) => {
        console.log(
          "🏁 Trip completed:",
          trip
        );

        setTripHistory(
          (previous) => [
            trip,
            ...previous,
          ]
        );
      }
    );

    // --------------------------------------------------
    // CLEANUP
    // --------------------------------------------------

    return () => {
      socket.off(
        "connect"
      );

      socket.off(
        "disconnect"
      );

      socket.off(
        "connect_error"
      );

      socket.off(
        "bus-location"
      );

      socket.off(
        "bus-host-started"
      );

      socket.off(
        "bus-host-stopped"
      );

      socket.off(
        "trip-completed"
      );

      socket.disconnect();

      socketRef.current = null;
    };
  }, [selectedBusId]);

  // ====================================================
  // FETCH ALL BUSES
  // AXIOS SECURE
  // ====================================================

  const fetchAllBuses = async () => {
    try {
      setBusLoading(true);
      setBusError("");

      const response =
        await axiosSecure.get(
          "/api/bus/locations"
        );

      const data =
        response.data;

      if (!Array.isArray(data)) {
        throw new Error(
          "Invalid bus response"
        );
      }

      const normalizedBuses =
        data
          .map(
            normalizeBusData
          )
          .filter(Boolean);

      setAllBuses(
        normalizedBuses
      );

      // ----------------------------------------------
      // Find selected bus
      // ----------------------------------------------

      const selected =
        normalizedBuses.find(
          (bus) =>
            bus.busId ===
            selectedBusId
        );

      // If selected bus doesn't exist,
      // select first bus
      if (
        !selected &&
        normalizedBuses.length > 0
      ) {
        const firstBus =
          normalizedBuses[0];

        setSelectedBusId(
          firstBus.busId
        );

        setLiveBus(
          firstBus
        );

        setLastUpdate(
          firstBus.updatedAt
        );

        setGpsOnline(
          firstBus.active
        );

        return;
      }

      if (selected) {
        setLiveBus(
          selected
        );

        setLastUpdate(
          selected.updatedAt
        );

        setGpsOnline(
          selected.active
        );
      }
    } catch (error) {
      console.error(
        "❌ Fetch All Buses Error:",
        error
      );

      setBusError(
        "Bus information load করা যায়নি।"
      );
    } finally {
      setBusLoading(false);
    }
  };

  // ====================================================
  // INITIAL BUS FETCH
  // ====================================================

  useEffect(() => {
    fetchAllBuses();

    const interval =
      setInterval(
        fetchAllBuses,
        10000
      );

    return () => {
      clearInterval(
        interval
      );
    };
  }, [
    selectedBusId,
  ]);

  // ====================================================
  // SELECT BUS
  // ====================================================

  const handleSelectBus = (
    busId
  ) => {
    setSelectedBusId(
      busId
    );

    setSpeedHistory([]);

    const selected =
      allBuses.find(
        (bus) =>
          bus.busId === busId
      );

    if (!selected) {
      return;
    }

    setLiveBus(
      selected
    );

    setLastUpdate(
      selected.updatedAt
    );

    setGpsOnline(
      selected.active
    );
  };

  // ====================================================
  // FETCH TRIP HISTORY
  // AXIOS SECURE
  // ====================================================

  const fetchTripHistory =
    async () => {
      try {
        setHistoryLoading(true);
        setHistoryError("");

        const response =
          await axiosSecure.get(
            "/api/bus/trip-history"
          );

        const result =
          response.data;

        let trips = [];

        if (
          Array.isArray(result)
        ) {
          trips = result;
        } else if (
          Array.isArray(
            result?.trips
          )
        ) {
          trips =
            result.trips;
        } else if (
          Array.isArray(
            result?.data
          )
        ) {
          trips =
            result.data;
        }

        // Newest first
        trips.sort(
          (a, b) => {
            const dateA =
              new Date(
                a.completedAt ||
                  a.createdAt ||
                  0
              ).getTime();

            const dateB =
              new Date(
                b.completedAt ||
                  b.createdAt ||
                  0
              ).getTime();

            return (
              dateB - dateA
            );
          }
        );

        setTripHistory(
          trips
        );
      } catch (error) {
        console.error(
          "❌ Trip History Error:",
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
  // TRIP HISTORY AUTO REFRESH
  // ====================================================

  useEffect(() => {
    fetchTripHistory();

    const interval =
      setInterval(
        fetchTripHistory,
        30000
      );

    return () => {
      clearInterval(
        interval
      );
    };
  }, []);

  // ====================================================
  // AI PREDICTIVE ETA
  // AXIOS SECURE
  // ====================================================

  useEffect(() => {
    let cancelled = false;

    const fetchAIInsight =
      async () => {
        try {
          setLoading(true);
          setAiError("");

          const response =
            await axiosSecure.get(
              "/api/analytics/predictive-eta",
              {
                params: {
                  day: selectedDay,
                },
              }
            );

          const data =
            response.data;

          if (!cancelled) {
            setAiInsight(
              data
            );
          }
        } catch (error) {
          console.error(
            "❌ AI ETA Error:",
            error
          );

          if (!cancelled) {
            setAiInsight(null);

            setAiError(
              "AI predictive data পাওয়া যায়নি।"
            );
          }
        } finally {
          if (!cancelled) {
            setLoading(false);
          }
        }
      };

    fetchAIInsight();

    return () => {
      cancelled = true;
    };
  }, [
    selectedDay,
  ]);

  // ====================================================
  // SELECTED BUS STATUS
  // ====================================================

  const selectedBusStatus =
    useMemo(() => {
      return getBusStatus(
        liveBus
      );
    }, [liveBus]);

  // ====================================================
  // TRAFFIC STATUS
  // ====================================================

  const trafficStatus =
    useMemo(() => {
      return getTrafficStatus(
        liveBus?.speed || 0
      );
    }, [liveBus]);

  // ====================================================
  // ACTIVE BUS COUNT
  // ====================================================

  const activeBusCount =
    useMemo(() => {
      return allBuses.filter(
        (bus) =>
          bus.active ||
          bus.online
      ).length;
    }, [allBuses]);

  // ====================================================
  // INACTIVE BUS COUNT
  // ====================================================

  const inactiveBusCount =
    useMemo(() => {
      return allBuses.filter(
        (bus) =>
          !bus.active &&
          !bus.online
      ).length;
    }, [allBuses]);

  // ====================================================
  // LIVE AVERAGE SPEED
  // ====================================================

  const liveAverageSpeed =
    useMemo(() => {
      if (
        speedHistory.length ===
        0
      ) {
        return Number(
          liveBus?.speed || 0
        );
      }

      const total =
        speedHistory.reduce(
          (sum, item) =>
            sum +
            Number(
              item.speed || 0
            ),
          0
        );

      return (
        total /
        speedHistory.length
      );
    }, [
      speedHistory,
      liveBus,
    ]);

  // ====================================================
  // MAX SPEED
  // ====================================================

  const maxSpeed =
    useMemo(() => {
      if (
        speedHistory.length ===
        0
      ) {
        return Number(
          liveBus?.speed || 0
        );
      }

      return Math.max(
        ...speedHistory.map(
          (item) =>
            Number(
              item.speed || 0
            )
        )
      );
    }, [
      speedHistory,
      liveBus,
    ]);

  // ====================================================
  // TRIP STATISTICS
  // ====================================================

  const tripStatistics =
    useMemo(() => {
      const total =
        tripHistory.length;

      const completed =
        tripHistory.filter(
          (trip) => {
            const status =
              String(
                trip.status ||
                  "completed"
              ).toLowerCase();

            return (
              status ===
                "completed" ||
              !trip.status
            );
          }
        ).length;

      const uniqueBuses =
        new Set(
          tripHistory
            .map(
              (trip) =>
                trip.busId
            )
            .filter(Boolean)
        ).size;

      return {
        total,
        completed,
        uniqueBuses,
      };
    }, [
      tripHistory,
    ]);

  // ====================================================
  // JAM INTENSITY
  // ====================================================

  const jamIntensity =
    useMemo(() => {
      if (!aiInsight) {
        return 0;
      }

      const raw =
        aiInsight.jamIntensity ??
        aiInsight.trafficIntensity ??
        0;

      const value =
        parseFloat(
          String(raw).replace(
            "%",
            ""
          )
        );

      return Math.min(
        100,
        Math.max(
          0,
          Number.isNaN(value)
            ? 0
            : value
        )
      );
    }, [
      aiInsight,
    ]);

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <div className="w-full space-y-6 bg-slate-950 p-4 text-slate-100 lg:p-6">

      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-2xl">
            📊
          </div>

          <div>
            <h2 className="text-xl font-black text-white">
              Bus Analytics Dashboard
            </h2>

            <p className="text-xs text-slate-500">
              Real-time telemetry &
              predictive analytics
            </p>
          </div>

        </div>

        {/* SOCKET STATUS */}

        <div
          className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${
            socketConnected
              ? "border-emerald-500/20 bg-emerald-500/10"
              : "border-rose-500/20 bg-rose-500/10"
          }`}
        >

          <span
            className={`relative flex h-3 w-3 rounded-full ${
              socketConnected
                ? "bg-emerald-400"
                : "bg-rose-400"
            }`}
          >

            {socketConnected && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            )}

          </span>

          <div>

            <p
              className={`text-xs font-black ${
                socketConnected
                  ? "text-emerald-400"
                  : "text-rose-400"
              }`}
            >
              {socketConnected
                ? "SOCKET LIVE"
                : "SOCKET OFFLINE"}
            </p>

            <p className="text-[10px] text-slate-500">
              {activeBusCount} active /{" "}
              {allBuses.length} total buses
            </p>

          </div>

        </div>

      </div>

      {/* ==================================================
          ALL BUS STATUS
      ================================================== */}

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-2xl">

        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-center">

          <div>

            <h3 className="text-sm font-black uppercase tracking-wider text-slate-200">
              🚌 Bus Fleet Status
            </h3>

            <p className="mt-1 text-[10px] text-slate-500">
              Live bus availability fetched from backend
            </p>

          </div>

          <button
            onClick={
              fetchAllBuses
            }
            disabled={
              busLoading
            }
            className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-[10px] font-black text-slate-400 transition hover:border-cyan-500/30 hover:text-cyan-400 disabled:opacity-50"
          >
            {busLoading
              ? "Loading..."
              : "↻ Refresh Buses"}
          </button>

        </div>

        {/* BUS ERROR */}

        {busError && (
          <div className="mb-4 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-400">
            ⚠️ {busError}
          </div>
        )}

        {/* BUS SUMMARY */}

        <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">

          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">

            <p className="text-[10px] font-bold uppercase text-slate-600">
              Total Buses
            </p>

            <p className="mt-1 text-2xl font-black text-blue-400">
              {allBuses.length}
            </p>

          </div>

          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">

            <p className="text-[10px] font-bold uppercase text-slate-600">
              Active
            </p>

            <p className="mt-1 text-2xl font-black text-emerald-400">
              {activeBusCount}
            </p>

          </div>

          <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4">

            <p className="text-[10px] font-bold uppercase text-slate-600">
              Inactive
            </p>

            <p className="mt-1 text-2xl font-black text-rose-400">
              {inactiveBusCount}
            </p>

          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">

            <p className="text-[10px] font-bold uppercase text-slate-600">
              Selected
            </p>

            <p className="mt-1 text-sm font-black text-cyan-400">
              {selectedBusId}
            </p>

          </div>

        </div>

        {/* BUS CARDS */}

        {allBuses.length === 0 ? (

          <div className="rounded-2xl border border-dashed border-slate-800 py-10 text-center">

            <div className="mb-2 text-3xl">
              🚌
            </div>

            <p className="text-xs text-slate-500">
              No buses found.
            </p>

          </div>

        ) : (

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">

            {allBuses.map(
              (bus) => {

                const status =
                  getBusStatus(
                    bus
                  );

                const isSelected =
                  bus.busId ===
                  selectedBusId;

                return (
                  <button
                    key={
                      bus.busId
                    }
                    onClick={() =>
                      handleSelectBus(
                        bus.busId
                      )
                    }
                    className={`text-left rounded-2xl border p-4 transition-all ${
                      isSelected
                        ? "border-cyan-500/50 bg-cyan-500/10 shadow-lg shadow-cyan-500/5"
                        : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                    }`}
                  >

                    <div className="flex items-start justify-between gap-3">

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-lg">
                          🚌
                        </div>

                        <div>

                          <p className="text-xs font-black text-slate-100">
                            {bus.busId}
                          </p>

                          <p className="text-[10px] text-slate-600">
                            {bus.name}
                          </p>

                        </div>

                      </div>

                      <span
                        className={`rounded-full border px-2 py-1 text-[8px] font-black ${status.bg} ${status.border} ${status.color}`}
                      >
                        {status.label}
                      </span>

                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">

                      <div>

                        <p className="text-[9px] uppercase text-slate-600">
                          Speed
                        </p>

                        <p className="text-sm font-black text-cyan-400">
                          {Number(
                            bus.speed ||
                              0
                          ).toFixed(
                            1
                          )}{" "}
                          <span className="text-[9px] text-slate-600">
                            km/h
                          </span>
                        </p>

                      </div>

                      <div>

                        <p className="text-[9px] uppercase text-slate-600">
                          Source
                        </p>

                        <p className="text-[10px] font-black text-violet-400">
                          {bus.source ||
                            "unknown"}
                        </p>

                      </div>

                    </div>

                    <div className="mt-3 border-t border-slate-800 pt-3">

                      <p className="text-[9px] text-slate-600">
                        Last Update
                      </p>

                      <p className="mt-1 text-[10px] font-bold text-slate-400">
                        {bus.updatedAt
                          ? getRelativeTime(
                              bus.updatedAt
                            )
                          : "No update"}
                      </p>

                    </div>

                  </button>
                );
              }
            )}

          </div>

        )}

      </div>

      {/* ==================================================
          SELECTED BUS TELEMETRY
      ================================================== */}

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-2xl">

        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-center">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-xl">
              🚌
            </div>

            <div>

              <h3 className="font-black text-slate-100">
                {liveBus?.busId ||
                  selectedBusId}
              </h3>

              <p className="text-[11px] text-slate-500">
                {liveBus?.hostName ||
                  "No active host"}
              </p>

            </div>

          </div>

          {/* STATUS */}

          <div className="flex items-center gap-2">

            <div
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 ${selectedBusStatus.bg} ${selectedBusStatus.border}`}
            >

              <span
                className={`h-2 w-2 rounded-full ${selectedBusStatus.dot}`}
              />

              <span
                className={`text-[11px] font-black ${selectedBusStatus.color}`}
              >
                {selectedBusStatus.label}
              </span>

            </div>

            <div
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 ${trafficStatus.bg} ${trafficStatus.border}`}
            >

              <span
                className={`h-2 w-2 rounded-full ${trafficStatus.dot}`}
              />

              <span
                className={`text-[11px] font-black ${trafficStatus.color}`}
              >
                {trafficStatus.label}
              </span>

            </div>

          </div>

        </div>

        {/* METRICS */}

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Current Speed
            </span>

            <p className="mt-1 text-2xl font-black text-cyan-400">

              {Number(
                liveBus?.speed || 0
              ).toFixed(1)}

              <span className="ml-1 text-xs text-slate-500">
                km/h
              </span>

            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Live Avg Speed
            </span>

            <p className="mt-1 text-2xl font-black text-emerald-400">

              {liveAverageSpeed.toFixed(
                1
              )}

              <span className="ml-1 text-xs text-slate-500">
                km/h
              </span>

            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Max Speed
            </span>

            <p className="mt-1 text-2xl font-black text-violet-400">

              {maxSpeed.toFixed(
                1
              )}

              <span className="ml-1 text-xs text-slate-500">
                km/h
              </span>

            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Last Update
            </span>

            <p className="mt-1 text-lg font-black text-amber-400">

              {lastUpdate
                ? getRelativeTime(
                    lastUpdate
                  )
                : "No update"}

            </p>

          </div>

        </div>

        {/* GPS DETAILS */}

        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Latitude
            </span>

            <p className="mt-1 font-mono text-sm font-bold text-blue-400">

              {liveBus
                ? Number(
                    liveBus.lat
                  ).toFixed(6)
                : "--"}

            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Longitude
            </span>

            <p className="mt-1 font-mono text-sm font-bold text-blue-400">

              {liveBus
                ? Number(
                    liveBus.lng
                  ).toFixed(6)
                : "--"}

            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              GPS Accuracy
            </span>

            <p className="mt-1 text-sm font-black text-cyan-400">

              {liveBus?.accuracy
                ? `±${Math.round(
                    liveBus.accuracy
                  )} m`
                : "--"}

            </p>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Satellites
            </span>

            <p className="mt-1 text-sm font-black text-violet-400">

              {liveBus?.sats ??
                0}

              <span className="ml-1 text-xs text-slate-500">
                SAT
              </span>

            </p>

          </div>

        </div>

        {/* FOOTER */}

        <div className="mt-4 flex flex-col justify-between gap-2 border-t border-slate-800 pt-4 text-[10px] text-slate-500 sm:flex-row">

          <span>
            📡 Socket:{" "}
            <strong
              className={
                socketConnected
                  ? "text-emerald-400"
                  : "text-rose-400"
              }
            >
              {socketConnected
                ? "Connected"
                : "Disconnected"}
            </strong>
          </span>

          <span>
            🛰️ GPS:{" "}
            <strong
              className={
                gpsOnline
                  ? "text-emerald-400"
                  : "text-rose-400"
              }
            >
              {gpsOnline
                ? "ONLINE"
                : "OFFLINE"}
            </strong>
          </span>

          <span>
            🕐 Server:{" "}
            {lastUpdate
              ? formatTime(
                  lastUpdate
                )
              : "--:--:--"}
          </span>

          <span>
            🕐 Local:{" "}
            {formatTime(
              currentTime
            )}
          </span>

        </div>

      </div>

      {/* ==================================================
          SYSTEM STATISTICS
      ================================================== */}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">

          <p className="text-[10px] font-bold uppercase text-slate-600">
            Total Trips
          </p>

          <p className="mt-1 text-xl font-black text-blue-400">
            {tripStatistics.total}
          </p>

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">

          <p className="text-[10px] font-bold uppercase text-slate-600">
            Completed
          </p>

          <p className="mt-1 text-xl font-black text-emerald-400">
            {tripStatistics.completed}
          </p>

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">

          <p className="text-[10px] font-bold uppercase text-slate-600">
            Active Buses
          </p>

          <p className="mt-1 text-xl font-black text-cyan-400">
            {activeBusCount}
          </p>

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">

          <p className="text-[10px] font-bold uppercase text-slate-600">
            Inactive Buses
          </p>

          <p className="mt-1 text-xl font-black text-rose-400">
            {inactiveBusCount}
          </p>

        </div>

      </div>

      {/* ==================================================
          LOWER DASHBOARD
      ================================================== */}

      <div className="grid gap-6 lg:grid-cols-12">

        {/* ==================================================
            AI PREDICTION
        ================================================== */}

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-2xl lg:col-span-5">

          <div className="mb-5 flex flex-col gap-3">

            <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-cyan-400">
              🤖 AI Traffic Prediction
            </h3>

            <div className="flex gap-1 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-1">

              {[
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
              ].map(
                (day) => (
                  <button
                    key={
                      day
                    }
                    onClick={() =>
                      setSelectedDay(
                        day
                      )
                    }
                    className={`rounded-lg px-2 py-1 text-[9px] font-black transition-all ${
                      selectedDay ===
                      day
                        ? "bg-cyan-600 text-white"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {day.substring(
                      0,
                      3
                    )}
                  </button>
                )
              )}

            </div>

          </div>

          {aiError && (
            <div className="mb-4 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-400">
              ⚠️ {aiError}
            </div>
          )}

          {loading ? (

            <div className="flex min-h-[180px] items-center justify-center">

              <div className="text-center">

                <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />

                <p className="text-xs text-slate-500">
                  Processing historical data...
                </p>

              </div>

            </div>

          ) : aiInsight ? (

            <div className="space-y-4">

              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-center">

                  <span className="block text-[10px] font-bold text-slate-500">
                    Historical Avg Speed
                  </span>

                  <p className="mt-1 text-xl font-black text-emerald-400">

                    {aiInsight.averageSpeed ??
                      aiInsight.avgSpeed ??
                      0}

                    <span className="ml-1 text-xs text-slate-500">
                      KM/H
                    </span>

                  </p>

                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-center">

                  <span className="block text-[10px] font-bold text-slate-500">
                    Predicted Trip
                  </span>

                  <p className="mt-1 text-xl font-black text-cyan-400">

                    {aiInsight.aiPredictedDuration ??
                      aiInsight.predictedDuration ??
                      "30 Mins"}

                  </p>

                </div>

              </div>

              <div>

                <div className="mb-2 flex justify-between text-[10px]">

                  <span className="font-bold text-slate-400">
                    Traffic Intensity
                  </span>

                  <span className="font-black text-rose-400">
                    {jamIntensity}%
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-800">

                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 transition-all duration-700"
                    style={{
                      width: `${jamIntensity}%`,
                    }}
                  />

                </div>

              </div>

              <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-xs leading-relaxed text-slate-300">

                <strong className="text-cyan-300">
                  💡 Smart Insight
                </strong>

                <p className="mt-2">

                  {aiInsight.delayNotice ||
                    aiInsight.insight ||
                    aiInsight.message ||
                    "No traffic prediction available."}

                </p>

              </div>

            </div>

          ) : (

            <div className="py-10 text-center text-xs text-slate-500">
              No predictive data available.
            </div>

          )}

          <p className="mt-5 border-t border-slate-800 pt-4 text-[10px] italic text-slate-600">
            Historical prediction is generated from MongoDB trip telemetry.
          </p>

        </div>

        {/* ==================================================
            COMPLETED TRIPS
        ================================================== */}

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-2xl lg:col-span-7">

          <div className="mb-5 flex items-center justify-between">

            <div>

              <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-slate-200">
                🏁 Completed Trips
              </h3>

              <p className="mt-1 text-[10px] text-slate-600">
                Historical trip data from MongoDB
              </p>

            </div>

            <button
              onClick={
                fetchTripHistory
              }
              disabled={
                historyLoading
              }
              className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-[10px] font-bold text-slate-400 transition hover:border-blue-500/30 hover:text-blue-400 disabled:opacity-50"
            >
              {historyLoading
                ? "Loading..."
                : "↻ Refresh"}
            </button>

          </div>

          {historyError && (
            <div className="mb-4 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-400">
              ⚠️ {historyError}
            </div>
          )}

          <div className="custom-scrollbar max-h-[340px] space-y-2 overflow-y-auto pr-1">

            {historyLoading &&
            tripHistory.length ===
              0 ? (

              <div className="py-10 text-center">

                <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />

                <p className="text-xs text-slate-500">
                  Loading trip history...
                </p>

              </div>

            ) : tripHistory.length ===
              0 ? (

              <div className="rounded-2xl border border-dashed border-slate-800 py-10 text-center">

                <div className="mb-2 text-3xl">
                  🚌
                </div>

                <p className="text-xs text-slate-500">
                  No completed trips found.
                </p>

                <p className="mt-1 text-[10px] text-slate-700">
                  Start and complete a bus trip to see history.
                </p>

              </div>

            ) : (

              tripHistory.map(
                (
                  trip,
                  index
                ) => (

                  <div
                    key={
                      trip._id ||
                      trip.tripId ||
                      index
                    }
                    className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-3 transition-all hover:border-slate-700"
                  >

                    <div className="flex min-w-0 items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-lg">
                        🚌
                      </div>

                      <div className="min-w-0">

                        <h4 className="truncate text-xs font-bold text-slate-200">

                          {trip.route ||
                            trip.routeName ||
                            `${trip.startStop || "Start"} → ${trip.endStop || "End"}`}

                        </h4>

                        <span className="text-[10px] text-slate-500">

                          Bus ID:{" "}
                          {trip.busId ||
                            "--"}

                        </span>

                        {trip.direction && (
                          <span className="ml-2 text-[10px] text-cyan-500">
                            •{" "}
                            {trip.direction}
                          </span>
                        )}

                      </div>

                    </div>

                    <div className="ml-3 shrink-0 text-right">

                      <span className="block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[9px] font-black text-emerald-400">

                        Completed

                      </span>

                      <span className="mt-1 block font-mono text-[9px] text-slate-500">

                        {trip.formattedTime ||
                          formatTime(
                            trip.completedAt ||
                              trip.createdAt
                          )}

                      </span>

                    </div>

                  </div>

                )
              )

            )}

          </div>

        </div>

      </div>

      {/* ==================================================
          REAL-TIME SPEED MONITOR
      ================================================== */}

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-2xl">

        <div className="mb-5 flex items-center justify-between">

          <div>

            <h3 className="text-sm font-black uppercase tracking-wider text-slate-200">
              📈 Real-Time Speed Monitor
            </h3>

            <p className="mt-1 text-[10px] text-slate-500">
              Last{" "}
              {
                speedHistory.length
              }{" "}
              telemetry points
            </p>

          </div>

          <div className="text-right">

            <p className="text-[10px] text-slate-500">
              Current
            </p>

            <p className="text-lg font-black text-cyan-400">

              {Number(
                liveBus?.speed || 0
              ).toFixed(1)}

              <span className="ml-1 text-xs text-slate-500">
                km/h
              </span>

            </p>

          </div>

        </div>

        {speedHistory.length >
        0 ? (

          <div className="flex h-36 items-end gap-1 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60 p-4">

            {speedHistory.map(
              (
                point,
                index
              ) => {

                const speed =
                  Number(
                    point.speed ||
                      0
                  );

                const height =
                  Math.min(
                    100,
                    Math.max(
                      4,
                      (speed /
                        60) *
                        100
                    )
                  );

                return (
                  <div
                    key={`${point.time}-${index}`}
                    className="group relative flex h-full flex-1 items-end"
                  >

                    <div
                      className="w-full rounded-t-md bg-cyan-500/70 transition-all duration-300 group-hover:bg-cyan-400"
                      style={{
                        height: `${height}%`,
                      }}
                      title={`${speed.toFixed(
                        1
                      )} km/h`}
                    />

                  </div>
                );
              }
            )}

          </div>

        ) : (

          <div className="flex h-36 items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-950/50">

            <p className="text-xs text-slate-600">
              Waiting for real-time telemetry...
            </p>

          </div>

        )}

      </div>

      {/* ==================================================
          CURRENT LOCATION
      ================================================== */}

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-2xl">

        <div className="mb-4">

          <h3 className="text-sm font-black uppercase tracking-wider text-slate-200">
            📍 Current Bus Location
          </h3>

          <p className="mt-1 text-[10px] text-slate-500">
            Live GPS coordinates received from selected bus
          </p>

        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">

          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4">

            <p className="text-[10px] font-bold uppercase text-slate-500">
              Latitude
            </p>

            <p className="mt-1 font-mono text-lg font-black text-blue-400">

              {liveBus
                ? Number(
                    liveBus.lat
                  ).toFixed(6)
                : "--"}

            </p>

          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4">

            <p className="text-[10px] font-bold uppercase text-slate-500">
              Longitude
            </p>

            <p className="mt-1 font-mono text-lg font-black text-blue-400">

              {liveBus
                ? Number(
                    liveBus.lng
                  ).toFixed(6)
                : "--"}

            </p>

          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">

            <p className="text-[10px] font-bold uppercase text-slate-500">
              GPS Accuracy
            </p>

            <p className="mt-1 text-lg font-black text-cyan-400">

              {liveBus?.accuracy
                ? `±${Math.round(
                    liveBus.accuracy
                  )} m`
                : "--"}

            </p>

          </div>

          <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-4">

            <p className="text-[10px] font-bold uppercase text-slate-500">
              Direction
            </p>

            <p className="mt-1 text-lg font-black capitalize text-violet-400">

              {liveBus?.direction ||
                "--"}

            </p>

          </div>

        </div>

        {lastUpdate && (
          <p className="mt-4 text-[10px] text-slate-600">
            Last GPS update:{" "}
            {formatDateTime(
              lastUpdate
            )}
          </p>
        )}

      </div>

      {/* ==================================================
          SYSTEM FOOTER
      ================================================== */}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">

          <p className="text-[10px] font-bold uppercase text-slate-600">
            Socket Status
          </p>

          <p
            className={`mt-1 text-sm font-black ${
              socketConnected
                ? "text-emerald-400"
                : "text-rose-400"
            }`}
          >
            {socketConnected
              ? "ONLINE"
              : "OFFLINE"}
          </p>

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">

          <p className="text-[10px] font-bold uppercase text-slate-600">
            Selected Bus
          </p>

          <p className="mt-1 text-sm font-black text-blue-400">
            {selectedBusId}
          </p>

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">

          <p className="text-[10px] font-bold uppercase text-slate-600">
            Last Telemetry
          </p>

          <p className="mt-1 text-sm font-black text-amber-400">
            {lastUpdate
              ? getRelativeTime(
                  lastUpdate
                )
              : "Waiting"}
          </p>

        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">

          <p className="text-[10px] font-bold uppercase text-slate-600">
            System Time
          </p>

          <p className="mt-1 text-sm font-black text-violet-400">
            {formatTime(
              currentTime
            )}
          </p>

        </div>

      </div>

    </div>
  );
};

// ======================================================
// DEFAULT EXPORT
// ======================================================

export default AnalyticsAndHistoryPanel;