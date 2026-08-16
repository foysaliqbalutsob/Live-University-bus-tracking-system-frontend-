import { useEffect, useMemo, useState, useCallback } from "react";
import axios from "axios";
import { io } from "socket.io-client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  CircleMarker,
  Tooltip,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ============================================================
// API CONFIG
// ============================================================

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

const socket = io(API_URL, {
  transports: ["websocket", "polling"],
});

// ============================================================
// HSTU ROUTE STOPS
// Same coordinates as backend
// ============================================================

const ROUTE_STOPS = [
  {
    id: 1,
    name: "হাবিপ্রবি মেইন ক্যাম্পাস",
    position: [25.6984, 88.6543],
    baseEta: 0,
  },
  {
    id: 2,
    name: "গোপালগঞ্জ মোড়",
    position: [25.6797, 88.6438],
    baseEta: 5,
  },
  {
    id: 3,
    name: "চেহেলগাজী মাজার",
    position: [25.6667, 88.6396],
    baseEta: 10,
  },
  {
    id: 4,
    name: "সরকারি কলেজ মোড়",
    position: [25.6469, 88.6357],
    baseEta: 15,
  },
  {
    id: 5,
    name: "দিনাজপুর বাস টার্মিনাল",
    position: [25.6383, 88.6362],
    baseEta: 18,
  },
  {
    id: 6,
    name: "মহারাজা মোড়",
    position: [25.6335, 88.6398],
    baseEta: 21,
  },
  {
    id: 7,
    name: "শাহী মসজিদ মোড়",
    position: [25.6292, 88.6423],
    baseEta: 24,
  },
  {
    id: 8,
    name: "শহীদ মিনার মোড়",
    position: [25.6264, 88.6448],
    baseEta: 26,
  },
  {
    id: 9,
    name: "দিনাজপুর সদর হাসপাতাল মোড়",
    position: [25.6235, 88.6468],
    baseEta: 28,
  },
  {
    id: 10,
    name: "গোর-এ-শহীদ বড় ময়দান",
    position: [25.6194, 88.6495],
    baseEta: 30,
  },
];

// ============================================================
// DEFAULT MAP CENTER
// ============================================================

const MAP_CENTER = [25.6605, 88.645];

// ============================================================
// DISTANCE HELPER
// ============================================================

function getDistance(pos1, pos2) {
  if (!pos1 || !pos2) return Infinity;

  return Math.sqrt(
    Math.pow(pos1[0] - pos2[0], 2) +
      Math.pow(pos1[1] - pos2[1], 2)
  );
}

// ============================================================
// FIND NEAREST STOP
// ============================================================

function findNearestStop(lat, lng) {
  if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) {
    return null;
  }

  let nearest = null;
  let minDistance = Infinity;

  ROUTE_STOPS.forEach((stop) => {
    const distance = getDistance(
      [Number(lat), Number(lng)],
      stop.position
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearest = {
        ...stop,
        distance,
      };
    }
  });

  return nearest;
}

// ============================================================
// FORMAT MINUTES AGO
// ============================================================

function minutesAgo(timestamp) {
  if (!timestamp) return null;

  const time = new Date(timestamp).getTime();

  if (!Number.isFinite(time)) return null;

  const diff = Math.max(
    0,
    Math.floor((Date.now() - time) / 60000)
  );

  if (diff === 0) return "এখনই";

  if (diff === 1) return "1 মিনিট আগে";

  return `${diff} মিনিট আগে`;
}

// ============================================================
// FORMAT CLOCK TIME
// ============================================================

function formatTime(timestamp) {
  if (!timestamp) return "--";

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "--";

  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

// ============================================================
// BUS ICON
// ============================================================

const createBusIcon = (bus, selected) => {
  return L.divIcon({
    className: "custom-bus-marker",
    html: `
      <div
        style="
          width:48px;
          height:48px;
          border-radius:16px;
          display:flex;
          align-items:center;
          justify-content:center;
          background:${
            selected
              ? "linear-gradient(135deg,#2563eb,#4f46e5)"
              : "linear-gradient(135deg,#0f172a,#1e293b)"
          };
          border:2px solid ${
            selected ? "#60a5fa" : "#475569"
          };
          box-shadow:0 8px 25px rgba(0,0,0,.45);
          font-size:24px;
        "
      >
        🚌
      </div>

      <div
        style="
          position:absolute;
          left:50%;
          top:52px;
          transform:translateX(-50%);
          background:#020617;
          border:1px solid #334155;
          color:#60a5fa;
          padding:4px 8px;
          border-radius:8px;
          font-size:10px;
          font-weight:800;
          white-space:nowrap;
        "
      >
        ${bus.busId}
      </div>
    `,
    iconSize: [48, 70],
    iconAnchor: [24, 24],
  });
};

// ============================================================
// MAP AUTO FIT
// ============================================================

const MapAutoFit = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (!points || points.length === 0) return;

    const validPoints = points.filter(
      (point) =>
        Array.isArray(point) &&
        point.length === 2 &&
        Number.isFinite(Number(point[0])) &&
        Number.isFinite(Number(point[1]))
    );

    if (!validPoints.length) return;

    const bounds = L.latLngBounds(validPoints);

    map.fitBounds(bounds, {
      padding: [50, 50],
      maxZoom: 15,
    });
  }, [map, points]);

  return null;
};

