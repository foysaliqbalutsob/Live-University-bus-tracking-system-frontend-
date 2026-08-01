import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import TripHistory from "../Shared/tripHistory/TripHistory";

// Leaflet (map)
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  Polyline,
  Tooltip,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Chart.js
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  ChartTooltip,
  Legend,
  Filler
);

// Map Icons
const busIcon = L.divIcon({
  html: `<div class="bg-gradient-to-tr from-cyan-500 to-blue-600 text-white p-2.5 rounded-full shadow-[0_0_25px_rgba(6,182,212,0.7)] border-2 border-cyan-300 text-xl flex items-center justify-center animate-pulse">🚌</div>`,
  className: "custom-bus-icon",
  iconSize: [46, 46],
  iconAnchor: [23, 46],
});

const stopIcon = L.divIcon({
  html: `<div class="w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white shadow-[0_0_12px_rgba(16,185,129,0.6)]"></div>`,
  className: "custom-stop-icon",
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

// Component: Map Component
const TrackingBusMap = ({ stops, busData, isGoingToBoroMath, isGpsOnline }) => (
  <section className="lg:col-span-7 h-[70vh] w-full relative">
    <div className="rounded-[32px] overflow-hidden border border-slate-800/80 bg-slate-950 h-full w-full shadow-2xl relative">
      
      {/* GPS Offline Overlay Notification */}
      {!isGpsOnline && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[2000] bg-rose-900/90 text-rose-200 border border-rose-500 px-4 py-2 rounded-full text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
          ⚠️ GPS ডিভাইস অফলাইন বা সিগন্যাল হারিয়েছে!
        </div>
      )}

      <MapContainer center={[25.655, 88.645]} zoom={13} scrollWheelZoom={false} className="h-full w-full z-10">
        <TileLayer attribution="&copy; CartoDB" url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

        <Polyline
          positions={stops.map((s) => s.position)}
          pathOptions={{
            color: isGoingToBoroMath ? "#22d3ee" : "#f43f5e",
            weight: 5,
            opacity: 0.8,
          }}
        />

        {stops.map((stop) => (
          <Marker key={stop.id} position={stop.position} icon={stopIcon}>
            <Tooltip permanent={true} direction="top" offset={[0, -10]} className="bg-slate-950/90 text-slate-100 font-bold border border-slate-800 rounded-lg shadow-md px-2 py-0.5 text-[10px]">
              {stop.name}
            </Tooltip>
          </Marker>
        ))}

        <Marker position={[busData.lat, busData.lng]} icon={busIcon}>
          <Popup>
            <div className="p-1 text-center font-bold text-slate-900 text-xs">
              🚌 রানিং বাস ট্র্যাকার আইডি: {busData.busId} <br />
              <span className="text-[11px] text-cyan-600">অবস্থা: {isGpsOnline ? "সক্রিয় (GPS ONLINE)" : "অফলাইন (GPS SEARCHING)"}</span>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  </section>
);

// Component: Detail Panel Component
const TrackingBusDetailPanel = ({
  countdown,
  busData,
  cumulativeDelaySum,
  activeAlarms,
  stops,
  currentBusIndex,
  aiPredictions,
  isGpsOnline,
}) => (
  <section className="lg:col-span-5 space-y-4 flex flex-col max-h-[70vh] overflow-y-auto pr-1 custom-scrollbar">
    
    {/* Realtime Status Badges */}
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-4 grid grid-cols-4 gap-2 text-center shadow-lg">
      <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-900">
        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">GPS স্ট্যাটাস</span>
        <p className={`text-xs font-mono font-black mt-1 ${isGpsOnline ? "text-emerald-400" : "text-rose-500"}`}>
          {isGpsOnline ? "🟢 ONLINE" : "🔴 OFFLINE"}
        </p>
      </div>
      <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-900">
        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">পরবর্তী ETA</span>
        <p className="text-xs font-mono font-black text-cyan-400 mt-1 animate-pulse">{countdown}</p>
      </div>
      <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-900">
        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">গতিবেগ</span>
        <p className="text-xs font-mono font-black text-emerald-400 mt-1">{busData.speed} <span className="text-[8px] text-slate-500">KM/H</span></p>
      </div>
      <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-900">
        <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">AI বিলম্ব</span>
        <p className="text-xs font-mono font-black text-rose-400 mt-1">+{cumulativeDelaySum} <span className="text-[8px] text-slate-500">মি</span></p>
      </div>
    </div>

    {/* Traffic Congestion Alert Panel */}
    <div className="bg-slate-900/40 border border-rose-500/20 rounded-3xl p-5 shadow-xl space-y-3">
      <h4 className="text-xs font-black text-rose-400 flex items-center gap-2 uppercase tracking-widest">
        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span> জ্যাম ও বিলম্বের সম্ভাব্য কারণসমূহের অ্যালার্ট
      </h4>
      <div className="space-y-2 max-h-36 overflow-y-auto">
        {activeAlarms.length === 0 ? (
          <p className="text-xs text-slate-500 italic">আজকের রুটে কোনো ট্রাফিক কনজেশন ট্র্যাক করা যায়নি। রুট ক্লিয়ার।</p>
        ) : (
          activeAlarms.map((alarm, i) => (
            <div key={i} className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-3 text-xs flex flex-col gap-1">
              <div className="flex justify-between font-black text-slate-200">
                <span>📍 {alarm.stopName}</span>
                <span className="text-rose-400">প্রায় {alarm.addedDelay} মিনিট লেট</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed"><strong>AI কারণ:</strong> {alarm.reason} ({alarm.status})। স্টুডেন্ট লোড: <span className="text-amber-400 font-bold">{alarm.studentLoad}</span>।</p>
            </div>
          ))
        )}
      </div>
    </div>

    {/* Route Tracking Progress Pipeline */}
    <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5 shadow-xl overflow-y-auto">
      <h4 className="font-black text-xs text-slate-400 uppercase tracking-wider mb-4">📍 শাটল রুট প্রগ্রেস ও স্টপেজ ট্র্যাকিং</h4>
      <div className="relative border-l border-slate-800 ml-3 space-y-3">
        {stops.map((stop, index) => {
          const isPassed = index <= currentBusIndex;
          const isCurrent = index === currentBusIndex;
          const aiMatch = aiPredictions.find((p) => p.stopId === stop.id);

          return (
            <div key={stop.id} className="relative pl-6">
              <span className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border border-slate-950 transition-all ${isCurrent ? "bg-cyan-400 ring-4 ring-cyan-500/20 scale-125" : isPassed ? "bg-emerald-500" : "bg-slate-800"}`} />
              <div className={`p-2.5 rounded-xl border transition-all text-xs ${isCurrent ? "bg-cyan-500/5 border-cyan-500/20" : "bg-transparent border-transparent"}`}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className={`font-black ${isCurrent ? "text-cyan-400" : "text-slate-200"}`}>{stop.name}</p>
                    {aiMatch && aiMatch.addedDelay > 0 && (
                      <p className="text-[10px] text-amber-400 mt-0.5">💡 জ্যাম: {aiMatch.jamIntensity}% ({aiMatch.status})</p>
                    )}
                  </div>
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-slate-950 text-slate-400 rounded-md border border-slate-800">বেজ: {stop.baseEta}মি {aiMatch && aiMatch.addedDelay > 0 ? `(+${aiMatch.addedDelay}মি)` : ""}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

// Component: Charts Component
const TrackingBusCharts = ({ barChartData, lineChartData, pieChartData }) => (
  <footer className="w-full p-4 lg:p-6 border-t border-slate-900 bg-slate-900/20 grid md:grid-cols-12 gap-6 items-center">
    <div className="md:col-span-5 bg-slate-900/40 border border-slate-800 rounded-3xl p-5 shadow-xl h-64">
      <h4 className="text-xs font-black text-slate-400 mb-4 uppercase tracking-wider">🛑 স্টপেজ ভিত্তিক জ্যাম সূচক (Bar Chart)</h4>
      <div className="w-full h-48 relative">
        <Bar data={barChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
      </div>
    </div>

    <div className="md:col-span-4 bg-slate-900/40 border border-slate-800 rounded-3xl p-5 shadow-xl h-64">
      <h4 className="text-xs font-black text-slate-400 mb-4 uppercase tracking-wider">📈 সেগমেন্ট বিলম্ব প্রোফাইল (Line Wave)</h4>
      <div className="w-full h-48 relative">
        <Line data={lineChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
      </div>
    </div>

    <div className="md:col-span-3 bg-slate-900/40 border border-slate-800 rounded-3xl p-5 shadow-xl h-64 flex flex-col">
      <h4 className="text-xs font-black text-slate-400 mb-2 uppercase tracking-wider">🍕 স্টুডেন্ট লোড ডিস্ট্রিবিউশন</h4>
      <div className="flex-1 w-full relative flex items-center justify-center p-2">
        <Pie data={pieChartData} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  </footer>
);

const baseStops = [
  { id: 1, name: "হাবিপ্রবি মেইন ক্যাম্পাস", position: [25.6984, 88.6543], baseEta: 0 },
  { id: 2, name: "গোপালগঞ্জ মোড়", position: [25.6797, 88.6438], baseEta: 5 },
  { id: 3, name: "চেহেলগাজী মাজার", position: [25.6667, 88.6396], baseEta: 10 },
  { id: 4, name: "সরকারি কলেজ মোড়", position: [25.6469, 88.6357], baseEta: 15 },
  { id: 5, name: "দিনাজপুর বাস টার্মিনাল", position: [25.6383, 88.6362], baseEta: 18 },
  { id: 6, name: "মহারাজা মোড়", position: [25.6335, 88.6398], baseEta: 21 },
  { id: 7, name: "শাহী মসজিদ মোড়", position: [25.6292, 88.6423], baseEta: 24 },
  { id: 8, name: "শহীদ মিনার মোড়", position: [25.6264, 88.6448], baseEta: 26 },
  { id: 9, name: "দিনাজপুর সদর হাসপাতাল মোড়", position: [25.6235, 88.6468], baseEta: 28 },
  { id: 10, name: "গোর-এ-শহীদ বড় ময়দান", position: [25.6194, 88.6495], baseEta: 30 },
];

const BACKEND_URL = "http://localhost:3000";
const getDistance = (pos1, pos2) =>
  Math.sqrt(Math.pow(pos1[0] - pos2[0], 2) + Math.pow(pos1[1] - pos2[1], 2));

// Main Page Component
const TrackingBus = () => {
  const [busData, setBusData] = useState({
    busId: "bus-01",
    lat: 25.6984,
    lng: 88.6543,
    speed: 0,
    tripTime: "Normal",
    direction: "up",
  });

  const [isGpsOnline, setIsGpsOnline] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(Date.now());
  const [isGoingToBoroMath, setIsGoingToBoroMath] = useState(true);
  const [countdown, setCountdown] = useState("00:00");

  const daysArray = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const [selectedDay, setSelectedDay] = useState(daysArray[new Date().getDay()]);
  const [aiPredictions, setAiPredictions] = useState([]);
  const [cumulativeDelaySum, setCumulativeDelaySum] = useState(0);

  const stops = isGoingToBoroMath ? [...baseStops] : [...baseStops].reverse();

  // Socket & Live GPS Lock Logic
  useEffect(() => {
    const socket = io(BACKEND_URL);

    socket.on("bus-location", (payload) => {
      setBusData(payload);
      setIsGoingToBoroMath(payload.direction === "up");
      setIsGpsOnline(true);
      setLastUpdated(Date.now());
    });

    // Timeout Check: ২০ সেকেন্ডের বেশি ডাটা না পেলে অফলাইন ফ্ল্যাগ করবে
    const timeoutChecker = setInterval(() => {
      if (Date.now() - lastUpdated > 20000) {
        setIsGpsOnline(false);
      }
    }, 5000);

    return () => {
      socket.disconnect();
      clearInterval(timeoutChecker);
    };
  }, [lastUpdated]);

  // Traffic Prediction API Fetching
  useEffect(() => {
    const fetchPredictiveAI = () => {
      fetch(`${BACKEND_URL}/api/analytics/traffic-prediction?day=${selectedDay}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data.stopPredictions) {
            setAiPredictions(data.stopPredictions);
            const delayTotal = data.stopPredictions.reduce((acc, curr) => acc + curr.addedDelay, 0);
            setCumulativeDelaySum(delayTotal);
          }
        })
        .catch((err) => console.error("Traffic AI Analytics Error:", err));
    };

    fetchPredictiveAI();
    const interval = setInterval(fetchPredictiveAI, 15000);
    return () => clearInterval(interval);
  }, [selectedDay]);

  let currentBusIndex = 0;
  let minDistance = Infinity;
  stops.forEach((stop, idx) => {
    const dist = getDistance([busData.lat, busData.lng], stop.position);
    if (dist < minDistance) {
      minDistance = dist;
      currentBusIndex = idx;
    }
  });

  const nextStop = currentBusIndex < stops.length - 1 ? stops[currentBusIndex + 1] : null;

  useEffect(() => {
    if (!nextStop) {
      setCountdown("পৌঁছেছে");
      return;
    }
    const currentStop = stops[currentBusIndex];
    const aiMatch = aiPredictions.find((p) => p.stopId === nextStop.id);
    const skewMinutes = aiMatch ? aiMatch.addedDelay : 0;

    const baseDelta = Math.max(1, Math.abs(nextStop.baseEta - currentStop.baseEta));
    let secondsClock = (baseDelta + skewMinutes) * 60;

    const pipelineTicker = setInterval(() => {
      if (secondsClock <= 0) {
        setCountdown("00:00");
        clearInterval(pipelineTicker);
      } else {
        secondsClock--;
        const m = Math.floor(secondsClock / 60);
        const s = secondsClock % 60;
        setCountdown(`${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`);
      }
    }, 1000);

    return () => clearInterval(pipelineTicker);
  }, [currentBusIndex, aiPredictions, isGoingToBoroMath]);

  const activeAlarms = aiPredictions.filter((p) => p.addedDelay > 0);
  const stopLabels = stops.map((s) => s.name.split(" ")[0]);

  const barChartData = {
    labels: stopLabels,
    datasets: [
      {
        label: "জ্যামের তীব্রতা সূচক (%)",
        data: stops.map((s) => {
          const p = aiPredictions.find((x) => x.stopId === s.id);
          return p ? p.jamIntensity : 10;
        }),
        backgroundColor: "rgba(244, 63, 94, 0.6)",
        borderColor: "rgba(244, 63, 94, 1)",
        borderWidth: 1.5,
        borderRadius: 6,
      },
    ],
  };

  const lineChartData = {
    labels: stopLabels,
    datasets: [
      {
        fill: true,
        label: "AI সংযোজিত অতিরিক্ত বিলম্ব (মিনিট)",
        data: stops.map((s) => {
          const p = aiPredictions.find((x) => x.stopId === s.id);
          return p ? p.addedDelay : 0;
        }),
        borderColor: "#06b6d4",
        backgroundColor: "rgba(6, 182, 212, 0.1)",
        tension: 0.4,
      },
    ],
  };

  const pieChartData = {
    labels: ["অত্যধিক ভিড় (Peak)", "মাঝারি চাপ", "স্বাভাবিক প্রবাহ"],
    datasets: [
      {
        data: [
          aiPredictions.filter((x) => x.studentLoad === "অত্যধিক ভিড় (Peak Load)").length || 2,
          aiPredictions.filter((x) => x.studentLoad === "মাঝারি (Moderate)").length || 3,
          aiPredictions.filter((x) => x.studentLoad === "স্বাভাবিক (Normal)").length || 5,
        ],
        backgroundColor: ["rgba(239, 68, 68, 0.7)", "rgba(245, 158, 11, 0.7)", "rgba(16, 185, 129, 0.7)"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-[5000] bg-slate-900/90 backdrop-blur-xl border-b border-slate-800/80 px-6 py-4 flex flex-wrap justify-between items-center gap-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 text-white p-2.5 rounded-xl text-xl shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            ⚡
          </div>
          <div>
            <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
              HSTU AI Transit-Vision Dashboard
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${isGpsOnline ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-rose-500/10 text-rose-400 border-rose-500/30"}`}>
                {isGpsOnline ? "● GPS LIVE" : "○ GPS OFFLINE"}
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 font-semibold tracking-wider">
              রিয়েল-টাইম রুট ট্র্যাকিং ও ট্রাফিক এনালিটিক্স সিস্টেম
            </p>
          </div>
        </div>

        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 items-center">
          <div className="relative flex bg-slate-950 rounded-lg p-0.5 w-56 h-8 overflow-hidden mr-4">
            <button
              onClick={() => setIsGoingToBoroMath(true)}
              className={`flex-1 text-[11px] font-black z-10 transition-all rounded-md ${isGoingToBoroMath ? "bg-cyan-600 text-white" : "text-slate-400"}`}
            >
              Up Trip (শহরের দিকে)
            </button>
            <button
              onClick={() => setIsGoingToBoroMath(false)}
              className={`flex-1 text-[11px] font-black z-10 transition-all rounded-md ${!isGoingToBoroMath ? "bg-rose-600 text-white" : "text-slate-400"}`}
            >
              Down Trip (ক্যাম্পাস)
            </button>
          </div>

          <div className="flex h-8 gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
            {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"].map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`px-2 py-0.5 text-[10px] font-black rounded-md transition-all ${selectedDay === d ? "bg-slate-700 text-cyan-400" : "text-slate-500 hover:text-slate-300"}`}
              >
                {d.substring(0, 3)}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="p-4 lg:p-6 grid lg:grid-cols-12 gap-6 items-start">
        <TrackingBusDetailPanel
          countdown={countdown}
          busData={busData}
          cumulativeDelaySum={cumulativeDelaySum}
          activeAlarms={activeAlarms}
          stops={stops}
          currentBusIndex={currentBusIndex}
          aiPredictions={aiPredictions}
          isGpsOnline={isGpsOnline}
        />
        <TrackingBusMap
          stops={stops}
          busData={busData}
          isGoingToBoroMath={isGoingToBoroMath}
          isGpsOnline={isGpsOnline}
        />
      </main>

      <TrackingBusCharts
        barChartData={barChartData}
        lineChartData={lineChartData}
        pieChartData={pieChartData}
      />

      <div>
        <TripHistory></TripHistory>

        
      </div>
    </div>
    
  );
};

export default TrackingBus;