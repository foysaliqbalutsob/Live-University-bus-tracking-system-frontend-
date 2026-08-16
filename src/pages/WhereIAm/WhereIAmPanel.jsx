import React from "react";
import appIconImg from "../../../src/assets/app_icon.png";

const WhereIAmPanel = ({
  busData,
  buses = [],
  activeBuses = [],
  isLive,
  locationName,
  isLoadingLocation,
  tripHistory = [],
  historyLoading,
  historyError,
}) => {
  return (
    <aside className="w-full md:w-96 bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl z-30 flex flex-col shrink-0 shadow-[0_8px_32px_rgba(0,0,0,0.37)] overflow-hidden">

      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="p-5 border-b border-white/10 bg-slate-800/30">

        <h2 className="text-lg font-bold text-white flex items-center gap-2">

          <span className="material-symbols-outlined text-rose-500">
            near_me
          </span>

          বাস ট্র্যাকিং প্যানেল
        </h2>

        <p className="text-xs text-slate-400 mt-1">
          Backend থেকে bus status এবং GPS data
        </p>
      </div>

      {/* ==================================================
          ACTIVE BUS
      ================================================== */}

      <div className="p-4 space-y-4 overflow-y-auto">

        {busData ? (
          <div
            className={`p-4 rounded-xl border backdrop-blur-md shadow-lg ${
              isLive
                ? "bg-slate-800/50 border-emerald-500/40"
                : "bg-slate-900/60 border-slate-700/50"
            }`}
          >

            {/* BUS HEADER */}

            <div className="flex justify-between items-start mb-3">

              <div>
                <p className="text-rose-400 text-xs font-bold uppercase tracking-wider">
                  {busData.busId}
                </p>

                <h3 className="text-base font-bold text-white mt-0.5">
                  {isLive
                    ? "চলন্ত বাস"
                    : "বাস Offline"}
                </h3>
              </div>

              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wide border ${
                  isLive
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                    : "bg-rose-500/20 text-rose-300 border-rose-500/40"
                }`}
              >
                {isLive
                  ? "ONLINE"
                  : "OFFLINE"}
              </span>
            </div>

            {/* LOCATION */}

            <div className="my-3 p-2.5 bg-slate-950/50 border border-white/5 rounded-lg">

              <p className="text-[10px] uppercase font-semibold text-slate-400 mb-0.5">
                বর্তমান অবস্থান
              </p>

              <p className="text-xs font-medium text-slate-200 truncate">

                {isLoadingLocation ? (
                  <span className="animate-pulse text-amber-400">
                    খুঁজছে...
                  </span>
                ) : (
                  locationName
                )}

              </p>
            </div>

            {/* GPS DATA */}

            <div className="space-y-2 text-xs text-slate-300">

              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="text-slate-400">
                  Latitude
                </span>

                <span className="font-mono font-semibold text-slate-200">
                  {typeof busData.lat ===
                  "number"
                    ? busData.lat.toFixed(
                        6
                      )
                    : "0.000000"}
                </span>
              </div>

              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="text-slate-400">
                  Longitude
                </span>

                <span className="font-mono font-semibold text-slate-200">
                  {typeof busData.lng ===
                  "number"
                    ? busData.lng.toFixed(
                        6
                      )
                    : "0.000000"}
                </span>
              </div>

              <div className="flex justify-between border-b border-white/5 pb-1.5">

                <span className="text-slate-400">
                  Speed
                </span>

                <span className="font-mono font-bold text-amber-400">
                  {isLive
                    ? `${busData.speed || 0} km/h`
                    : "0 km/h"}
                </span>
              </div>

              <div className="flex justify-between">

                <span className="text-slate-400">
                  Host
                </span>

                <span className="text-slate-300">
                  {busData.hostName ||
                    "Unknown"}
                </span>
              </div>

              <div className="flex justify-between">

                <span className="text-slate-400">
                  সর্বশেষ আপডেট
                </span>

                <span className="font-medium text-slate-300">
                  {busData.lastUpdate
                    ? new Date(
                        busData.lastUpdate
                      ).toLocaleTimeString()
                    : "---"}
                </span>
              </div>

            </div>
          </div>
        ) : (
          /* ============================================
             NO ACTIVE BUS
          ============================================ */

          <div className="p-5 rounded-xl bg-rose-950/30 border border-rose-500/30 text-center">

            <div className="text-4xl mb-2">
              🚌
            </div>

            <h3 className="text-sm font-bold text-rose-300">
              No Active Bus
            </h3>

            <p className="text-xs text-slate-400 mt-1">
              বর্তমানে কোনো বাস Active নেই।
            </p>
          </div>
        )}

        {/* =================================================
            ALL BUS STATUS
        ================================================= */}

        <div className="bg-slate-900/70 border border-white/10 rounded-xl overflow-hidden">

          <div className="px-4 py-3 border-b border-white/10">

            <div className="flex justify-between">

              <h3 className="text-xs font-bold text-white">
                সকল বাসের Status
              </h3>

              <span className="text-[10px] text-slate-500">
                {buses.length} Buses
              </span>
            </div>
          </div>

          <div className="p-3 space-y-2">

            {buses.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-3">
                কোনো বাসের data পাওয়া যায়নি।
              </p>
            ) : (
              buses.map((bus) => (
                <div
                  key={
                    bus.busId
                  }
                  className={`flex items-center justify-between p-2.5 rounded-lg border ${
                    bus.active
                      ? "bg-emerald-500/5 border-emerald-500/20"
                      : "bg-slate-800/40 border-white/5"
                  }`}
                >

                  <div className="flex items-center gap-2">

                    <span
                      className={`w-2 h-2 rounded-full ${
                        bus.active
                          ? "bg-emerald-400 animate-pulse"
                          : "bg-slate-600"
                      }`}
                    />

                    <span className="text-xs font-bold text-slate-200">
                      {bus.busId}
                    </span>
                  </div>

                  <span
                    className={`text-[9px] font-bold px-2 py-1 rounded-full ${
                      bus.active
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-slate-700/50 text-slate-500"
                    }`}
                  >
                    {bus.active
                      ? "ACTIVE"
                      : "OFFLINE"}
                  </span>
                </div>
              ))
            )}

          </div>
        </div>

        {/* =================================================
            WARNING
        ================================================= */}

        {!isLive &&
          buses.length > 0 && (
            <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl text-rose-300 text-xs leading-relaxed">

              ⚠️{" "}
              <strong>
                কোনো Active GPS tracking
                পাওয়া যাচ্ছে না।
              </strong>

            </div>
          )}

        {/* =================================================
            TRIP HISTORY
        ================================================= */}

        <div className="bg-slate-900/70 border border-white/10 rounded-xl overflow-hidden">

          <div className="px-4 py-3 border-b border-white/10">

            <h3 className="text-xs font-bold text-white">
              Recent Trip History
            </h3>
          </div>

          <div className="p-3">

            {historyLoading ? (
              <p className="text-xs text-slate-500 text-center py-3">
                History loading...
              </p>
            ) : historyError ? (
              <p className="text-xs text-rose-400">
                {historyError}
              </p>
            ) : tripHistory.length ===
              0 ? (
              <p className="text-xs text-slate-500 text-center py-3">
                কোনো trip history নেই।
              </p>
            ) : (
              <div className="space-y-2">

                {tripHistory
                  .slice(0, 5)
                  .map(
                    (
                      trip,
                      index
                    ) => (
                      <div
                        key={
                          trip._id ||
                          index
                        }
                        className="p-2.5 bg-slate-800/50 rounded-lg border border-white/5"
                      >

                        <div className="flex justify-between">

                          <span className="text-xs font-bold text-slate-200">
                            {trip.busId ||
                              "BUS"}
                          </span>

                          <span className="text-[9px] text-slate-500">
                            {trip.createdAt
                              ? new Date(
                                  trip.createdAt
                                ).toLocaleDateString()
                              : "---"}
                          </span>

                        </div>

                        <p className="text-[10px] text-slate-400 mt-1">
                          {trip.direction ||
                            "Trip completed"}
                        </p>

                      </div>
                    )
                  )}

              </div>
            )}

          </div>
        </div>
      </div>

      {/* ==================================================
          FOOTER
      ================================================== */}

      <div className="p-4 border-t border-white/10 bg-slate-900/60 backdrop-blur-md flex items-center gap-3">

        <div className="w-8 h-8 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center overflow-hidden">

          <img
            src={appIconImg}
            alt="App Logo"
            className="w-full h-full object-cover"
          />

        </div>

        <div>
          <p className="text-xs font-bold text-white">
            HSTU Transit System
          </p>

          <p className="text-[10px] text-slate-400">
            Live Dark Tracker
          </p>
        </div>

      </div>
    </aside>
  );
};

export default WhereIAmPanel;