// ============================================================
// MAP FLY TO SELECTED BUS
// ============================================================

const FlyToBus = ({ bus }) => {
  const map = useMap();

  useEffect(() => {
    if (!bus) return;

    if (
      Number.isFinite(Number(bus.lat)) &&
      Number.isFinite(Number(bus.lng))
    ) {
      map.flyTo(
        [Number(bus.lat), Number(bus.lng)],
        14,
        {
          duration: 0.8,
        }
      );
    }
  }, [bus, map]);

  return null;
};

// ============================================================
// STOP DEPARTURE ANALYSIS
// ============================================================

function analyzeStopHistory(history, direction) {
  if (!Array.isArray(history) || history.length === 0) {
    return [];
  }

  const route =
    direction === "down"
      ? [...ROUTE_STOPS].reverse()
      : ROUTE_STOPS;

  /*
    History backend থেকে newest first আসতে পারে।
    তাই chronological order বানানো হচ্ছে।
  */

  const chronological = [...history]
    .filter(
      (item) =>
        Number.isFinite(Number(item.lat)) &&
        Number.isFinite(Number(item.lng))
    )
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() -
        new Date(b.timestamp).getTime()
    );

  return route.map((stop) => {
    /*
      Stop-এর কাছাকাছি সবচেয়ে recent history point
      খুঁজে বের করা হচ্ছে।
    */

    const stopPoints = chronological.filter((point) => {
      const distance = getDistance(
        [Number(point.lat), Number(point.lng)],
        stop.position
      );

      /*
        Approx ~ 150m radius
      */
      return distance <= 0.0015;
    });

    if (!stopPoints.length) {
      return {
        ...stop,
        visited: false,
        departedAt: null,
        departureMinutesAgo: null,
        lastSeenAt: null,
      };
    }

    const lastPoint =
      stopPoints[stopPoints.length - 1];

    const index =
      chronological.indexOf(lastPoint);

    /*
      Stop থেকে বের হওয়ার জন্য stop area-এর
      পরে প্রথম point নেওয়া হচ্ছে।
    */

    let departurePoint = null;

    for (
      let i = index + 1;
      i < chronological.length;
      i++
    ) {
      const point = chronological[i];

      const distance = getDistance(
        [Number(point.lat), Number(point.lng)],
        stop.position
      );

      if (distance > 0.0015) {
        departurePoint = point;
        break;
      }
    }

    return {
      ...stop,
      visited: true,
      arrivedAt: lastPoint.timestamp,
      lastSeenAt: lastPoint.timestamp,
      departedAt:
        departurePoint?.timestamp ||
        null,
      departureMinutesAgo: departurePoint
        ? minutesAgo(departurePoint.timestamp)
        : null,
    };
  });
}

// ============================================================
// COMPONENT
// ============================================================

