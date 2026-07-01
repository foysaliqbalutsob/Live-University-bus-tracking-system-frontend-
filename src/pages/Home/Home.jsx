import { useEffect, useState } from "react";
import ReviewSection from "../../Components/REview/ReviewSection";

const features = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Live Tracking",
    description: "প্রতি ২ সেকেন্ড পর পর হাইপার-অ্যাকিউরেট GPS পজিশন আপডেট। আপনার কাঙ্ক্ষিত বাসটি ঠিক কত মিটার দূরে আছে তা নিখুঁতভাবে জানুন।",
    cardClass: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    textClass: "text-blue-500",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    title: "Smart Alerts",
    description: "বাসের শিডিউল বিপর্যয়, আকস্মিক রুট পরিবর্তন বা ক্যাম্পাসের যেকোনো জরুরি নোটিশ পান সবার আগে সরাসরি আপনার ডিভাইসে।",
    cardClass: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    textClass: "text-amber-500",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 4ll-6-3" />
      </svg>
    ),
    title: "Route Optimizer",
    description: "ক্লাস বা পরীক্ষার সময় অনুযায়ী সবচেয়ে দ্রুততম রুটটি বেছে নিন। ট্রাফিকের অবস্থা অ্যানালাইসিস করে আমাদের AI আপনাকে সেরা রুট সাজেস্ট করবে।",
    cardClass: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    textClass: "text-purple-500",
  },
];

const routes = [
  { name: "ক্যাম্পাস শাটল - ০১", label: "৪ মিনিট দূরে", tone: "border-blue-500 bg-blue-500/5 text-blue-400" },
  { name: "শহর এক্সপ্রেস - ০২", label: "১২ মিনিট দূরে", tone: "border-amber-500 bg-amber-500/5 text-amber-400" },
  { name: "নাইট লুপ শাটল", label: "বন্ধ আছে", tone: "border-slate-700 bg-slate-800/40 text-slate-400" },
];

