import React from "react";

// Sample hardware image imports (Replace these paths with your actual asset locations)
// import circuitImg from "../assets/circuit-diagram.png";
// import esp32Img from "../assets/esp32.png";
// import gpsImg from "../assets/gps-module.png";

const About = () => {
  // Sample hardware tools data
  const hardwareTools = [
    {
      name: "ESP32 / NodeMCU",
      category: "Microcontroller",
      description: "Handles data processing and Wi-Fi/cellular protocol communication.",
      status: "Active Unit",
    },
    {
      name: "NEO-6M GPS Module",
      category: "Sensors",
      description: "Captures precise latitude, longitude, altitude, and speed telemetry.",
      status: "High Precision",
    },
    {
      name: "SIM800L GSM/GPRS",
      category: "Network",
      description: "Transmits real-time coordinate data to the Socket server over cellular network.",
      status: "2G/3G Connected",
    },
    {
      name: "LM2596 Buck Converter",
      category: "Power Management",
      description: "Steps down bus power supply voltage to stable 5V/3.3V for microcontrollers.",
      status: "Regulated",
    },
    {
      name: "OLED / Status LEDs",
      category: "Display Indicators",
      description: "Visual indicators for GPS fix status and server connectivity.",
      status: "Diagnostic",
    },
    {
      name: "Custom PCB / Breadboard",
      category: "Circuitry",
      description: "Houses all power lines, TX/RX serial logic, and protection diodes.",
      status: "Enclosed",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden p-4 md:p-8">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* 1. Page Header / Hero Overview */}
        <header className="text-center space-y-4 pt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold tracking-wider uppercase">
            <span>📡</span> HSTU Transit System Overview
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Real-time GPS Tracking & <br />
            <span className="bg-gradient-to-r from-rose-500 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              IoT Hardware Integration
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-sm md:text-base leading-relaxed">
            Welcome to the HSTU Bus Tracking Platform. This system bridges physical vehicle hardware modules with web-based WebSockets and OpenStreetMap to deliver instant speed, location, and telemetry updates.
          </p>
        </header>

        {/* 2. System Architecture / Key Features Overview */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-4">
              <span className="material-symbols-outlined">satellite_alt</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">1. Hardware Telemetry</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              On-board GPS sensors extract current coordinates and speed, packaging telemetry into lightweight JSON packets via GSM/Wi-Fi.
            </p>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4">
              <span className="material-symbols-outlined">sync</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">2. WebSocket Pipeline</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Low-latency Socket.io server broadcasts incoming coordinates directly to all connected web clients in under 500ms.
            </p>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
              <span className="material-symbols-outlined">map</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">3. Interactive UI</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Rendered on dark Leaflet maps featuring reverse-geocoded local address names, animated marker badges, and custom bus icons.
            </p>
          </div>
        </section>

        {/* 3. Live Simulation & Video Section */}
        <section className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-rose-500">videocam</span>
                Real-time Simulation & Demo Video
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Watch how the web dashboard reacts to hardware GPS coordinate updates in real time.
              </p>
            </div>
            <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs rounded-full self-start md:self-auto font-mono">
              ● DEMO READY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Video Container 1 */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-300">
                🎥 Web Simulation Run
              </p>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-white/10 relative flex items-center justify-center group">
                {/* Embedded Video/Iframe (Replace src with your video URL or YouTube embed) */}
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                  title="System Simulation Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {/* Video Container 2 / Live Hardware Demo */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-300">
                🎥 Hardware Unit Testing
              </p>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-white/10 relative flex items-center justify-center group">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Hardware Testing Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Hardware Tools & Component List */}
        <section className="space-y-6">
          <div className="border-b border-white/10 pb-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-rose-500">developer_board</span>
              Hardware Components & Tools List
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Modules used to construct the IoT tracker installed inside the transport buses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hardwareTools.map((tool, index) => (
              <div
                key={index}
                className="bg-slate-900/50 backdrop-blur-md border border-white/10 hover:border-rose-500/40 p-4 rounded-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-mono uppercase bg-slate-800 text-rose-400 px-2 py-0.5 rounded border border-white/5">
                      {tool.category}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-semibold">
                      {tool.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">{tool.name}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Hardware Picture Gallery & Circuit Diagram */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Hardware Photos Gallery */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-rose-500">photo_library</span>
              Hardware Snapshots
            </h2>
            <p className="text-xs text-slate-400">
              Photographs of the physical prototype and casing.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-square rounded-xl bg-slate-950 border border-white/10 overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
                  alt="Microcontroller Unit"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 backdrop-blur-sm p-2 text-[10px] text-slate-300">
                  Microcontroller & GPS Setup
                </div>
              </div>

              <div className="aspect-square rounded-xl bg-slate-950 border border-white/10 overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80"
                  alt="Transmitter Enclosure"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 backdrop-blur-sm p-2 text-[10px] text-slate-300">
                  Bus Casing & Battery Unit
                </div>
              </div>
            </div>
          </div>

          {/* Circuit Diagram Section */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-rose-500">schema</span>
              Hardware Circuit Diagram
            </h2>
            <p className="text-xs text-slate-400">
              Wiring connections between ESP32/Arduino, Neo-6M GPS (TX/RX), and power lines.
            </p>

            <div className="w-full h-64 rounded-xl bg-slate-950 border border-white/10 overflow-hidden relative group flex items-center justify-center p-2">
              <img
                src="https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80"
                alt="Hardware Circuit Diagram"
                className="w-full h-full object-cover rounded-lg opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="absolute top-3 right-3 px-2 py-1 bg-slate-900/80 backdrop-blur-md rounded border border-white/10 text-[10px] text-rose-400 font-mono">
                SCHEMATIC V1.0
              </div>
            </div>
          </div>
        </section>

        {/* Footer info */}
        <footer className="text-center pt-8 border-t border-white/10 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} HSTU Transit System Overview. Built for real-time tracking.</p>
        </footer>
      </div>
    </div>
  );
};

export default About;