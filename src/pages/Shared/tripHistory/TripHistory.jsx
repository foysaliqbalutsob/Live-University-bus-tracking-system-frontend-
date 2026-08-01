import React, { useState, useEffect } from "react";

const BACKEND_URL = "http://localhost:3000";

const AnalyticsAndHistoryPanel = () => {
  const [tripHistory, setTripHistory] = useState([]);
  const [aiInsight, setAiInsight] = useState(null);
  const [selectedDay, setSelectedDay] = useState("Sunday");
  const [loading, setLoading] = useState(false);

  // ১. কমপ্লিটেড ট্রিপ হিস্ট্রি ফেচ করা
  useEffect(() => {
    const fetchTripHistory = () => {
      fetch(`${BACKEND_URL}/api/bus/trip-history`)
        .then((res) => res.json())
        .then((data) => setTripHistory(data))
        .catch((err) => console.error("Trip History Error:", err));
    };

    fetchTripHistory();
    const interval = setInterval(fetchTripHistory, 30000); // ৩০ সেকেন্ড পরপর রিফ্রেশ
    return () => clearInterval(interval);
  }, []);

  // ২. বার (Day) সিলেক্ট করলে AI Predictive ETA ফেচ করা
  useEffect(() => {
    setLoading(true);
    fetch(`${BACKEND_URL}/api/analytics/predictive-eta?day=${selectedDay}`)
      .then((res) => res.json())
      .then((data) => {
        setAiInsight(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("AI ETA Error:", err);
        setLoading(false);
      });
  }, [selectedDay]);

  return (
    <div className="w-full grid lg:grid-cols-12 gap-6 p-4 lg:p-6 bg-slate-950 text-slate-100">
      {/* 🧠 SECTION 1: AI Historical Prediction Card */}
      <div className="lg:col-span-5 bg-slate-900/40 border border-slate-800 rounded-3xl p-5 shadow-2xl flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-black text-cyan-400 flex items-center gap-2 uppercase tracking-wider">
              🤖 AI ঐতিহাসিক প্রেডিকশন
            </h3>
            {/* Day Selector Buttons */}
            <div className="flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"].map(
                (d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDay(d)}
                    className={`px-2 py-0.5 text-[10px] font-black rounded-lg transition-all ${
                      selectedDay === d
                        ? "bg-cyan-600 text-white"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {d.substring(0, 3)}
                  </button>
                ),
              )}
            </div>
          </div>

          {loading ? (
            <p className="text-xs text-slate-500 animate-pulse py-6 text-center">
              ডাটা প্রসেস হচ্ছে...
            </p>
          ) : aiInsight ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block font-bold">
                    ঐতিহাসিক গড় গতি
                  </span>
                  <p className="text-lg font-black text-emerald-400 mt-0.5">
                    {aiInsight.averageSpeed}{" "}
                    <span className="text-xs text-slate-500">KM/H</span>
                  </p>
                </div>
                <div className="bg-slate-950/80 p-3 rounded-2xl border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 block font-bold">
                    গড় ট্রিপ টাইম
                  </span>
                  <p className="text-lg font-black text-cyan-400 mt-0.5">
                    {aiInsight.aiPredictedDuration}
                  </p>
                </div>
              </div>

              <div className="bg-cyan-500/10 border border-cyan-500/20 p-3.5 rounded-2xl text-xs leading-relaxed text-slate-300">
                💡{" "}
                <strong className="text-cyan-300">
                  স্মার্ট অ্যানালিটিক্স:
                </strong>{" "}
                {aiInsight.delayNotice} (জ্যাম ইনটেনসিটি:{" "}
                <span className="text-rose-400 font-bold">
                  {aiInsight.jamIntensity}
                </span>
                )
              </div>
            </div>
          ) : null}
        </div>

        <p className="text-[10px] text-slate-500 italic mt-4">
          *MongoDB-তে সংরক্ষিত বিগত ট্রিপগুলোর উপর বেস করে AI এই রিপোর্ট তৈরি
          করেছে।
        </p>
      </div>

      {/* 🏁 SECTION 2: Successful Trips Log Feed */}
      <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800 rounded-3xl p-5 shadow-2xl">
        <h3 className="text-sm font-black text-slate-200 mb-4 flex items-center gap-2 uppercase tracking-wider">
          🏁 সাম্প্রতিক সফল ট্রিপসমূহ (Completed Trips)
        </h3>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
          {tripHistory.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500 italic border border-dashed border-slate-800 rounded-2xl">
              এখনো কোনো সম্পূর্ণ ট্রিপের রেকর্ড পাওয়া যায়নি।
            </div>
          ) : (
            tripHistory.map((trip) => (
              <div
                key={trip._id}
                className="bg-slate-950/80 border border-slate-800 p-3 rounded-2xl flex justify-between items-center hover:border-slate-700 transition-all text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl font-bold border border-emerald-500/20 text-sm">
                    🚌
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200">{trip.route}</h4>
                    <span className="text-[10px] text-slate-500">
                      বাস আইডি: {trip.busId}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full font-black text-[10px] block">
                    {trip.status}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-1 block font-mono">
                    সময়: {trip.formattedTime || "04:30 PM"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsAndHistoryPanel;