const Home = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => {
      element.classList.add("opacity-0", "translate-y-8", "transition-all", "duration-700", "ease-out");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden pt-24">
        <div className="absolute inset-0 z-0">
          <img
            className="h-full w-full object-cover opacity-20 filter grayscale"
            src="https://images.unsplash.com/photo-1570126038118-2e324d47051d?auto=format&fit=crop&w=1920&q=80"
            alt="Campus shuttle"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl font-black leading-tight text-white md:text-[64px] md:leading-[1.1]">
              Never Miss Your <br />
              <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Campus Ride Again.</span>
            </h1>
            <p className="max-w-lg text-lg text-slate-400">
              রিয়েল-টাইম বিশ্ববিদ্যালয় বাস ট্র্যাকিং এখন আপনার হাতের মুঠোয়। পুরো ক্যাম্পাস জুড়ে বাসের নিখুঁত অবস্থান এবং সঠিক সময় (ETA) জানুন তাৎক্ষণিকভাবে।
            </p>

            {/* Interactive Search Bar */}
            <div className="flex max-w-xl flex-col gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-2 shadow-2xl backdrop-blur-md md:flex-row focus-within:border-blue-500 transition-all">
              <div className="flex flex-grow items-center gap-3 px-4 py-2 md:py-0">
                <svg className="h-5 w-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  className="w-full border-none bg-transparent font-medium text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-0"
                  type="text"
                  placeholder="বাসের নম্বর অথবা স্টপেজের নাম লিখুন..."
                />
              </div>
              <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-3.5 font-bold text-white shadow-lg shadow-blue-500/20 transition-transform hover:scale-[1.02] active:scale-[0.98]">
                Track Now
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-4 text-sm text-slate-400">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((index) => (
                  <div key={index} className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-slate-900 bg-slate-800 text-blue-400 font-bold text-xs">
                    U{index}
                  </div>
                ))}
              </div>
              <span>আজই যুক্ত হোন আমাদের <span className="text-white font-bold">১২,০০০+</span> নিয়মিত ছাত্র-ছাত্রীদের সাথে।</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Dashboard Status Section */}
      <section className="bg-slate-900/40 border-y border-slate-900 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
                Live System Status
              </span>
              <h2 className="text-3xl font-black text-white md:text-4xl">
                রিয়েল-টাইম ড্যাশবোর্ড ওভারভিউ
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-4 py-2">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></div>
              <span className="text-sm font-bold text-emerald-400">
                সকল রুট স্বাভাবিকভাবে সচল রয়েছে
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* Sidebar Active Routes */}
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-sm">
                <h3 className="mb-4 flex items-center gap-2 font-bold text-white text-lg">
                  <svg className="h-5 w-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 011 1v2a1 1 0 01-1 1m0-4h3m-3 4h3m1-4h3a1 1 0 001-1V9a1 1 0 00-1-1h-3m-1-5l-2 3h4l-2-3z" />
                  </svg>
                  চলতি রুটসমূহ
                </h3>
                <div className="space-y-3">
                  {routes.map((route) => (
                    <div key={route.name} className={`flex items-center justify-between rounded-2xl border-l-4 p-4 shadow-sm backdrop-blur-md transition-all hover:translate-x-1 ${route.tone}`}>
                      <span className="font-bold text-sm">{route.name}</span>
                      <span className="rounded-lg bg-slate-950 px-3 py-1 text-xs font-bold border border-slate-800">
                        {route.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personalized Notification Promo */}
              <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-indigo-950/40 p-6 text-center shadow-lg">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="font-bold text-white text-base">স্মার্ট পুশ নোটিফিকেশন</p>
                <p className="mb-4 text-xs text-slate-400 mt-1 leading-relaxed">
                  আপনার প্রিয় বাস স্টপেজটি সেভ করে রাখুন এবং বাস আসার পূর্বে অ্যালার্ট পেয়ে যান।
                </p>
                <button className="text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-4">
                  নোটিফিকেশন অন করুন
                </button>
              </div>
            </div>

            {/* Interactive Simulated Map Box */}
            <div className="relative h-[480px] overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 lg:col-span-8 group">
              <div className="absolute inset-0 z-0 opacity-10 pointer-events-none mix-blend-overlay">
                <div className="w-full h-full bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
              </div>
              
              {/* Animated Glowing Bus Node */}
              <div className="absolute left-[45%] top-[35%] z-10 flex flex-col items-center">
                <div className="relative rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 p-3 text-white shadow-xl shadow-blue-500/40 animate-bounce">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <div className="absolute -inset-3 rounded-full bg-blue-500/20 animate-ping"></div>
                </div>
                <div className="mt-2 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5 shadow-xl backdrop-blur-sm">
                  <span className="text-[11px] font-black tracking-wide text-blue-400">
                    BUS-০8২ (অন-টাইম)
                  </span>
                </div>
              </div>

              {/* Station Node */}
              <div className="absolute left-[70%] top-[65%] z-10 flex flex-col items-center">
                <div className="rounded-full bg-slate-800 p-2.5 text-amber-400 border border-slate-700 shadow-lg">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <div className="mt-2 rounded-xl bg-slate-900/90 border border-slate-800 px-3 py-1.5 shadow-md">
                  <span className="text-[11px] font-bold text-slate-300">
                    সেন্ট্রাল লাইব্রেরি স্টপ
                  </span>
                </div>
              </div>

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 z-20 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 backdrop-blur-md">
                <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-blue-500 shadow-sm shadow-blue-500"></div> চলমান বাস
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-slate-700"></div> নির্ধারিত স্টপেজ
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Engineered Features Section */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="mb-16 space-y-3 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500">System Architecture</span>
            <h2 className="text-3xl font-black text-white md:text-4xl">
              নির্ভরযোগ্যতা ও কার্যকারিতার দারুণ সমন্বয়
            </h2>
            <p className="mx-auto max-w-xl text-slate-400 text-sm md:text-base leading-relaxed">
              শিক্ষার্থীদের সুবিধার্থে তৈরি আমাদের এই ট্র্যাকিং সিস্টেমটি একাধিক জিপিএস স্যাটেলাইট ডেটা পয়েন্ট এবং এআই প্রेडিকশন ব্যবহার করে একদম লাইভ আপডেট নিশ্চিত করে।
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="scroll-reveal rounded-3xl border border-slate-900 bg-slate-900/40 p-6 shadow-md transition-all hover:border-slate-800 hover:bg-slate-900/60 hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border ${feature.cardClass}`}>
                  {feature.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
                <div className={`mt-6 flex items-center justify-between border-t border-slate-900 pt-5 font-bold text-xs cursor-pointer ${feature.textClass} hover:opacity-80 transition-opacity`}>
                  বিস্তারিত জানুন
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewSection />

      {/* 4. Interactive FAQ (নতুন যুক্ত করা আকর্ষণীয় অংশ) */}
      <section className="bg-slate-900/20 border-t border-slate-900 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-12 text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500">FAQ</span>
            <h2 className="text-3xl font-black text-white">সাধারণ জিজ্ঞাসা</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: "ট্র্যাকিং ম্যাপের লোকেশন কি একদম রিয়েল-টাইম?", a: "হ্যাঁ, বাসে বসানো উন্নত জিপিএস ট্র্যাকার প্রতি ২ সেকেন্ড পর পর সার্ভারে সুনির্দিষ্ট অক্ষাংশ ও দ্রাঘিমাংশ আপডেট পাঠায়।" },
              { q: "অ্যাপ্লিকেশনটি ব্যবহারের জন্য কি কোনো চার্জ প্রযোজ্য?", a: "না, এটি বিশ্ববিদ্যালয়ের সকল শিক্ষার্থী, শিক্ষক ও কর্মকর্তা-কর্মচারীদের জন্য সম্পূর্ণ বিনামূল্যে উন্মুক্ত।" },
              { q: "বাসের শিডিউল পরিবর্তন হলে কীভাবে জানতে পারব?", a: "যেকোনো আকস্মিক পরিবর্তন বা ছুটির দিনের বিশেষ ট্রিপ ড্যাশবোর্ডের 'Smart Alerts' প্যানেলে সাথে সাথেই নোটিফিকেশন আকারে চলে আসবে।" }
            ].map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-900 bg-slate-900/40 overflow-hidden transition-all">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center p-5 text-left font-bold text-sm md:text-base text-slate-200 hover:bg-slate-900/60"
                >
                  <span>{faq.q}</span>
                  <svg className={`h-5 w-5 text-blue-500 transition-transform duration-300 ${activeFaq === idx ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeFaq === idx && (
                  <div className="p-5 pt-0 text-xs md:text-sm text-slate-400 bg-slate-900/20 border-t border-slate-950 leading-relaxed animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Mobile App Promotion Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 to-indigo-950/20 py-24 border-t border-slate-900">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-500 blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-purple-500 blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 md:flex-row md:px-8 lg:px-12">
          <div className="w-full space-y-6 md:w-1/2">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">Mobile Ready</span>
            <h2 className="text-3xl font-black leading-tight text-white md:text-[48px]">
              আপনার ক্যাম্পাসের যাতায়াত হোক পকেট-সাইজড।
            </h2>
            <p className="max-w-md text-base leading-relaxed text-slate-400">
              সবচেয়ে দ্রুত ও স্মুথ অভিজ্ঞতার জন্য ডাউনলোড করুন আমাদের <span className="text-white font-bold">UniTransit Live</span> মোবাইল অ্যাপ। অফলাইন ম্যাপ এবং কাস্টম নোটিফিকেশন প্যানেল সহ আরও অনেক ফিচার উপভোগ করুন।
            </p>
            
            {/* Download Buttons Mockup */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="flex items-center gap-3 bg-slate-900 border border-slate-800 hover:bg-slate-800/80 px-5 py-3 rounded-xl transition-all shadow-md">
                <div className="text-blue-500 font-bold text-2xl">🍏</div>
                <div className="text-left"><p className="text-[10px] text-slate-400 uppercase">Download on</p><p className="text-sm font-bold text-white">App Store</p></div>
              </button>
              <button className="flex items-center gap-3 bg-slate-900 border border-slate-800 hover:bg-slate-800/80 px-5 py-3 rounded-xl transition-all shadow-md">
                <div className="text-emerald-500 font-bold text-2xl">🤖</div>
                <div className="text-left"><p className="text-[10px] text-slate-400 uppercase">Get it on</p><p className="text-sm font-bold text-white">Google Play</p></div>
              </button>
            </div>
          </div>

          {/* Interactive Device Screen Preview */}
          <div className="flex w-full justify-center md:w-1/2 md:justify-end">
            <div className="relative w-64 md:w-80">
              <div className="rounded-[44px] border-[8px] border-slate-800 bg-slate-950 p-3.5 shadow-2xl shadow-indigo-500/10">
                <div className="flex h-6 items-center justify-between rounded-t-3xl bg-blue-600 px-6 text-white">
                  <span className="text-[10px] font-bold">12:45 PM</span>
                  <div className="flex gap-1.5 items-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    <div className="h-2 w-3 rounded-sm bg-white/30"></div>
                  </div>
                </div>
                
                {/* Simulated Screen Body */}
                <div className="flex h-[440px] flex-col overflow-hidden bg-slate-900/60 rounded-b-3xl">
                  <div className="flex-grow space-y-4 p-4">
                    <div className="flex h-28 items-center justify-center rounded-2xl bg-slate-950 border border-slate-800/50">
                      <svg className="h-10 w-10 text-blue-500 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 4ll-6-3" />
                      </svg>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3.5 w-3/4 rounded bg-blue-500/20"></div>
                      <div className="h-2.5 w-1/2 rounded bg-slate-800"></div>
                    </div>
                    
                    {/* Tiny App Cards */}
                    <div className="space-y-2.5 pt-2">
                      {[
                        { name: "রুট এ - চলমান", col: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
                        { name: "রুট বি - বিরতি", col: "text-amber-400 bg-amber-500/10 border-amber-500/20" }
                      ].map((item, i) => (
                        <div key={i} className={`flex items-center gap-3 rounded-xl border p-2.5 ${item.col}`}>
                          <div className="font-bold text-xs">🚌</div>
                          <div className="text-[11px] font-bold">{item.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Simulated Mobile Nav */}
                  <div className="flex justify-around bg-slate-950 border-t border-slate-800/60 p-3 text-slate-500">
                    <span className="text-blue-500 font-bold text-sm">🧭</span>
                    <span className="text-sm">🚏</span>
                    <span className="text-sm">👤</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
};

export default Home;