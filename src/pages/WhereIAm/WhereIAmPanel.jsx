import React from "react";
import appIconImg from "../../../src/assets/app_icon.png";

const WhereIAmPanel = ({ busData, isLive, locationName, isLoadingLocation }) => {
  return (
    <aside className="w-full md:w-96 bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl z-30 flex flex-col justify-between shrink-0 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] overflow-hidden">
      <div>
        <div className="p-5 border-b border-white/10 bg-slate-800/30">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-rose-500">near_me</span>
            বাস ট্র্যাকিং প্যানেল
          </h2>
          <p className="text-xs text-slate-400 mt-1">জিপিএস ডিভাইস থেকে আসা রিয়েল-টাইম ডাটা</p>
        </div>

        <div className="p-4 space-y-4">
          <div className={`p-4 rounded-xl border backdrop-blur-md shadow-lg transition-all ${
            isLive ? "bg-slate-800/50 border-rose-500/40 text-slate-100" : "bg-slate-900/60 border-slate-700/50 text-slate-400"
          }`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-rose-400 text-xs font-bold uppercase tracking-wider">{busData?.busId || "HSTU BUS"}</p>
                <h3 className="text-base font-bold text-white mt-0.5">{isLive ? "চলন্ত বাস (Active)" : "বাস সার্ভিস বন্ধ"}</h3>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wide border ${
                isLive ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-rose-500/20 text-rose-300 border-rose-500/40"
              }`}>{isLive ? "ONLINE" : "OFFLINE"}</span>
            </div>

            <div className="my-3 p-2.5 bg-slate-950/50 border border-white/5 rounded-lg">
              <p className="text-[10px] uppercase font-semibold text-slate-400 mb-0.5">বর্তমান অবস্থান</p>
              <p className="text-xs font-medium text-slate-200 truncate">
                {isLoadingLocation ? (<span className="animate-pulse text-amber-400">খুঁজছে...</span>) : (locationName)}
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="text-slate-400">Latitude</span>
                <span className="font-mono font-semibold text-slate-200">
                  {busData && typeof busData.lat === 'number' ? busData.lat.toFixed(6) : "0.000000"}
                </span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="text-slate-400">Longitude</span>
                <span className="font-mono font-semibold text-slate-200">
                  {busData && typeof busData.lng === 'number' ? busData.lng.toFixed(6) : "0.000000"}
                </span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="text-slate-400">গতিবেগ (Speed)</span>
                <span className="font-mono font-bold text-amber-400">{isLive ? `${busData?.speed || 0} km/h` : "0 km/h"}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-400">সর্বশেষ আপডেট</span>
                <span className="font-medium text-slate-300">
                  {busData?.timestamp ? new Date(busData.timestamp).toLocaleTimeString() : "---"}
                </span>
              </div>
            </div>
          </div>

          {!isLive && (
            <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl text-rose-300 text-xs leading-relaxed backdrop-blur-md">⚠️ <strong>জিপিএস সিগন্যাল পাওয়া যাচ্ছে না!</strong></div>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-white/10 bg-slate-900/60 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center overflow-hidden">
            <img src={appIconImg} alt="App Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">HSTU Transit System</p>
            <p className="text-[10px] text-slate-400">Live Dark Tracker</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default WhereIAmPanel;