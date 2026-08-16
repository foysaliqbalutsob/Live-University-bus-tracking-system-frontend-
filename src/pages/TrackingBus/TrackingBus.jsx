import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import useAxiosSecure from "../../Hooks/useAxiosSecure";

import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  Popup,
  CircleMarker,
  Tooltip,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ============================================================
// HSTU ROUTE STOPS
// ============================================================

const BASE_STOPS = [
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
// BUS COLORS
// ============================================================

const BUS_COLORS = [
  "#22d3ee",
  "#a78bfa",
  "#34d399",
  "#f59e0b",
  "#f43f5e",
  "#60a5fa",
];

// ============================================================
// HELPERS
// ============================================================

const getBusId = (bus) =>
  bus?.busId || bus?._id || bus?.id;

const getDistance = (a, b) => {
  if (!a || !b) return Infinity;

  const latDiff = a[0] - b[0];
  const lngDiff = a[1] - b[1];

  return Math.sqrt(
    latDiff * latDiff +
      lngDiff * lngDiff
  );
};

const formatTime = (date) => {
  if (!date) return "--:--";

  const d = new Date(date);

  if (Number.isNaN(d.getTime())) {
    return "--:--";
  }

  return d.toLocaleTimeString("en-BD", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDateTime = (date) => {
  if (!date) return "--";

  const d = new Date(date);

  if (Number.isNaN(d.getTime())) {
    return "--";
  }

  return d.toLocaleString("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const minutesAgo = (date) => {
  if (!date) return null;

  const timestamp =
    new Date(date).getTime();

  if (Number.isNaN(timestamp)) {
    return null;
  }

  const diff = Math.max(
    0,
    Date.now() - timestamp
  );

  return Math.floor(
    diff / 60000
  );
};

const formatDuration = (ms) => {
  if (!ms || ms < 0) {
    return "0 min";
  }

  const totalMinutes =
    Math.floor(ms / 60000);

  const hours =
    Math.floor(totalMinutes / 60);

  const minutes =
    totalMinutes % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
};

// ============================================================
// DISTANCE BETWEEN GPS POINTS
// Haversine
// ============================================================

const haversineDistance = (
  lat1,
  lon1,
  lat2,
  lon2
) => {
  const R = 6371;

  const dLat =
    ((lat2 - lat1) * Math.PI) / 180;

  const dLon =
    ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(
      (lat1 * Math.PI) / 180
    ) *
      Math.cos(
        (lat2 * Math.PI) / 180
      ) *
      Math.sin(dLon / 2) ** 2;

  return (
    R *
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    )
  );
};

// ============================================================
// MAP FIT BOUNDS
// ============================================================

const FitHistoryBounds = ({
  histories,
}) => {
  const map = useMap();

  useEffect(() => {
    const points = [];

    histories.forEach((history) => {
      history.forEach((item) => {
        const lat = Number(item.lat);
        const lng = Number(item.lng);

        if (
          Number.isFinite(lat) &&
          Number.isFinite(lng)
        ) {
          points.push([lat, lng]);
        }
      });
    });

    if (points.length > 1) {
      map.fitBounds(points, {
        padding: [40, 40],
      });
    }
  }, [histories, map]);

  return null;
};

// ============================================================
// BUS MARKER
// ============================================================

const createBusIcon = (
  busId,
  color
) => {
  return L.divIcon({
    className: "",
    html: `
      <div
        style="
          width:48px;
          height:48px;
          border-radius:50%;
          background:#020617;
          border:3px solid ${color};
          box-shadow:0 0 20px ${color};
          display:flex;
          align-items:center;
          justify-content:center;
          color:white;
          font-size:20px;
        "
      >
        🚌
      </div>

      <div
        style="
          margin-top:3px;
          background:#020617;
          border:1px solid ${color};
          color:white;
          padding:3px 7px;
          border-radius:6px;
          font-size:9px;
          font-weight:800;
          white-space:nowrap;
          text-align:center;
        "
      >
        ${busId}
      </div>
    `,

    iconSize: [80, 70],
    iconAnchor: [40, 35],
  });
};

// ============================================================
// HISTORY ANALYSIS
// ============================================================

const analyzeHistory = (
  history
) => {
  if (!history || history.length === 0) {
    return {
      points: 0,
      distance: 0,
      avgSpeed: 0,
      maxSpeed: 0,
      duration: 0,
      firstTime: null,
      lastTime: null,
    };
  }

  const sorted = [...history].sort(
    (a, b) =>
      new Date(a.timestamp) -
      new Date(b.timestamp)
  );

  let distance = 0;

  const speeds = [];

  for (
    let i = 1;
    i < sorted.length;
    i++
  ) {
    const previous = sorted[i - 1];
    const current = sorted[i];

    const lat1 = Number(previous.lat);
    const lng1 = Number(previous.lng);

    const lat2 = Number(current.lat);
    const lng2 = Number(current.lng);

    if (
      Number.isFinite(lat1) &&
      Number.isFinite(lng1) &&
      Number.isFinite(lat2) &&
      Number.isFinite(lng2)
    ) {
      distance += haversineDistance(
        lat1,
        lng1,
        lat2,
        lng2
      );
    }
  }

  sorted.forEach((item) => {
    const speed = Number(
      item.speed || 0
    );

    if (Number.isFinite(speed)) {
      speeds.push(speed);
    }
  });

  const firstTime =
    sorted[0]?.timestamp;

  const lastTime =
    sorted[sorted.length - 1]
      ?.timestamp;

  const avgSpeed =
    speeds.length > 0
      ? speeds.reduce(
          (sum, speed) =>
            sum + speed,
          0
        ) / speeds.length
      : 0;

  const maxSpeed =
    speeds.length > 0
      ? Math.max(...speeds)
      : 0;

  const duration =
    firstTime && lastTime
      ? new Date(lastTime).getTime() -
        new Date(firstTime).getTime()
      : 0;

  return {
    points: sorted.length,

    distance,

    avgSpeed,

    maxSpeed,

    duration,

    firstTime,

    lastTime,
  };
};

// ============================================================
// STOP ANALYSIS
// ============================================================

const analyzeStops = (
  history,
  bus
) => {
  const sorted = [...history].sort(
    (a, b) =>
      new Date(a.timestamp) -
      new Date(b.timestamp)
  );

  const direction =
    bus?.direction || "up";

  const stops =
    direction === "down"
      ? [...BASE_STOPS].reverse()
      : [...BASE_STOPS];

  return stops.map((stop) => {
    // --------------------------------------------------------
    // Backend already gives currentStopId/currentStopName
    // --------------------------------------------------------

    const stopHistory =
      sorted.filter(
        (item) =>
          Number(
            item.currentStopId
          ) === stop.id
      );

    const latest =
      stopHistory[
        stopHistory.length - 1
      ];

    // --------------------------------------------------------
    // If backend currentStopId is unavailable,
    // calculate using GPS distance
    // --------------------------------------------------------

    let nearestHistory =
      latest || null;

    if (!nearestHistory) {
      let minDistance =
        Infinity;

      sorted.forEach((item) => {
        const distance =
          getDistance(
            [
              Number(item.lat),
              Number(item.lng),
            ],
            stop.position
          );

        // Roughly 150m
        if (
          distance < 0.0015 &&
          distance < minDistance
        ) {
          minDistance = distance;
          nearestHistory = item;
        }
      });
    }

    if (!nearestHistory) {
      return {
        ...stop,
        status: "not-visited",
        lastVisit: null,
        leftAgo: null,
      };
    }

    const latestTimestamp =
      new Date(
        sorted[
          sorted.length - 1
        ]?.timestamp
      ).getTime();

    const stopTimestamp =
      new Date(
        nearestHistory.timestamp
      ).getTime();

    // --------------------------------------------------------
    // Current stop?
    // --------------------------------------------------------

    const isCurrent =
      latest?.currentStopId ===
      stop.id;

    // --------------------------------------------------------
    // How long ago?
    // --------------------------------------------------------

    const elapsed =
      Math.max(
        0,
        latestTimestamp -
          stopTimestamp
      );

    const elapsedMinutes =
      Math.floor(
        elapsed / 60000
      );

    return {
      ...stop,

      status: isCurrent
        ? "current"
        : "visited",

      lastVisit:
        nearestHistory.timestamp,

      leftAgo:
        isCurrent
          ? 0
          : elapsedMinutes,
    };
  });
};

// ============================================================
// STOP STATUS UI
// ============================================================

const StopStatus = ({
  stop,
}) => {
  if (
    stop.status ===
    "current"
  ) {
    return (
      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-black text-cyan-300">
        🚌 CURRENT
      </span>
    );
  }

  if (
    stop.status ===
    "visited"
  ) {
    return (
      <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-black text-emerald-300">
        ✓ VISITED
      </span>
    );
  }

  return (
    <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 text-[10px] font-black text-slate-500">
      NOT VISITED
    </span>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const TripHistory = () => {
  const axiosSecure =
    useAxiosSecure();

  // ==========================================================
  // STATE
  // ==========================================================

  const [buses, setBuses] =
    useState([]);

  const [selectedBuses, setSelectedBuses] =
    useState([]);

  const [histories, setHistories] =
    useState({});

  const [loading, setLoading] =
    useState(true);

  const [historyLoading, setHistoryLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [lastRefresh, setLastRefresh] =
    useState(new Date());

  // ==========================================================
  // FETCH BUSES
  // ==========================================================

  const fetchBuses =
    useCallback(async () => {
      try {
        const response =
          await axiosSecure.get(
            "/api/bus/locations"
          );

        const data =
          Array.isArray(
            response.data
          )
            ? response.data
            : [];

        const active =
          data.filter(
            (bus) =>
              bus.active === true ||
              bus.online === true
          );

        setBuses(active);

        // Select all active buses initially
        setSelectedBuses(
          (previous) => {
            if (
              previous.length > 0
            ) {
              return previous.filter(
                (id) =>
                  active.some(
                    (bus) =>
                      getBusId(bus) ===
                      id
                  )
              );
            }

            return active.map(
              getBusId
            );
          }
        );

        return active;
      } catch (err) {
        console.error(
          "Bus fetch error:",
          err
        );

        setError(
          "Active bus list load করা যায়নি।"
        );

        return [];
      }
    }, [axiosSecure]);

  // ==========================================================
  // FETCH HISTORY FOR ONE BUS
  // ==========================================================

  const fetchBusHistory =
    useCallback(
      async (busId) => {
        try {
          const response =
            await axiosSecure.get(
              `/api/bus/${busId}/history`,
              {
                params: {
                  limit: 1000,
                },
              }
            );

          const result =
            response.data;

          let history = [];

          if (
            Array.isArray(result)
          ) {
            history = result;
          } else if (
            Array.isArray(
              result?.data
            )
          ) {
            history =
              result.data;
          }

          return {
            busId,
            history,
          };
        } catch (err) {
          console.error(
            `History error ${busId}:`,
            err
          );

          return {
            busId,
            history: [],
          };
        }
      },
      [axiosSecure]
    );

  // ==========================================================
  // FETCH ALL SELECTED BUS HISTORIES
  // ==========================================================

  const fetchHistories =
    useCallback(
      async (busIds) => {
        if (
          !busIds ||
          busIds.length === 0
        ) {
          setHistories({});
          return;
        }

        try {
          setHistoryLoading(true);

          const results =
            await Promise.all(
              busIds.map(
                fetchBusHistory
              )
            );

          const next = {};

          results.forEach(
            ({
              busId,
              history,
            }) => {
              next[busId] =
                history;
            }
          );

          setHistories(next);

          setLastRefresh(
            new Date()
          );
        } catch (err) {
          console.error(
            "History loading error:",
            err
          );
        } finally {
          setHistoryLoading(false);
        }
      },
      [fetchBusHistory]
    );

  // ==========================================================
  // INITIAL LOAD
  // ==========================================================

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);

      const active =
        await fetchBuses();

      if (!mounted) return;

      const ids =
        active.map(getBusId);

      await fetchHistories(ids);

      if (mounted) {
        setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [
    fetchBuses,
    fetchHistories,
  ]);

  // ==========================================================
  // AUTO REFRESH
  // ==========================================================

  useEffect(() => {
    const interval =
      setInterval(async () => {
        const active =
          await fetchBuses();

        const ids =
          active
            .map(getBusId)
            .filter((id) =>
              selectedBuses.includes(id)
            );

        await fetchHistories(ids);
      }, 30000);

    return () =>
      clearInterval(interval);
  }, [
    fetchBuses,
    fetchHistories,
    selectedBuses,
  ]);

  // ==========================================================
  // BUS TOGGLE
  // ==========================================================

  const toggleBus = (
    busId
  ) => {
    setSelectedBuses(
      (previous) => {
        if (
          previous.includes(busId)
        ) {
          return previous.filter(
            (id) => id !== busId
          );
        }

        return [
          ...previous,
          busId,
        ];
      }
    );
  };

  // ==========================================================
  // SELECT ALL
  // ==========================================================

  const selectAll = () => {
    setSelectedBuses(
      buses.map(getBusId)
    );
  };

  // ==========================================================
  // CLEAR ALL
  // ==========================================================

  const clearAll = () => {
    setSelectedBuses([]);
  };

  // ==========================================================
  // SELECTED BUS OBJECTS
  // ==========================================================

  const selectedBusObjects =
    useMemo(() => {
      return buses.filter(
        (bus) =>
          selectedBuses.includes(
            getBusId(bus)
          )
      );
    }, [
      buses,
      selectedBuses,
    ]);

  // ==========================================================
  // ANALYSIS
  // ==========================================================

  const analysis =
    useMemo(() => {
      const result = {};

      selectedBusObjects.forEach(
        (bus) => {
          const id =
            getBusId(bus);

          result[id] =
            analyzeHistory(
              histories[id] || []
            );
        }
      );

      return result;
    }, [
      selectedBusObjects,
      histories,
    ]);

  // ==========================================================
  // MAP HISTORIES
  // ==========================================================

  const mapHistories =
    useMemo(() => {
      return selectedBusObjects.map(
        (bus) =>
          histories[
            getBusId(bus)
          ] || []
      );
    }, [
      selectedBusObjects,
      histories,
    ]);

  // ==========================================================
  // STOP ANALYSIS
  // ==========================================================

  const stopAnalysis =
    useMemo(() => {
      const result = {};

      selectedBusObjects.forEach(
        (bus) => {
          const id =
            getBusId(bus);

          result[id] =
            analyzeStops(
              histories[id] || [],
              bus
            );
        }
      );

      return result;
    }, [
      selectedBusObjects,
      histories,
    ]);

  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

          <p className="text-sm font-bold text-slate-400">
            Bus history loading...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div className="min-h-screen w-full space-y-6 bg-slate-950 p-4 text-slate-100 lg:p-6">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 text-2xl">
              🗺️
            </div>

            <div>
              <h1 className="text-2xl font-black text-white">
                Bus Trip History
              </h1>

              <p className="text-xs text-slate-500">
                Historical route, stop analysis & bus trajectory
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">

          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2">
            <p className="text-[9px] uppercase tracking-wider text-slate-500">
              Last refresh
            </p>

            <p className="text-xs font-bold text-cyan-400">
              {formatTime(
                lastRefresh
              )}
            </p>
          </div>

          <button
            onClick={async () => {
              const active =
                await fetchBuses();

              await fetchHistories(
                active
                  .map(getBusId)
                  .filter((id) =>
                    selectedBuses.includes(
                      id
                    )
                  )
              );
            }}
            className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-xs font-black text-cyan-300 transition hover:bg-cyan-500/20"
          >
            🔄 Refresh
          </button>

        </div>
      </div>

      {/* =====================================================
          ERROR
      ===================================================== */}

      {error && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
          ⚠️ {error}
        </div>
      )}

      {/* =====================================================
          BUS TOGGLE PANEL
      ===================================================== */}

      <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-5 shadow-xl">

        <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center">

          <div>
            <h2 className="text-sm font-black text-white">
              🚌 Active Buses
            </h2>

            <p className="mt-1 text-[11px] text-slate-500">
              একাধিক bus থাকলে toggle করে trajectory দেখতে পারবে
            </p>
          </div>

          <div className="flex gap-2">

            <button
              onClick={selectAll}
              className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-black text-emerald-300"
            >
              SELECT ALL
            </button>

            <button
              onClick={clearAll}
              className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-[10px] font-black text-rose-300"
            >
              CLEAR
            </button>

          </div>
        </div>

        {buses.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-center">
            <p className="text-sm font-bold text-slate-500">
              বর্তমানে কোনো active bus পাওয়া যায়নি।
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

            {buses.map(
              (bus, index) => {
                const busId =
                  getBusId(bus);

                const selected =
                  selectedBuses.includes(
                    busId
                  );

                const color =
                  BUS_COLORS[
                    index %
                      BUS_COLORS.length
                  ];

                return (
                  <button
                    key={busId}
                    onClick={() =>
                      toggleBus(
                        busId
                      )
                    }
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-cyan-500/40 bg-cyan-500/10"
                        : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <span
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor:
                            color,
                        }}
                      />

                      <div>
                        <p className="text-sm font-black text-white">
                          {busId}
                        </p>

                        <p className="text-[10px] text-slate-500">
                          {bus.name ||
                            `HSTU ${busId}`}
                        </p>
                      </div>

                    </div>

                    <div
                      className={`h-5 w-5 rounded-md border ${
                        selected
                          ? "border-cyan-400 bg-cyan-400"
                          : "border-slate-700 bg-slate-900"
                      }`}
                    >
                      {selected && (
                        <span className="flex h-full items-center justify-center text-[11px] font-black text-slate-950">
                          ✓
                        </span>
                      )}
                    </div>

                  </button>
                );
              }
            )}

          </div>
        )}

      </section>

      {/* =====================================================
          ANALYTICS CARDS
      ===================================================== */}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
          <p className="text-[10px] uppercase tracking-wider text-slate-500">
            Active Buses
          </p>

          <p className="mt-2 text-2xl font-black text-cyan-400">
            {buses.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
          <p className="text-[10px] uppercase tracking-wider text-slate-500">
            Selected
          </p>

          <p className="mt-2 text-2xl font-black text-violet-400">
            {selectedBuses.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
          <p className="text-[10px] uppercase tracking-wider text-slate-500">
            History Points
          </p>

          <p className="mt-2 text-2xl font-black text-emerald-400">
            {Object.values(
              histories
            ).reduce(
              (sum, arr) =>
                sum + arr.length,
              0
            )}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
          <p className="text-[10px] uppercase tracking-wider text-slate-500">
            Route
          </p>

          <p className="mt-2 text-2xl font-black text-amber-400">
            10
            <span className="ml-1 text-xs">
              Stops
            </span>
          </p>
        </div>

      </div>

      {/* =====================================================
          MAP
      ===================================================== */}

      <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 shadow-2xl">

        <div className="flex flex-col justify-between gap-3 border-b border-slate-800 p-5 md:flex-row md:items-center">

          <div>
            <h2 className="text-sm font-black text-white">
              📍 Historical Bus Trajectory
            </h2>

            <p className="mt-1 text-[10px] text-slate-500">
              নির্বাচিত bus-এর complete recorded GPS trajectory
            </p>
          </div>

          {historyLoading && (
            <div className="flex items-center gap-2 text-[10px] font-bold text-cyan-400">
              <span className="h-2 w-2 animate-ping rounded-full bg-cyan-400" />
              Updating history...
            </div>
          )}

        </div>

        <div className="h-[620px] w-full">

          <MapContainer
            center={[
              25.655,
              88.645,
            ]}
            zoom={12}
            scrollWheelZoom={true}
            className="h-full w-full"
          >

            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <FitHistoryBounds
              histories={
                mapHistories
              }
            />

            {/* BASE ROUTE */}

            <Polyline
              positions={BASE_STOPS.map(
                (stop) =>
                  stop.position
              )}
              pathOptions={{
                color:
                  "#475569",
                weight: 4,
                opacity: 0.5,
                dashArray: "8 8",
              }}
            />

            {/* STOPS */}

            {BASE_STOPS.map(
              (stop) => (
                <CircleMarker
                  key={stop.id}
                  center={
                    stop.position
                  }
                  radius={6}
                  pathOptions={{
                    color:
                      "#10b981",
                    fillColor:
                      "#10b981",
                    fillOpacity: 1,
                    weight: 2,
                  }}
                >
                  <Tooltip
                    direction="top"
                  >
                    <strong>
                      {stop.id}.{" "}
                      {stop.name}
                    </strong>
                  </Tooltip>
                </CircleMarker>
              )
            )}

            {/* BUS HISTORIES */}

            {selectedBusObjects.map(
              (bus, index) => {
                const busId =
                  getBusId(bus);

                const history =
                  histories[
                    busId
                  ] || [];

                const color =
                  BUS_COLORS[
                    index %
                      BUS_COLORS.length
                  ];

                const sorted =
                  [...history].sort(
                    (a, b) =>
                      new Date(
                        a.timestamp
                      ) -
                      new Date(
                        b.timestamp
                      )
                  );

                const trajectory =
                  sorted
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

                const latest =
                  sorted[
                    sorted.length - 1
                  ];

                return (
                  <React.Fragment
                    key={busId}
                  >

                    {trajectory.length >
                      1 && (
                      <Polyline
                        positions={
                          trajectory
                        }
                        pathOptions={{
                          color,
                          weight: 7,
                          opacity: 0.9,
                        }}
                      />
                    )}

                    {latest && (
                      <Marker
                        position={[
                          Number(
                            latest.lat
                          ),
                          Number(
                            latest.lng
                          ),
                        ]}
                        icon={createBusIcon(
                          busId,
                          color
                        )}
                      >
                        <Popup>
                          <div className="text-xs">
                            <strong>
                              {busId}
                            </strong>

                            <br />

                            Speed:{" "}
                            {Number(
                              latest.speed ||
                                0
                            ).toFixed(
                              1
                            )}{" "}
                            km/h

                            <br />

                            Stop:{" "}
                            {latest.currentStopName ||
                              "রুটে"}

                            <br />

                            Time:{" "}
                            {formatDateTime(
                              latest.timestamp
                            )}
                          </div>
                        </Popup>
                      </Marker>
                    )}

                  </React.Fragment>
                );
              }
            )}

          </MapContainer>

        </div>

      </section>

      {/* =====================================================
          BUS ANALYSIS
      ===================================================== */}

      <section className="grid gap-5 lg:grid-cols-2">

        {selectedBusObjects.map(
          (bus, index) => {
            const busId =
              getBusId(bus);

            const data =
              analysis[busId] || {};

            const color =
              BUS_COLORS[
                index %
                  BUS_COLORS.length
              ];

            return (
              <div
                key={busId}
                className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-xl"
              >

                <div className="mb-5 flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor:
                          color,
                      }}
                    />

                    <div>
                      <h3 className="font-black text-white">
                        {busId}
                      </h3>

                      <p className="text-[10px] text-slate-500">
                        Historical analysis
                      </p>
                    </div>

                  </div>

                  <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[10px] font-black text-cyan-300">
                    {bus.direction ===
                    "down"
                      ? "DOWN"
                      : "UP"}
                  </span>

                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-[9px] uppercase text-slate-500">
                      Distance
                    </p>

                    <p className="mt-1 text-xl font-black text-cyan-400">
                      {Number(
                        data.distance ||
                          0
                      ).toFixed(2)}

                      <span className="ml-1 text-xs text-slate-500">
                        km
                      </span>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-[9px] uppercase text-slate-500">
                      Avg Speed
                    </p>

                    <p className="mt-1 text-xl font-black text-emerald-400">
                      {Number(
                        data.avgSpeed ||
                          0
                      ).toFixed(1)}

                      <span className="ml-1 text-xs text-slate-500">
                        km/h
                      </span>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-[9px] uppercase text-slate-500">
                      Max Speed
                    </p>

                    <p className="mt-1 text-xl font-black text-amber-400">
                      {Number(
                        data.maxSpeed ||
                          0
                      ).toFixed(1)}

                      <span className="ml-1 text-xs text-slate-500">
                        km/h
                      </span>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    <p className="text-[9px] uppercase text-slate-500">
                      GPS Points
                    </p>

                    <p className="mt-1 text-xl font-black text-violet-400">
                      {data.points ||
                        0}
                    </p>
                  </div>

                </div>

                <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">

                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">
                      Started
                    </span>

                    <span className="font-bold text-slate-300">
                      {formatDateTime(
                        data.firstTime
                      )}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between text-xs">
                    <span className="text-slate-500">
                      Last record
                    </span>

                    <span className="font-bold text-slate-300">
                      {formatDateTime(
                        data.lastTime
                      )}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between text-xs">
                    <span className="text-slate-500">
                      Recorded duration
                    </span>

                    <span className="font-bold text-cyan-400">
                      {formatDuration(
                        data.duration
                      )}
                    </span>
                  </div>

                </div>

              </div>
            );
          }
        )}

      </section>

      {/* =====================================================
          STOP GRAPH / TIMELINE
      ===================================================== */}

      <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-xl">

        <div className="mb-6">

          <h2 className="text-sm font-black text-white">
            🚏 Stop-by-Stop History
          </h2>

          <p className="mt-1 text-[10px] text-slate-500">
            প্রতিটি bus কোন stop-এ আছে এবং সর্বশেষ কখন stop-টি ছেড়েছে
          </p>

        </div>

        {selectedBusObjects.length ===
        0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-8 text-center">
            <p className="text-sm font-bold text-slate-500">
              উপরের Bus toggle থেকে অন্তত একটি bus select করো।
            </p>
          </div>
        ) : (
          <div className="space-y-8">

            {selectedBusObjects.map(
              (bus, busIndex) => {
                const busId =
                  getBusId(bus);

                const stops =
                  stopAnalysis[
                    busId
                  ] || [];

                const color =
                  BUS_COLORS[
                    busIndex %
                      BUS_COLORS.length
                  ];

                return (
                  <div
                    key={busId}
                    className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5"
                  >

                    {/* BUS HEADER */}

                    <div className="mb-6 flex items-center justify-between">

                      <div className="flex items-center gap-3">

                        <span
                          className="h-3 w-3 rounded-full"
                          style={{
                            backgroundColor:
                              color,
                          }}
                        />

                        <div>
                          <h3 className="font-black text-white">
                            {busId}
                          </h3>

                          <p className="text-[10px] text-slate-500">
                            {bus.direction ===
                            "down"
                              ? "গোর-এ-শহীদ → ক্যাম্পাস"
                              : "ক্যাম্পাস → গোর-এ-শহীদ"}
                          </p>
                        </div>

                      </div>

                    </div>

                    {/* TIMELINE */}

                    <div className="relative overflow-x-auto pb-4">

                      <div className="absolute left-5 right-5 top-[38px] h-1 bg-slate-800" />

                      <div className="relative grid min-w-[1000px] grid-cols-10 gap-3">

                        {stops.map(
                          (
                            stop,
                            index
                          ) => {

                            const isCurrent =
                              stop.status ===
                              "current";

                            const isVisited =
                              stop.status ===
                              "visited";

                            return (
                              <div
                                key={
                                  stop.id
                                }
                                className="relative"
                              >

                                {/* STOP DOT */}

                                <div className="relative z-10 flex justify-center">

                                  <div
                                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-[10px] font-black ${
                                      isCurrent
                                        ? "border-cyan-400 bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.6)]"
                                        : isVisited
                                          ? "border-emerald-400 bg-emerald-500 text-slate-950"
                                          : "border-slate-700 bg-slate-900 text-slate-500"
                                    }`}
                                  >
                                    {isVisited ||
                                    isCurrent
                                      ? "✓"
                                      : stop.id}
                                  </div>

                                </div>

                                {/* STOP INFO */}

                                <div className="mt-4 text-center">

                                  <p
                                    className={`text-[10px] font-black ${
                                      isCurrent
                                        ? "text-cyan-300"
                                        : isVisited
                                          ? "text-emerald-300"
                                          : "text-slate-500"
                                    }`}
                                  >
                                    {stop.name}
                                  </p>

                                  <p className="mt-2 text-[9px] text-slate-600">
                                    ETA:{" "}
                                    {
                                      stop.baseEta
                                    }{" "}
                                    min
                                  </p>

                                  {isCurrent && (
                                    <div className="mt-2 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-2 py-1.5">
                                      <p className="text-[9px] font-black text-cyan-300">
                                        🚌 BUS HERE
                                      </p>

                                      <p className="mt-0.5 text-[9px] text-cyan-400">
                                        এখন এই stop-এ
                                      </p>
                                    </div>
                                  )}

                                  {isVisited &&
                                    !isCurrent && (
                                      <div className="mt-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2 py-1.5">

                                        <p className="text-[9px] font-bold text-emerald-300">
                                          ✓ LEFT
                                        </p>

                                        <p className="mt-0.5 text-[9px] text-emerald-400">
                                          {stop.leftAgo ===
                                          0
                                            ? "এইমাত্র"
                                            : `${stop.leftAgo} min ago`}
                                        </p>

                                        <p className="mt-0.5 text-[8px] text-slate-500">
                                          {formatTime(
                                            stop.lastVisit
                                          )}
                                        </p>

                                      </div>
                                    )}

                                  {!isVisited &&
                                    !isCurrent && (
                                      <div className="mt-2 rounded-lg border border-slate-800 bg-slate-900 px-2 py-1.5">

                                        <p className="text-[9px] text-slate-600">
                                          এখনও আসেনি
                                        </p>

                                      </div>
                                    )}

                                </div>

                              </div>
                            );
                          }
                        )}

                      </div>

                    </div>

                  </div>
                );
              }
            )}

          </div>
        )}

      </section>

    </div>
  );
};

export default TripHistory;