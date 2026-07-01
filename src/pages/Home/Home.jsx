import { useEffect, useState } from "react";
import ReviewSection from "../../Components/REview/ReviewSection";
import herobannar from "../../assets/herobanner.png"; // 🌟 assets ফোল্ডার থেকে ইমেজ ইম্পোর্ট করা হয়েছে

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
  { name: "শহর ایکسپریس - ০২", label: "১২ মিনিট দূরে", tone: "border-amber-500 bg-amber-500/5 text-amber-400" },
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
          {/* 🌟 ইমেজের অরিজিনাল কালার প্রিজার্ভ করতে opacity বাড়িয়ে ৮g% এবং brightness ফিল্টার রিমুভ করা হয়েছে */}
          <img
            className="h-full w-full object-cover opacity-80 transition-all duration-500"
            src={herobannar}
            alt="UniTransit Campus Hero Banner"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent"></div>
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


      {/* 2. Live Dashboard Status Section - RE-DESIGNED */}
      <section className="bg-slate-900/20 border-y border-slate-900/60 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                Live System Status
              </span>
              <h2 className="text-3xl font-black text-white md:text-4xl tracking-tight">
                রিয়েল-টাইম ড্যাশবোর্ড ওভারভিউ
              </h2>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 backdrop-blur-md">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping"></div>
              <span className="text-xs font-bold text-emerald-400 tracking-wide">
                সকল রুট স্বাভাবিকভাবে সচল রয়েছে
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* 🔴 LEFT SIDEBAR: Routes & Notifications */}
            <div className="flex flex-col gap-5 lg:col-span-4">
              
              {/* Active Routes Panel */}
              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-md shadow-xl flex-grow">
                <div className="mb-5 flex items-center justify-between border-b border-slate-800/60 pb-3">
                  <h3 className="flex items-center gap-2.5 font-black text-white text-base">
                    <svg className="h-5 w-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 4ll-6-3" />
                    </svg>
                    চলতি রুটসমূহ
                  </h3>
                  <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                    3 Active
                  </span>
                </div>
                
                <div className="space-y-3.5">
                  {routes.map((route) => (
                    <div key={route.name} className={`flex items-center justify-between rounded-xl border p-4 shadow-sm transition-all duration-300 hover:scale-[1.01] hover:shadow-md ${route.tone}`}>
                      <div className="flex items-center gap-3">
                        <span className="text-lg">🚌</span>
                        <span className="font-bold text-sm text-slate-200">{route.name}</span>
                      </div>
                      <span className="rounded-lg bg-slate-950/80 px-3 py-1.5 text-xs font-black border border-slate-800/80 tracking-wide">
                        {route.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Smart Notification Box */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-blue-950/30 p-6 shadow-xl backdrop-blur-md">
                <div className="absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-blue-500/10 blur-xl pointer-events-none"></div>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
                    <svg className="h-5 w-5 animate-swing" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-white text-sm">স্মার্ট পুশ নোটিফিকেশন</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      আপনার প্রিয় বাস স্টপেজটি সেভ করে রাখুন এবং বাস আসার পূর্বে তাৎক্ষণিক অ্যালার্ট পেয়ে যান।
                    </p>
                  </div>
                </div>
                <button className="mt-5 w-full rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 py-2.5 font-bold text-xs text-blue-400 transition-all flex items-center justify-center gap-2 active:scale-[0.99]">
                  নোটিফিকেশন অন করুন
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-ping"></span>
                </button>
              </div>

            </div>

            {/* 🔵 RIGHT SIDEBAR: Live Map Area */}
            <div className="relative h-[500px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 shadow-2xl lg:col-span-8 flex flex-col justify-between p-6">
              
              {/* Grid Overlay Matrix */}
              <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              
              {/* Map Header Info */}
              <div className="relative z-10 flex items-center justify-between pointer-events-none">
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/90 px-3 py-1.5 backdrop-blur-sm shadow-md">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Live Map Tracking</span>
                </div>
                <div className="h-2 w-2 rounded-full bg-blue-500 shadow-lg shadow-blue-400"></div>
              </div>

              {/* Simulated Map Components */}
              <div className="absolute inset-0 z-10">
                {/* SVG Route Line Track */}
                <svg className="absolute inset-0 h-full w-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 100 150 Q 300 80, 450 250 T 700 350" fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 6" />
                </svg>

                {/* Animated Glowing Bus Node */}
                <div className="absolute left-[45%] top-[40%] flex flex-col items-center">
                  <div className="relative rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 p-3 text-white shadow-xl shadow-blue-500/30 ring-4 ring-blue-500/10">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 011 1v2a1 1 0 01-1 1m0-4h3m-3 4h3" />
                    </svg>
                    <div className="absolute -inset-2 rounded-xl bg-blue-500/20 animate-ping pointer-events-none"></div>
                  </div>
                  <div className="mt-2.5 rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 shadow-xl backdrop-blur-sm">
                    <span className="text-[10px] font-black tracking-wider text-blue-400">
                      BUS-০৮২ (অন-টাইম)
                    </span>
                  </div>
                </div>

                {/* Station Node */}
                <div className="absolute left-[65%] top-[65%] flex flex-col items-center">
                  <div className="rounded-full bg-slate-900 p-2 text-amber-400 border border-slate-800 shadow-md ring-4 ring-amber-500/5">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="mt-2 rounded-lg bg-slate-900/90 border border-slate-800/80 px-2.5 py-1 shadow-md">
                    <span className="text-[10px] font-bold text-slate-300">
                      সেন্ট্রাল লাইব্রেরি স্টপ
                    </span>
                  </div>
                </div>
              </div>

              {/* Map Legend */}
              <div className="relative z-10 w-fit rounded-xl border border-slate-800 bg-slate-900/90 p-3 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-5 text-[11px] font-bold text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500 shadow-sm shadow-blue-500 animate-pulse"></div> 
                    <span>চলমান বাস</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-amber-500"></div> 
                    <span>নির্ধারিত স্টপেজ</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </section>











      {/* 2. Live Dashboard Status Section */}


      {/* 3. Engineered Features Section */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="mb-16 space-y-3 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500">System Architecture</span>
            <h2 className="text-3xl font-black text-white md:text-4xl">
              নির্ভরযোগ্যতা ও কার্যকারিতার দারুণ সমন্বয়
            </h2>
            <p className="mx-auto max-w-xl text-slate-400 text-sm md:text-base leading-relaxed">
              শিক্ষার্থীদের সুবিধার্থে তৈরি আমাদের এই ট্র্যাকিং সিস্টেমটি একাধিক জিপিএস স্যাটেলাইট ডেটা পয়েন্ট এবং এআই প্রেডিকশন ব্যবহার করে একদম লাইভ আপডেট নিশ্চিত করে।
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



      {/* 3. Engineered Features Section - RE-DESIGNED & FIXED */}
      <section className="bg-slate-950 border relative overflow-hidden">
        {/* Background Subtle Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none"></div>

        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 relative z-10">
          
          {/* Section Header */}
          <div className="mb-16 space-y-3 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 inline-block">
              System Architecture
            </span>
            <h2 className="text-3xl font-black text-white md:text-4xl tracking-tight">
              নির্ভরযোগ্যতা ও কার্যকারিতার দারুণ সমন্বয়
            </h2>
            <p className="mx-auto max-w-xl text-slate-400 text-sm md:text-base leading-relaxed">
              শিক্ষার্থীদের সুবিধার্থে তৈরি আমাদের এই ট্র্যাকিং সিস্টেমটি একাধিক জিপিএস স্যাটেলাইট ডেটা পয়েন্ট এবং এআই প্রেডিকশন ব্যবহার করে একদম লাইভ আপডেট নিশ্চিত করে।
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-slate-900 bg-slate-900/40 p-6 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-slate-800 hover:bg-slate-900/60 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Accent Top Glow Line on Hover */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div>
                  {/* Icon Wrapper */}
                  <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-500 group-hover:scale-110 ${feature.cardClass}`}>
                    {feature.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className="mb-3 text-lg font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-xs md:text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Interactive Button */}
                <div className={`mt-6 flex items-center justify-between border-t border-slate-900/60 pt-4 font-bold text-xs cursor-pointer ${feature.textClass} hover:opacity-80 transition-all`}>
                  <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all group-hover:after:w-full">
                    বিস্তারিত জানুন
                  </span>
                  <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>









      {/* 🌟 4. Real-Time Analytics & Crowdsourcing (নতুন ইন্টারঅ্যাক্টিভ সেকশন) */}
      <section className="bg-slate-900/20 border-t border-slate-900/60 py-20 scroll-reveal">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="mb-12 space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-purple-400">Live Insights</span>
            <h2 className="text-2xl font-black text-white md:text-3xl">স্মার্ট ক্রাউড এবং লাইভ এনালিটিক্স</h2>
            <p className="text-sm text-slate-400 max-w-lg">স্টপেজে দাঁড়িয়ে বাসের ভেতর কতটা জ্যাম বা খালি সিট আছে তা জেনে নিন আগেভাগেই।</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Box 1: Seat Availability */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-200">শাটল-০১ সিট এভেইলেবিলিটি</span>
                <span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-400">৮৫% বুকড</span>
              </div>
              <div className="grid grid-cols-5 gap-2 my-6">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className={`h-6 rounded-md flex items-center justify-center text-[10px] font-bold ${i < 8 ? "bg-slate-800 text-slate-600 border border-slate-700/50" : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse"}`}>
                    {i < 8 ? "X" : "L"}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">সবুজ চিহ্নিত <span className="text-emerald-400 font-bold">L (Live)</span> ২ টি সিট এখনও খালি আছে।</p>
            </div>

            {/* Box 2: Crowd Density */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur-sm">
              <span className="text-sm font-bold text-slate-200 block mb-2">লাইভ স্টেশন ভিড় ট্র্যাকার</span>
              <div className="space-y-3 my-5">
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1"><span>মেইন গেট স্টপ</span><span className="text-amber-400">মাঝারি ভিড়</span></div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden"><div className="bg-amber-500 h-full w-[65%]"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1"><span>বিজ্ঞান অনুষদ চত্বর</span><span className="text-emerald-400">খালি</span></div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden"><div className="bg-emerald-500 h-full w-[20%]"></div></div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">AI সেন্সর ডেটার উপর ভিত্তি করে স্টেশনের লাইভ ক্রাউড আপডেট।</p>
            </div>

            {/* Box 3: Carbon Footprint saved */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur-sm flex flex-col justify-between">
              <div>
                <span className="text-sm font-bold text-slate-200 block mb-1">গ্রিন ক্যাম্পাস ইমপ্যাক্ট</span>
                <span className="text-xs text-slate-400">ব্যক্তিগত যানবাহন পরিহার করে শাটল ব্যবহারের অবদান</span>
              </div>
              <div className="my-3">
                <span className="text-3xl font-black text-emerald-400">৪,৮২০ কেজি</span>
                <span className="text-xs text-slate-500 block mt-1">CO₂ নির্গমন হ্রাস পেয়েছে (এই সপ্তাহে)</span>
              </div>
              <div className="w-full bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-2.5 text-center text-[11px] font-bold text-emerald-400">
                🌱 আপনিও কার্বন মুক্ত ক্যাম্পাসের অংশ হোন
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Review Section */}
      <ReviewSection />

      {/* 5. Interactive Ad Section */}
      <section className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12 py-10 scroll-reveal">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-slate-950 p-8 shadow-2xl backdrop-blur-md">
          <div className="absolute top-[-50%] right-[-10%] w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl text-center md:text-left">
              <span className="inline-block rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-950 shadow-md">
                Campus Partner Offer
              </span>
              <h3 className="text-2xl font-black text-white md:text-3xl tracking-tight">
                বাস ট্র্যাকিং এর সাথে পান <span className="text-amber-400">২০% ফ্ল্যাট ডিসকাউন্ট!</span>
              </h3>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                UniTransit Live এর রেজিস্টার্ড আইডি দেখালেই ক্যাম্পাসের সেন্ট্রাল ক্যাফেটেরিয়া এবং বুক-শপ থেকে যেকোনো ফুড ও স্টেশনারি আইটেমে পাচ্ছেন বিশেষ ছাড়। 
              </p>
            </div>
            <div className="flex flex-shrink-0 flex-col sm:flex-row gap-3 w-full md:w-auto">
              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 px-5 py-3 text-center backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Promo Code</p>
                <p className="text-base font-black text-blue-400 tracking-wide mt-0.5">CAMPUSRIDE20</p>
              </div>
              <button className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 font-bold text-sm text-white shadow-lg shadow-blue-500/20 transition-all hover:opacity-90 active:scale-[0.98]">
                Claim Discount
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive FAQ (৫টি নতুন প্রশ্নোত্তর সহ বর্ধিত করা হয়েছে) */}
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
              { q: "বাসের শিডিউল পরিবর্তন হলে কীভাবে জানতে পারব?", a: "যেকোনো আকস্মিক পরিবর্তন বা ছুটির দিনের বিশেষ ট্রিপ ড্যাশবোর্ডের 'Smart Alerts' প্যানেলে সাথে সাথেই নোটিফিকেশন আকারে চলে আসবে।" },
              { q: "ইন্টারনেট কানেকশন দুর্বল থাকলে কি অ্যাপটি কাজ করবে?", a: "আমাদের মোবাইল অ্যাপে হালকা লাইটওয়েট ডেটা মোড ব্যবহার করা হয়েছে, যা অত্যন্ত ধীরগতির 2G/3G ইন্টারনেটেও নির্বিঘ্নে লাইভ ম্যাপ আপডেট করতে পারে।" },
              { q: "ভুল স্টপেজে নামলে বা বাসে কোনো জিনিস ফেলে গেলে কীভাবে যোগাযোগ করব?", a: "অ্যাপের 'Support & Emergency' সেকশনে প্রতিটি বাসের ড্রাইভার এবং হেল্পারের নম্বর ও বাস আইডি দেওয়া থাকে। আপনি সরাসরি অ্যাপ থেকেই ওনাদের সাথে যোগাযোগ করতে পারবেন।" },
              { q: "আমি কি আমার নির্দিষ্ট রুটের প্রিয় বাসটিকে বুকমার্ক বা সেভ করে রাখতে পারি?", a: "হ্যাঁ, আপনার নিয়মিত যাতায়াতের রুট বা বাসটি 'Favorite Route' হিসেবে সেভ করে রাখলে, বাসটি আপনার স্টেশনের কাছাকাছি আসা মাত্রই ফোনে অটোমেটিক পুশ অ্যালার্ট চলে যাবে।" },
              { q: "ক্যাম্পাসের বাইরের কোনো রুটের বাসও কি এই অ্যাপ দিয়ে ট্র্যাক করা যাবে?", a: "আপাতত শুধুমাত্র বিশ্ববিদ্যালয়ের নিজস্ব রুট এবং চুক্তিবদ্ধ শাটল বাসগুলোই ট্র্যাক করা যাবে। ক্যাম্পাসের বাইরের পাবলিক লোকাল বাস এই সিস্টেমের আওতাভুক্ত নয়।" },
              { q: "এই অ্যাপ ব্যবহার করলে ফোনের ব্যাটারি কি বেশি খরচ হবে?", a: "একেবারেই না। আমাদের রিয়েল-টাইম আর্কিটেকচারটি অপ্টিমাইজড ব্যাকগ্রাউন্ড রিফ্রেশ প্রযুক্তিতে কাজ করে, যার ফলে ব্যাকগ্রাউন্ডে জিপিএস চালু না রেখেই একদম ন্যূনতম ব্যাটারি ও ডেটা খরচ করে লাইভ ট্র্যাকিং দেখা যায়।" }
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

      {/* 7. Mobile App Promotion Section */}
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
              সবচেয়ে দ্রুত ও স্মুথ অভিজ্ঞতার জন্য ডাউনলোড করুন আমাদের <span className="text-white font-bold">UniTransit Live</span> mobile app. অফলাইন ম্যাপ এবং কাস্টম নোটিফিকেশন প্যানেল সহ আরও অনেক ফিচার উপভোগ করুন।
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