const TrackBus = () => {
  // ==========================================================
  // STATE
  // ==========================================================

  const [buses, setBuses] = useState([]);

  const [selectedBusIds, setSelectedBusIds] =
    useState([]);

  const [selectedBusId, setSelectedBusId] =
    useState(null);

  const [historyMap, setHistoryMap] =
    useState({});

  const [loading, setLoading] =
    useState(true);

  const [historyLoading, setHistoryLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [directionFilter, setDirectionFilter] =
    useState("All");

  const [lastUpdated, setLastUpdated] =
    useState(new Date());

  // ==========================================================
  // FETCH BUSES
  // ==========================================================

  const fetchBuses = useCallback(async () => {
    try {
      setError("");

      const response = await axios.get(
        `${API_URL}/api/bus/locations`
      );

      const data = Array.isArray(response.data)
        ? response.data
        : [];

      /*
        Backend নিজেই active / online calculate করছে.
      */

      const activeBuses = data.filter(
        (bus) =>
          bus.online === true ||
          bus.active === true
      );

      setBuses(activeBuses);

      setLastUpdated(new Date());

      /*
        যদি selected bus আর active না থাকে,
        তাহলে নতুন active bus select করা হবে।
      */

      setSelectedBusIds((previous) => {
        const validIds = previous.filter((id) =>
          activeBuses.some(
            (bus) => bus.busId === id
          )
        );

        if (validIds.length > 0) {
          return validIds;
        }

        return activeBuses.length
          ? [activeBuses[0].busId]
          : [];
      });

      setSelectedBusId((previous) => {
        if (
          previous &&
          activeBuses.some(
            (bus) => bus.busId === previous
          )
        ) {
          return previous;
        }

        return activeBuses[0]?.busId || null;
      });
    } catch (err) {
      console.error("Bus fetch error:", err);

      setError(
        err?.response?.data?.error ||
          "Failed to load live buses"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // ==========================================================
  // FETCH HISTORY FOR ACTIVE BUS
  // ==========================================================

  const fetchHistory = useCallback(
    async (busId) => {
      if (!busId) return;

      try {
        setHistoryLoading(true);

        const response = await axios.get(
          `${API_URL}/api/bus/${busId}/history`,
          {
            params: {
              limit: 1000,
            },
          }
        );

        const history =
          response.data?.data || [];

        setHistoryMap((previous) => ({
          ...previous,
          [busId]: history,
        }));
      } catch (err) {
        console.error(
          `History fetch error ${busId}:`,
          err
        );
      } finally {
        setHistoryLoading(false);
      }
    },
    []
  );

  // ==========================================================
  // INITIAL LOAD
  // ==========================================================

  useEffect(() => {
    fetchBuses();

    const interval = setInterval(
      fetchBuses,
      10000
    );

    return () => clearInterval(interval);
  }, [fetchBuses]);

  // ==========================================================
  // LOAD HISTORY FOR SELECTED BUSES
  // ==========================================================

  useEffect(() => {
    selectedBusIds.forEach((busId) => {
      fetchHistory(busId);
    });
  }, [
    selectedBusIds,
    fetchHistory,
  ]);

  // ==========================================================
  // SOCKET.IO LIVE UPDATE
  // ==========================================================

  useEffect(() => {
    const handleBusLocation = (payload) => {
      if (!payload?.busId) return;

      setBuses((previous) => {
        const exists = previous.some(
          (bus) =>
            bus.busId === payload.busId
        );

        if (exists) {
          return previous.map((bus) =>
            bus.busId === payload.busId
              ? {
                  ...bus,
                  ...payload,
                  active: true,
                  online: true,
                }
              : bus
          );
        }

        return [
          ...previous,
          {
            ...payload,
            active: true,
            online: true,
          },
        ];
      });

      setLastUpdated(new Date());
    };

    socket.on(
      "bus-location",
      handleBusLocation
    );

    return () => {
      socket.off(
        "bus-location",
        handleBusLocation
      );
    };
  }, []);

  // ==========================================================
  // FILTERED BUSES
  // ==========================================================

  const filteredBuses = useMemo(() => {
    return buses.filter((bus) => {
      const text =
        `${bus.busId || ""} ${
          bus.name || ""
        } ${
          bus.currentStopName || ""
        }`.toLowerCase();

      const matchesSearch =
        text.includes(
          search.toLowerCase()
        );

      const matchesDirection =
        directionFilter === "All" ||
        bus.direction ===
          directionFilter;

      return (
        matchesSearch &&
        matchesDirection
      );
    });
  }, [
    buses,
    search,
    directionFilter,
  ]);

  // ==========================================================
  // SELECTED BUS
  // ==========================================================

  const selectedBus = useMemo(() => {
    return (
      buses.find(
        (bus) =>
          bus.busId === selectedBusId
      ) || null
    );
  }, [
    buses,
    selectedBusId,
  ]);

  // ==========================================================
  // SELECTED BUS HISTORY
  // ==========================================================

  const selectedHistory =
    selectedBus
      ? historyMap[selectedBus.busId] || []
      : [];

  // ==========================================================
  // SELECTED BUS TRAJECTORY
  // ==========================================================

  const selectedTrajectory =
    useMemo(() => {
      if (!selectedHistory.length) {
        if (
          selectedBus &&
          Number.isFinite(
            Number(selectedBus.lat)
          )
        ) {
          return [
            [
              Number(selectedBus.lat),
              Number(selectedBus.lng),
            ],
          ];
        }

        return [];
      }

      const points =
        [...selectedHistory]
          .sort(
            (a, b) =>
              new Date(
                a.timestamp
              ).getTime() -
              new Date(
                b.timestamp
              ).getTime()
          )
          .map((item) => [
            Number(item.lat),
            Number(item.lng),
          ])
          .filter(
            (point) =>
              Number.isFinite(point[0]) &&
              Number.isFinite(point[1])
          );

      /*
        Current live location history-তে
        এখনও save না হয়ে থাকতে পারে।
        তাই latest live point শেষে add করা হচ্ছে।
      */

      if (selectedBus) {
        const currentPoint = [
          Number(selectedBus.lat),
          Number(selectedBus.lng),
        ];

        if (
          Number.isFinite(currentPoint[0]) &&
          Number.isFinite(currentPoint[1])
        ) {
          points.push(currentPoint);
        }
      }

      return points;
    }, [
      selectedHistory,
      selectedBus,
    ]);

  // ==========================================================
  // STOP ANALYSIS
  // ==========================================================

  const stopAnalysis = useMemo(() => {
    return analyzeStopHistory(
      selectedHistory,
      selectedBus?.direction || "up"
    );
  }, [
    selectedHistory,
    selectedBus,
  ]);

  // ==========================================================
  // CURRENT STOP
  // ==========================================================

  const currentStop = useMemo(() => {
    if (!selectedBus) return null;

    /*
      Backend-এর calculated currentStop ব্যবহার করছি
      প্রথম priority হিসেবে।
    */

    if (selectedBus.currentStopId) {
      return (
        ROUTE_STOPS.find(
          (stop) =>
            stop.id ===
            Number(
              selectedBus.currentStopId
            )
        ) || null
      );
    }

    return findNearestStop(
      selectedBus.lat,
      selectedBus.lng
    );
  }, [selectedBus]);

  // ==========================================================
  // TOGGLE BUS
  // ==========================================================

  const toggleBus = (busId) => {
    setSelectedBusIds((previous) => {
      if (previous.includes(busId)) {
        /*
          At least one bus selected রাখবো।
        */

        if (previous.length === 1) {
          return previous;
        }

        return previous.filter(
          (id) => id !== busId
        );
      }

      return [
        ...previous,
        busId,
      ];
    });

    setSelectedBusId(busId);
  };

  // ==========================================================
  // ALL SELECTED TRAJECTORIES
  // ==========================================================

  const trajectoryPointsForFit =
    useMemo(() => {
      const points = [];

      selectedBusIds.forEach(
        (busId) => {
          const history =
            historyMap[busId] || [];

          history.forEach((item) => {
            if (
              Number.isFinite(
                Number(item.lat)
              ) &&
              Number.isFinite(
                Number(item.lng)
              )
            ) {
              points.push([
                Number(item.lat),
                Number(item.lng),
              ]);
            }
          });

          const bus = buses.find(
            (item) =>
              item.busId === busId
          );

          if (bus) {
            points.push([
              Number(bus.lat),
              Number(bus.lng),
            ]);
          }
        }
      );

      return points;
    }, [
      selectedBusIds,
      historyMap,
      buses,
    ]);

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">

      {/* ======================================================
          HEADER
      ======================================================= */}

      <section className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-5 py-8">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                  UniTransit Live Transportation
                </span>
              </div>

              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Track Your Bus
              </h1>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                রিয়েল-টাইম বাস অবস্থান, GPS trajectory,
                current stop, stop departure time এবং route
                history দেখুন।
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
              </div>

              <div>
                <p className="text-xs font-bold text-emerald-400">
                  SYSTEM ONLINE
                </p>

                <p className="text-[11px] text-slate-500">
                  Updated{" "}
                  {formatTime(lastUpdated)}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================
          CONTENT
      ======================================================= */}

      <section className="mx-auto max-w-7xl px-5 py-8">

        {/* ====================================================
            ERROR
        ===================================================== */}

        {error && (
          <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* ====================================================
            SEARCH + FILTER
        ===================================================== */}

        <div className="mb-6 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto]">

          <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3">

            <svg
              className="h-5 w-5 text-slate-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
              />
            </svg>

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search bus number, name or stop..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
            />
          </div>

          <div className="flex rounded-2xl border border-slate-800 bg-slate-900/60 p-1">

            {[
              "All",
              "up",
              "down",
            ].map((item) => (
              <button
                key={item}
                onClick={() =>
                  setDirectionFilter(item)
                }
                className={`rounded-xl px-5 py-2.5 text-xs font-bold transition ${
                  directionFilter === item
                    ? "bg-blue-600 text-white"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                {item === "All"
                  ? "All"
                  : item === "up"
                  ? "Campus → City"
                  : "City → Campus"}
              </button>
            ))}
          </div>
        </div>

        {/* ====================================================
            LIVE BUS TOGGLE
        ===================================================== */}

        <div className="mb-8">

          <div className="mb-4 flex items-center justify-between">

            <div>
              <h2 className="text-lg font-black text-white">
                Active Buses
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {filteredBuses.length}টি bus বর্তমানে live
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Live GPS
            </div>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center text-sm text-slate-500">
              Loading live buses...
            </div>
          ) : filteredBuses.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center">
              <div className="text-4xl">🚌</div>

              <p className="mt-3 font-bold text-white">
                No active buses
              </p>

              <p className="mt-1 text-xs text-slate-500">
                বর্তমানে কোনো bus GPS পাঠাচ্ছে না।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {filteredBuses.map((bus) => {

                const active =
                  selectedBusIds.includes(
                    bus.busId
                  );

                const isMain =
                  selectedBusId ===
                  bus.busId;

                return (
                  <button
                    key={bus.busId}
                    onClick={() =>
                      toggleBus(
                        bus.busId
                      )
                    }
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-blue-500/50 bg-blue-500/10 shadow-xl shadow-blue-500/5"
                        : "border-slate-800 bg-slate-900/40 hover:border-slate-700"
                    }`}
                  >

                    <div className="mb-4 flex items-start justify-between">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-xl">
                        🚌
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                          active
                            ? "bg-blue-500/20 text-blue-400"
                            : "bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        {active
                          ? "SELECTED"
                          : "LIVE"}
                      </span>

                    </div>

                    <h3 className="font-bold text-white">
                      {bus.name ||
                        `HSTU ${bus.busId}`}
                    </h3>

                    <p className="mt-1 text-[11px] text-slate-500">
                      {bus.busId}
                    </p>

                    <p className="mt-3 text-xs text-slate-400">
                      {bus.currentStopName ||
                        "Route"}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3">

                      <div>
                        <p className="text-[9px] uppercase text-slate-600">
                          Speed
                        </p>

                        <p className="text-sm font-black text-white">
                          {Number(
                            bus.speed || 0
                          ).toFixed(1)}{" "}
                          km/h
                        </p>
                      </div>

                      <div>
                        <p className="text-[9px] uppercase text-slate-600">
                          Direction
                        </p>

                        <p className="text-sm font-black text-white">
                          {bus.direction ===
                          "down"
                            ? "City → Campus"
                            : "Campus → City"}
                        </p>
                      </div>

                    </div>

                    {isMain && (
                      <div className="mt-4 border-t border-blue-500/10 pt-3 text-[10px] font-bold text-blue-400">
                        ● Detailed analysis selected
                      </div>
                    )}

                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ====================================================
            MAP + DETAILS
        ===================================================== */}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">

          {/* ==================================================
              MAP
          =================================================== */}

          <div className="relative h-[600px] overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 xl:col-span-8">

            <MapContainer
              center={MAP_CENTER}
              zoom={13}
              scrollWheelZoom={true}
              className="h-full w-full"
            >

              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* =================================================
                  ROUTE BASELINE
              ================================================== */}

              <Polyline
                positions={ROUTE_STOPS.map(
                  (stop) =>
                    stop.position
                )}
                pathOptions={{
                  color: "#2563eb",
                  weight: 5,
                  opacity: 0.45,
                  dashArray: "10 10",
                }}
              />

              {/* =================================================
                  ALL STOPS
              ================================================== */}

              {ROUTE_STOPS.map((stop) => {

                const isCurrent =
                  currentStop?.id ===
                  stop.id;

                return (
                  <CircleMarker
                    key={stop.id}
                    center={
                      stop.position
                    }
                    radius={
                      isCurrent
                        ? 10
                        : 7
                    }
                    pathOptions={{
                      color: isCurrent
                        ? "#22c55e"
                        : "#f59e0b",
                      fillColor: isCurrent
                        ? "#22c55e"
                        : "#f59e0b",
                      fillOpacity: 1,
                    }}
                  >
                    <Tooltip
                      direction="top"
                      offset={[0, -8]}
                    >
                      <div className="text-xs">
                        <strong>
                          {stop.id}.{" "}
                          {stop.name}
                        </strong>

                        {isCurrent && (
                          <div>
                            🚌 Current Stop
                          </div>
                        )}
                      </div>
                    </Tooltip>
                  </CircleMarker>
                );
              })}

              {/* =================================================
                  BUS TRAJECTORIES
              ================================================== */}

              {selectedBusIds.map(
                (busId, index) => {

                  const history =
                    historyMap[
                      busId
                    ] || [];

                  const trajectory =
                    history
                      .slice()
                      .sort(
                        (a, b) =>
                          new Date(
                            a.timestamp
                          ).getTime() -
                          new Date(
                            b.timestamp
                          ).getTime()
                      )
                      .map(
                        (item) => [
                          Number(
                            item.lat
                          ),
                          Number(
                            item.lng
                          ),
                        ]
                      )
                      .filter(
                        (point) =>
                          Number.isFinite(
                            point[0]
                          ) &&
                          Number.isFinite(
                            point[1]
                          )
                      );

                  const bus =
                    buses.find(
                      (item) =>
                        item.busId ===
                        busId
                    );

                  if (
                    bus &&
                    Number.isFinite(
                      Number(
                        bus.lat
                      )
                    )
                  ) {
                    trajectory.push([
                      Number(
                        bus.lat
                      ),
                      Number(
                        bus.lng
                      ),
                    ]);
                  }

                  if (
                    trajectory.length <
                    2
                  ) {
                    return null;
                  }

                  return (
                    <Polyline
                      key={`trajectory-${busId}`}
                      positions={
                        trajectory
                      }
                      pathOptions={{
                        color:
                          index % 2 ===
                          0
                            ? "#2563eb"
                            : "#8b5cf6",
                        weight: 7,
                        opacity: 0.8,
                      }}
                    />
                  );
                }
              )}

              {/* =================================================
                  LIVE BUS MARKERS
              ================================================== */}

              {buses.map((bus) => {

                const selected =
                  selectedBusIds.includes(
                    bus.busId
                  );

                if (
                  !Number.isFinite(
                    Number(bus.lat)
                  )
                ) {
                  return null;
                }

                return (
                  <Marker
                    key={bus.busId}
                    position={[
                      Number(
                        bus.lat
                      ),
                      Number(
                        bus.lng
                      ),
                    ]}
                    icon={createBusIcon(
                      bus,
                      selected
                    )}
                    eventHandlers={{
                      click: () => {
                        setSelectedBusId(
                          bus.busId
                        );

                        if (
                          !selectedBusIds.includes(
                            bus.busId
                          )
                        ) {
                          setSelectedBusIds(
                            (previous) => [
                              ...previous,
                              bus.busId,
                            ]
                          );
                        }
                      },
                    }}
                  >
                    <Tooltip>
                      <strong>
                        {bus.busId}
                      </strong>

                      <br />

                      Speed:{" "}
                      {Number(
                        bus.speed ||
                          0
                      ).toFixed(1)}{" "}
                      km/h

                      <br />

                      Stop:{" "}
                      {bus.currentStopName ||
                        "Route"}
                    </Tooltip>
                  </Marker>
                );
              })}

              <MapAutoFit
                points={
                  trajectoryPointsForFit
                }
              />

              <FlyToBus
                bus={selectedBus}
              />

            </MapContainer>

            {/* ==================================================
                MAP HEADER
            =================================================== */}

            <div className="pointer-events-none absolute left-5 right-5 top-5 z-[1000] flex items-start justify-between">

              <div className="rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 shadow-xl backdrop-blur">

                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Live GPS Map
                </p>

                <p className="mt-1 text-xs font-bold text-white">
                  {selectedBus
                    ? selectedBus.name ||
                      selectedBus.busId
                    : "No bus selected"}
                </p>

                <p className="mt-1 text-[10px] text-slate-500">
                  {selectedBusIds.length}{" "}
                  bus trajectory visible
                </p>
              </div>

              <button
                onClick={fetchBuses}
                className="pointer-events-auto rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-xs font-bold text-slate-400 backdrop-blur transition hover:text-white"
              >
                ↻ Refresh
              </button>

            </div>

            {/* ==================================================
                LEGEND
            =================================================== */}

            <div className="absolute bottom-5 left-5 z-[1000] rounded-xl border border-slate-800 bg-slate-950/90 p-3 backdrop-blur">

              <div className="flex flex-wrap gap-4 text-[10px] font-bold text-slate-400">

                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                  Live Bus
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  Bus Stop
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  Current Stop
                </div>

              </div>
            </div>

          </div>

          {/* ==================================================
              BUS DETAILS
          =================================================== */}

          <aside className="xl:col-span-4">

            <div className="h-full rounded-3xl border border-slate-800 bg-slate-900/50 p-5">

              {selectedBus ? (
                <>
                  {/* ==========================================
                      HEADER
                  =========================================== */}

                  <div className="flex items-center justify-between border-b border-slate-800 pb-5">

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        Selected Bus
                      </p>

                      <h2 className="mt-1 text-xl font-black text-white">
                        {selectedBus.name ||
                          selectedBus.busId}
                      </h2>

                      <p className="mt-1 text-[10px] text-slate-600">
                        {selectedBus.busId}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-xl">
                      🚌
                    </div>

                  </div>

                  {/* ==========================================
                      CURRENT STATUS
                  =========================================== */}

                  <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">

                    <div className="flex items-center justify-between">

                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />

                        <span className="text-xs font-bold text-emerald-400">
                          LIVE GPS
                        </span>
                      </div>

                      <span className="text-[10px] text-slate-500">
                        {selectedBus.source}
                      </span>

                    </div>

                    <p className="mt-3 text-xs text-slate-400">
                      Direction:{" "}
                      <strong className="text-white">
                        {selectedBus.direction ===
                        "down"
                          ? "City → Campus"
                          : "Campus → City"}
                      </strong>
                    </p>

                  </div>

                  {/* ==========================================
                      CURRENT STOP
                  =========================================== */}

                  <div className="mt-4 rounded-2xl border border-green-500/20 bg-green-500/5 p-5">

                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
                      Current Stop
                    </p>

                    <p className="mt-2 text-lg font-black text-green-400">
                      {currentStop?.name ||
                        selectedBus.currentStopName ||
                        "রুটে চলছে"}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-500">
                      Stop ID:{" "}
                      {currentStop?.id ||
                        selectedBus.currentStopId ||
                        "--"}
                    </p>

                  </div>

                  {/* ==========================================
                      STATS
                  =========================================== */}

                  <div className="mt-4 grid grid-cols-2 gap-3">

                    <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
                      <p className="text-[10px] uppercase tracking-wider text-slate-600">
                        Speed
                      </p>

                      <p className="mt-1 text-xl font-black text-white">
                        {Number(
                          selectedBus.speed ||
                            0
                        ).toFixed(1)}{" "}
                        km/h
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
                      <p className="text-[10px] uppercase tracking-wider text-slate-600">
                        Accuracy
                      </p>

                      <p className="mt-1 text-xl font-black text-white">
                        {Number(
                          selectedBus.accuracy ||
                            0
                        ).toFixed(0)}{" "}
                        m
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
                      <p className="text-[10px] uppercase tracking-wider text-slate-600">
                        GPS Satellites
                      </p>

                      <p className="mt-1 text-xl font-black text-white">
                        {selectedBus.sats ||
                          "--"}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
                      <p className="text-[10px] uppercase tracking-wider text-slate-600">
                        Last Update
                      </p>

                      <p className="mt-1 text-sm font-black text-white">
                        {formatTime(
                          selectedBus.timestamp
                        )}
                      </p>
                    </div>

                  </div>

                  {/* ==========================================
                      ROUTE TRAJECTORY INFO
                  =========================================== */}

                  <div className="mt-5 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4">

                    <div className="flex items-center justify-between">

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          GPS Trajectory
                        </p>

                        <p className="mt-1 text-sm font-black text-white">
                          {selectedTrajectory.length}{" "}
                          GPS points
                        </p>
                      </div>

                      {historyLoading && (
                        <span className="text-[10px] text-blue-400">
                          Loading...
                        </span>
                      )}

                    </div>

                    <p className="mt-2 text-[10px] leading-5 text-slate-500">
                      Map-এর blue line হলো এই bus-এর
                      recorded GPS movement।
                    </p>

                  </div>

                  {/* ==========================================
                      STOP GRAPH / TIMELINE
                  =========================================== */}

                  <div className="mt-6">

                    <div className="mb-3 flex items-center justify-between">

                      <h3 className="text-sm font-black text-white">
                        Route Stop Timeline
                      </h3>

                      <span className="text-[10px] text-slate-600">
                        {selectedBus.direction ===
                        "down"
                          ? "RETURN"
                          : "OUTBOUND"}
                      </span>

                    </div>

                    <div className="max-h-[380px] space-y-2 overflow-y-auto pr-1">

                      {stopAnalysis.map(
                        (
                          stop,
                          index
                        ) => {

                          const isCurrent =
                            currentStop?.id ===
                            stop.id;

                          return (
                            <div
                              key={stop.id}
                              className={`relative flex gap-3 rounded-xl border p-3 ${
                                isCurrent
                                  ? "border-green-500/30 bg-green-500/5"
                                  : "border-slate-800 bg-slate-950/40"
                              }`}
                            >

                              {/* Timeline line */}

                              {index !==
                                stopAnalysis.length -
                                  1 && (
                                <div className="absolute left-[22px] top-[40px] h-[calc(100%+8px)] w-px bg-slate-800" />
                              )}

                              <div
                                className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-black ${
                                  isCurrent
                                    ? "bg-green-500 text-white"
                                    : stop.visited
                                    ? "bg-blue-500/20 text-blue-400"
                                    : "bg-slate-800 text-slate-500"
                                }`}
                              >
                                {stop.id}
                              </div>

                              <div className="min-w-0 flex-1">

                                <div className="flex items-start justify-between gap-2">

                                  <div>
                                    <p
                                      className={`text-xs font-bold ${
                                        isCurrent
                                          ? "text-green-400"
                                          : "text-slate-300"
                                      }`}
                                    >
                                      {stop.name}
                                    </p>

                                    {isCurrent && (
                                      <p className="mt-0.5 text-[9px] font-bold text-green-500">
                                        ● CURRENT STOP
                                      </p>
                                    )}
                                  </div>

                                  {stop.visited ? (
                                    <span className="shrink-0 rounded-full bg-blue-500/10 px-2 py-1 text-[9px] font-bold text-blue-400">
                                      VISITED
                                    </span>
                                  ) : (
                                    <span className="shrink-0 rounded-full bg-slate-800 px-2 py-1 text-[9px] font-bold text-slate-500">
                                      UPCOMING
                                    </span>
                                  )}

                                </div>

                                {stop.visited && (
                                  <div className="mt-2 grid grid-cols-2 gap-2">

                                    <div>
                                      <p className="text-[8px] uppercase text-slate-600">
                                        Last Seen
                                      </p>

                                      <p className="text-[10px] font-bold text-slate-400">
                                        {formatTime(
                                          stop.lastSeenAt
                                        )}
                                      </p>
                                    </div>

                                    <div>
                                      <p className="text-[8px] uppercase text-slate-600">
                                        Left
                                      </p>

                                      <p className="text-[10px] font-bold text-emerald-400">
                                        {stop.departureMinutesAgo ||
                                          "Still here"}
                                      </p>
                                    </div>

                                  </div>
                                )}

                                {!stop.visited && (
                                  <p className="mt-2 text-[9px] text-slate-600">
                                    Bus has not reached this
                                    stop in recorded history.
                                  </p>
                                )}

                              </div>

                            </div>
                          );
                        }
                      )}

                    </div>
                  </div>

                  {/* ==========================================
                      LAST UPDATE
                  =========================================== */}

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">

                    <span className="text-[10px] text-slate-600">
                      Backend last update
                    </span>

                    <span className="text-[10px] font-bold text-slate-400">
                      {formatTime(
                        selectedBus.timestamp
                      )}
                    </span>

                  </div>
                </>
              ) : (
                <div className="flex h-full min-h-[500px] items-center justify-center text-center">

                  <div>
                    <div className="text-5xl">
                      🚌
                    </div>

                    <h2 className="mt-4 font-black text-white">
                      No Active Bus
                    </h2>

                    <p className="mt-2 text-xs text-slate-500">
                      কোনো bus বর্তমানে live GPS পাঠাচ্ছে না।
                    </p>
                  </div>

                </div>
              )}

            </div>
          </aside>
        </div>

        {/* ====================================================
            ALL STOP GRAPH
        ===================================================== */}

        {selectedBus && (
          <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/50 p-6">

            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  Complete Route
                </p>

                <h2 className="mt-1 text-xl font-black text-white">
                  {selectedBus.name ||
                    selectedBus.busId}{" "}
                  — Stopage Analysis
                </h2>
              </div>

              <div className="text-xs text-slate-500">
                Recorded history:{" "}
                <strong className="text-slate-300">
                  {selectedHistory.length}
                </strong>{" "}
                points
              </div>

            </div>

            {/* ================================================
                HORIZONTAL STOP GRAPH
            ================================================= */}

            <div className="overflow-x-auto pb-4">

              <div className="min-w-[1000px]">

                {/* Line */}

                <div className="relative h-3 rounded-full bg-slate-800">

                  <div
                    className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 transition-all"
                    style={{
                      width: `${
                        currentStop
                          ? (currentStop.id /
                              ROUTE_STOPS.length) *
                            100
                          : 0
                      }%`,
                    }}
                  />

                </div>

                {/* Stops */}

                <div className="mt-[-9px] flex justify-between">

                  {(selectedBus.direction ===
                  "down"
                    ? [...ROUTE_STOPS].reverse()
                    : ROUTE_STOPS
                  ).map((stop) => {

                    const analysis =
                      stopAnalysis.find(
                        (item) =>
                          item.id ===
                          stop.id
                      );

                    const current =
                      currentStop?.id ===
                      stop.id;

                    return (
                      <div
                        key={stop.id}
                        className="relative w-[90px] text-center"
                      >

                        <div
                          className={`mx-auto h-6 w-6 rounded-full border-4 border-slate-950 ${
                            current
                              ? "bg-green-500 shadow-lg shadow-green-500/40"
                              : analysis?.visited
                              ? "bg-blue-500"
                              : "bg-slate-700"
                          }`}
                        />

                        <p
                          className={`mt-3 text-[10px] font-bold ${
                            current
                              ? "text-green-400"
                              : analysis?.visited
                              ? "text-blue-400"
                              : "text-slate-600"
                          }`}
                        >
                          {stop.id}.{" "}
                          {stop.name}
                        </p>

                        <p className="mt-1 text-[9px] text-slate-600">
                          {analysis?.visited
                            ? analysis.departureMinutesAgo
                              ? `Left ${analysis.departureMinutesAgo}`
                              : "At stop"
                            : "Upcoming"}
                        </p>

                      </div>
                    );
                  })}

                </div>
              </div>
            </div>

            {/* ================================================
                GRAPH LEGEND
            ================================================= */}

            <div className="mt-5 flex flex-wrap gap-5 border-t border-slate-800 pt-5 text-[10px] font-bold text-slate-500">

              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                Current Stop
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                Already Visited
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                Upcoming Stop
              </div>

            </div>

          </section>
        )}

      </section>
    </main>
  );
};

export default TrackBus;