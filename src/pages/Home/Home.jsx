import { useState } from "react";
import herobannar from "../../assets/herobanner.png";
import { useNavigate } from "react-router";

const features = [
  {
    title: "Live Tracking",
    description:
      "প্রতি ২ সেকেন্ড পর পর GPS পজিশন আপডেট। আপনার কাঙ্ক্ষিত বাসটি ঠিক কোথায় আছে এবং কত দূরে আছে তা সহজেই জানতে পারবেন।",
    color: "blue",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    title: "Smart Alerts",
    description:
      "বাসের শিডিউল পরিবর্তন, আকস্মিক রুট পরিবর্তন বা ক্যাম্পাসের জরুরি নোটিশ সবার আগে সরাসরি আপনার ডিভাইসে পান।",
    color: "amber",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
    ),
  },
  {
    title: "Route Optimizer",
    description:
      "ট্রাফিক ও রুটের অবস্থা বিশ্লেষণ করে আপনার জন্য সবচেয়ে দ্রুত এবং সুবিধাজনক রুট বেছে নিতে সাহায্য করবে।",
    color: "purple",
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 4ll-6-3"
        />
      </svg>
    ),
  },
];

const routes = [
  {
    name: "ক্যাম্পাস শাটল - ০১",
    label: "৪ মিনিট দূরে",
    status: "active",
    tone: "blue",
  },
  {
    name: "শহর এক্সপ্রেস - ০২",
    label: "১২ মিনিট দূরে",
    status: "active",
    tone: "amber",
  },
  {
    name: "নাইট লুপ শাটল",
    label: "বন্ধ আছে",
    status: "inactive",
    tone: "slate",
  },
];

const faqs = [
  {
    q: "ট্র্যাকিং ম্যাপের লোকেশন কি একদম রিয়েল-টাইম?",
    a: "হ্যাঁ। বাসে থাকা GPS tracker নির্দিষ্ট interval-এ সার্ভারে latitude এবং longitude পাঠায়। ফলে dashboard-এ বাসের বর্তমান অবস্থান দেখা যায়।",
  },
  {
    q: "অ্যাপ্লিকেশনটি ব্যবহারের জন্য কি কোনো চার্জ প্রযোজ্য?",
    a: "না। UniTransit Live বিশ্ববিদ্যালয়ের শিক্ষার্থী, শিক্ষক এবং কর্মকর্তা-কর্মচারীদের জন্য বিনামূল্যে ব্যবহারযোগ্য করার লক্ষ্য নিয়ে তৈরি করা হয়েছে।",
  },
  {
    q: "বাসের শিডিউল পরিবর্তন হলে কীভাবে জানতে পারব?",
    a: "Dashboard-এর Smart Alerts section-এ গুরুত্বপূর্ণ schedule change, route update এবং জরুরি notification দেখানো হবে।",
  },
  {
    q: "ইন্টারনেট কানেকশন দুর্বল থাকলে কি অ্যাপটি কাজ করবে?",
    a: "দুর্বল connection-এর ক্ষেত্রেও lightweight data ব্যবহার করে dashboard-এর গুরুত্বপূর্ণ তথ্য দেখানোর জন্য system design করা হয়েছে।",
  },
  {
    q: "ভুল স্টপেজে নামলে বা বাসে কোনো জিনিস ফেলে গেলে কীভাবে যোগাযোগ করব?",
    a: "Support & Emergency section থেকে সংশ্লিষ্ট বাসের contact information এবং bus ID ব্যবহার করে যোগাযোগ করা যাবে।",
  },
  {
    q: "আমি কি আমার নির্দিষ্ট বাস বা রুট Favorite হিসেবে রাখতে পারি?",
    a: "হ্যাঁ। ভবিষ্যতে Favorite Route feature ব্যবহার করে নিয়মিত ব্যবহার করা বাস বা route দ্রুত access করা যাবে।",
  },
  {
    q: "ক্যাম্পাসের বাইরের কোনো রুটের বাসও কি ট্র্যাক করা যাবে?",
    a: "আপাতত বিশ্ববিদ্যালয়ের নিজস্ব এবং অনুমোদিত shuttle route-গুলো system-এর আওতায় থাকবে।",
  },
  {
    q: "এই অ্যাপ ব্যবহার করলে ফোনের ব্যাটারি কি বেশি খরচ হবে?",
    a: "System architecture এমনভাবে তৈরি করা হয়েছে যাতে unnecessary GPS usage কমিয়ে lightweight live-data update দেওয়া যায়।",
  },
];

const reviews = [
  {
    name: "Student User",
    role: "HSTU Student",
    review:
      "বাস কখন আসবে সেটা নিয়ে আর অনুমান করতে হয় না। Live tracking feature-টা অনেক useful.",
    rating: 5,
  },
  {
    name: "Campus User",
    role: "Regular Bus User",
    review:
      "Dashboard-এর route status এবং ETA একসাথে দেখতে পারাটা daily transportation অনেক সহজ করেছে।",
    rating: 5,
  },
  {
    name: "University Student",
    role: "Regular Commuter",
    review:
      "Simple interface, live information এবং notification system—সবকিছু এক জায়গায় পাওয়া যায়।",
    rating: 4,
  },
];

const Home = () => {
   const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState(null);
  const [search, setSearch] = useState("");
  const [trackMessage, setTrackMessage] = useState("");

  const handleTrack = () => {
    const value = search.trim();

    if (!value) {
      setTrackMessage("প্রথমে বাস নম্বর অথবা স্টপেজের নাম লিখুন।");
      return;
    }

    setTrackMessage(`"${value}" এর জন্য tracking search করা হচ্ছে...`);
  };

  const getFeatureClasses = (color) => {
    const classes = {
      blue: {
        wrapper:
          "border-blue-500/20 bg-blue-500/10 text-blue-400",
        title: "group-hover:text-blue-400",
        button: "text-blue-400",
      },
      amber: {
        wrapper:
          "border-amber-500/20 bg-amber-500/10 text-amber-400",
        title: "group-hover:text-amber-400",
        button: "text-amber-400",
      },
      purple: {
        wrapper:
          "border-purple-500/20 bg-purple-500/10 text-purple-400",
        title: "group-hover:text-purple-400",
        button: "text-purple-400",
      },
    };

    return classes[color] || classes.blue;
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 font-sans text-slate-100 antialiased">

      {/* =====================================================
          1. HERO SECTION
      ===================================================== */}
      <section className="relative isolate min-h-[calc(100vh-76px)] overflow-hidden bg-slate-950">

        {/* Background */}
        <div className="absolute inset-0 -z-30">
          <img
            src={herobannar}
            alt="UniTransit Live campus transportation"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />

        <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-slate-950 to-transparent" />

        {/* Glow */}
        <div className="pointer-events-none absolute left-[30%] top-[20%] -z-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />

        {/* Content */}
        <div className="mx-auto flex min-h-[calc(100vh-76px)] w-full max-w-7xl items-center px-5 py-20 sm:px-6 md:px-8 lg:px-12">

          <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12">

            {/* LEFT */}
            <div className="lg:col-span-7">

              {/* Live badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>

                <span className="text-[10px] font-bold tracking-wide text-emerald-400 sm:text-xs">
                  LIVE CAMPUS TRANSPORTATION
                </span>
              </div>

              {/* Heading */}
              <h1 className="max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]">
                Never Miss Your

                <span className="mt-2 block bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  Campus Ride Again.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-7 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base md:text-lg">
                রিয়েল-টাইম বিশ্ববিদ্যালয় বাস ট্র্যাকিং এখন আপনার হাতের
                মুঠোয়। বাসের বর্তমান অবস্থান, রুট এবং আনুমানিক পৌঁছানোর
                সময়{" "}
                <span className="font-semibold text-white">
                  এক নজরেই দেখুন।
                </span>
              </p>

              {/* Search */}
              <div className="mt-8 max-w-2xl">

                <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/75 p-2 shadow-2xl backdrop-blur-xl sm:flex-row">

                  <div className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 sm:px-4">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                      <svg
                        className="h-5 w-5"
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
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Find your bus
                      </p>

                      <input
                        type="text"
                        value={search}
                        onChange={(e) => {
                          setSearch(e.target.value);
                          setTrackMessage("");
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleTrack();
                          }
                        }}
                        placeholder="বাস নম্বর বা স্টপেজের নাম..."
                        className="w-full border-none bg-transparent p-0 text-sm font-medium text-white outline-none placeholder:text-slate-500 focus:ring-0"
                      />
                    </div>
                  </div>

                 <button
  type="button"
  onClick={() => navigate("/track")}
  className="group/btn flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/30 active:translate-y-0"
>
  Track Now

  <svg
    className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 12h14m-6-6 6 6-6 6"
    />
  </svg>
</button>




                </div>

                {trackMessage && (
                  <p className="mt-3 text-xs font-medium text-blue-400">
                    {trackMessage}
                  </p>
                )}
              </div>

              {/* Stats */}
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-950 bg-blue-600 text-[10px] font-bold">
                      U1
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-950 bg-indigo-600 text-[10px] font-bold">
                      U2
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-950 bg-purple-600 text-[10px] font-bold">
                      U3
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-white">
                      12,000+
                    </p>
                    <p className="text-xs text-slate-500">
                      Active Students
                    </p>
                  </div>
                </div>

                <div className="hidden h-8 w-px bg-slate-800 sm:block" />

                <div>
                  <p className="flex items-center gap-2 text-sm font-bold text-white">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                    24+
                  </p>
                  <p className="text-xs text-slate-500">
                    Live Buses
                  </p>
                </div>

                <div className="hidden h-8 w-px bg-slate-800 sm:block" />

                <div>
                  <p className="text-sm font-bold text-white">
                    Real-time
                  </p>
                  <p className="text-xs text-slate-500">
                    GPS Tracking
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT LIVE CARD */}
            <div className="hidden lg:col-span-5 lg:block">

              <div className="relative mx-auto max-w-sm">

                <div className="absolute -inset-6 rounded-[32px] bg-blue-500/10 blur-3xl" />

                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/75 p-5 shadow-2xl backdrop-blur-xl">

                  {/* Header */}
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        Live System
                      </p>
                      <h3 className="mt-1 text-base font-bold text-white">
                        Bus Tracking
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      <span className="text-[10px] font-bold text-emerald-400">
                        LIVE
                      </span>
                    </div>
                  </div>

                  {/* Fake Map */}
                  <div className="relative h-52 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

                    <div className="absolute inset-0 opacity-[0.06]">
                      <div className="h-full w-full bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:24px_24px]" />
                    </div>

                    <svg
                      className="absolute inset-0 h-full w-full"
                      viewBox="0 0 400 220"
                      fill="none"
                    >
                      <path
                        d="M35 175 C90 155 75 95 145 105 C220 115 190 55 275 70 C320 78 315 125 365 95"
                        stroke="currentColor"
                        className="text-blue-500/40"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="8 7"
                      />
                    </svg>

                    {/* Start */}
                    <div className="absolute left-[8%] top-[72%] h-3 w-3 rounded-full border-2 border-slate-950 bg-slate-400" />

                    {/* Bus */}
                    <div className="absolute left-[48%] top-[42%]">
                      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30">

                        <svg
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 17h14M6 17V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10M8 17a2 2 0 1 1-4 0m12 0a2 2 0 1 1 4 0M8 9h8"
                          />
                        </svg>

                        <span className="absolute -inset-2 -z-10 animate-ping rounded-xl bg-blue-500/20" />
                      </div>

                      <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-[9px] font-bold text-blue-400">
                        BUS-08
                      </div>
                    </div>

                    {/* Destination */}
                    <div className="absolute right-[8%] top-[38%]">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400">
                        <svg
                          className="h-3.5 w-3.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Bus Information */}
                  <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                    <div className="flex items-center justify-between gap-3">

                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-xl">
                          🚌
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-white">
                            Campus Shuttle 08
                          </p>
                          <p className="truncate text-[11px] text-slate-500">
                            Central Library → Main Gate
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-lg font-black text-emerald-400">
                          4 min
                        </p>
                        <p className="text-[9px] font-bold uppercase text-slate-500">
                          ETA
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-slate-900/70 p-3 text-center">
                      <p className="text-sm font-black text-white">28</p>
                      <p className="mt-0.5 text-[9px] text-slate-500">
                        km/h
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-900/70 p-3 text-center">
                      <p className="text-sm font-black text-white">2.4</p>
                      <p className="mt-0.5 text-[9px] text-slate-500">
                        km away
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-900/70 p-3 text-center">
                      <p className="text-sm font-black text-white">85%</p>
                      <p className="mt-0.5 text-[9px] text-slate-500">
                        capacity
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500">
            Explore
          </span>

          <div className="flex h-8 w-5 justify-center rounded-full border border-slate-700 p-1">
            <span className="h-1.5 w-1 animate-bounce rounded-full bg-slate-500" />
          </div>
        </div>
      </section>

      {/* =====================================================
          2. LIVE DASHBOARD
      ===================================================== */}
      <section className="border-y border-slate-900/60 bg-slate-900/20 py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-12">

          {/* Header */}
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

            <div>
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
                Live System Status
              </span>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl md:text-4xl">
                রিয়েল-টাইম ড্যাশবোর্ড ওভারভিউ
              </h2>
            </div>

            <div className="flex w-fit items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-2.5">
              <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />

              <span className="text-xs font-bold text-emerald-400">
                সকল রুট স্বাভাবিকভাবে সচল
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

            {/* Routes */}
            <div className="flex flex-col gap-5 lg:col-span-4">

              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 shadow-xl backdrop-blur-md sm:p-6">

                <div className="mb-5 flex items-center justify-between border-b border-slate-800/60 pb-3">

                  <h3 className="flex items-center gap-2.5 text-base font-black text-white">
                    <svg
                      className="h-5 w-5 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 4ll-6-3"
                      />
                    </svg>
                    চলতি রুটসমূহ
                  </h3>

                  <span className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-400">
                    3 Routes
                  </span>
                </div>

                <div className="space-y-3.5">
                  {routes.map((route) => (
                    <div
                      key={route.name}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-4 transition hover:scale-[1.01] ${
                        route.tone === "blue"
                          ? "border-blue-500/30 bg-blue-500/5"
                          : route.tone === "amber"
                          ? "border-amber-500/30 bg-amber-500/5"
                          : "border-slate-700 bg-slate-800/40"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="text-lg">🚌</span>

                        <span className="truncate text-sm font-bold text-slate-200">
                          {route.name}
                        </span>
                      </div>

                      <span
                        className={`shrink-0 rounded-lg bg-slate-950/80 px-2.5 py-1.5 text-[10px] font-black ${
                          route.status === "inactive"
                            ? "text-slate-500"
                            : route.tone === "amber"
                            ? "text-amber-400"
                            : "text-blue-400"
                        }`}
                      >
                        {route.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notification */}
              <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-blue-950/30 p-5 shadow-xl backdrop-blur-md sm:p-6">

                <div className="flex gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-xl shadow-lg">
                    🔔
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      স্মার্ট পুশ নোটিফিকেশন
                    </h4>

                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      আপনার প্রিয় বাস স্টপেজ save করে রাখুন এবং বাস আসার
                      পূর্বে notification পান।
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950 py-2.5 text-xs font-bold text-blue-400 transition hover:border-blue-500/30 hover:bg-slate-900"
                >
                  নোটিফিকেশন অন করুন
                  <span className="h-1.5 w-1.5 animate-ping rounded-full bg-blue-400" />
                </button>
              </div>
            </div>

            {/* Live Map */}
            <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/80 shadow-2xl lg:col-span-8 lg:min-h-[500px]">

              {/* Grid */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
                <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px]" />
              </div>

              {/* Header */}
              <div className="absolute left-5 right-5 top-5 z-20 flex items-center justify-between">
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/90 px-3 py-1.5 shadow-md backdrop-blur-sm">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Live Map Tracking
                  </span>
                </div>

                <div className="h-2 w-2 rounded-full bg-blue-500 shadow-lg shadow-blue-400" />
              </div>

              {/* Route */}
              <svg
                className="absolute inset-0 h-full w-full opacity-30"
                viewBox="0 0 800 500"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M100 390 Q220 200 380 280 T650 120"
                  stroke="#3b82f6"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="10 8"
                />
              </svg>

              {/* Bus */}
              <div className="absolute left-[42%] top-[45%] flex flex-col items-center">

                <div className="relative rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 p-3 text-white shadow-xl shadow-blue-500/30 ring-4 ring-blue-500/10">

                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 011 1v2a1 1 0 01-1 1m0-4h3m-3 4h3"
                    />
                  </svg>

                  <div className="absolute -inset-2 -z-10 animate-ping rounded-xl bg-blue-500/20" />
                </div>

                <div className="mt-2.5 rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 shadow-xl">
                  <span className="text-[9px] font-black tracking-wider text-blue-400 sm:text-[10px]">
                    BUS-০৮২ • ON-TIME
                  </span>
                </div>
              </div>

              {/* Stop */}
              <div className="absolute bottom-[22%] right-[18%] flex flex-col items-center">

                <div className="rounded-full border border-slate-800 bg-slate-900 p-2 text-amber-400 shadow-md ring-4 ring-amber-500/5">
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                <div className="mt-2 whitespace-nowrap rounded-lg border border-slate-800/80 bg-slate-900/90 px-2.5 py-1 shadow-md">
                  <span className="text-[9px] font-bold text-slate-300 sm:text-[10px]">
                    সেন্ট্রাল লাইব্রেরি
                  </span>
                </div>
              </div>

              {/* Legend */}
              <div className="absolute bottom-5 left-5 rounded-xl border border-slate-800 bg-slate-900/90 p-3 shadow-xl backdrop-blur-md">
                <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold text-slate-400 sm:gap-5 sm:text-[11px]">

                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
                    <span>চলমান বাস</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-amber-500" />
                    <span>স্টপেজ</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          3. FEATURES
      ===================================================== */}
      <section className="relative overflow-hidden border-t border-slate-900 bg-slate-950 py-20 sm:py-24">

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-12">

          <div className="mb-14 text-center">

            <span className="inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
              System Architecture
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
              নির্ভরযোগ্যতা ও কার্যকারিতার দারুণ সমন্বয়
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              GPS data, real-time communication এবং intelligent analytics
              ব্যবহার করে UniTransit Live একটি smarter campus transportation
              experience তৈরি করে।
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {features.map((feature) => {
              const classes = getFeatureClasses(feature.color);

              return (
                <div
                  key={feature.title}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-900/40 p-6 shadow-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-700 hover:bg-slate-900/70"
                >

                  <div>
                    <div
                      className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-500 group-hover:scale-110 ${classes.wrapper}`}
                    >
                      {feature.icon}
                    </div>

                    <h3
                      className={`mb-3 text-xl font-bold tracking-tight text-white transition-colors ${classes.title}`}
                    >
                      {feature.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-400">
                      {feature.description}
                    </p>
                  </div>

                  <div
                    className={`mt-7 flex items-center justify-between border-t border-slate-800 pt-5 text-xs font-bold ${classes.button}`}
                  >
                    বিস্তারিত জানুন

                    <svg
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          4. LIVE ANALYTICS
      ===================================================== */}
      <section className="border-t border-slate-900/60 bg-slate-900/20 py-20">

        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-12">

          <div className="mb-12">

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-purple-400">
              Live Insights
            </span>

            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              স্মার্ট ক্রাউড এবং লাইভ এনালিটিক্স
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
              স্টপেজে দাঁড়িয়ে বাসের crowd, seat availability এবং system
              impact সম্পর্কে আগেই ধারণা নিন।
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {/* Seat */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl">

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-slate-200">
                  শাটল-০১ সিট এভেইলেবিলিটি
                </span>

                <span className="shrink-0 rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-400">
                  ৮৫% বুকড
                </span>
              </div>

              <div className="my-6 grid grid-cols-5 gap-2">
                {Array.from({ length: 10 }).map((_, index) => (
                  <div
                    key={index}
                    className={`flex h-7 items-center justify-center rounded-md text-[10px] font-bold ${
                      index < 8
                        ? "border border-slate-700/50 bg-slate-800 text-slate-600"
                        : "animate-pulse border border-emerald-500/30 bg-emerald-500/20 text-emerald-400"
                    }`}
                  >
                    {index < 8 ? "X" : "L"}
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                সবুজ চিহ্নিত{" "}
                <span className="font-bold text-emerald-400">
                  L (Live)
                </span>{" "}
                সিটগুলো এখনও খালি আছে।
              </p>
            </div>

            {/* Crowd */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl">

              <span className="block text-sm font-bold text-slate-200">
                লাইভ স্টেশন ভিড় ট্র্যাকার
              </span>

              <div className="my-6 space-y-5">

                <div>
                  <div className="mb-1 flex justify-between text-xs text-slate-400">
                    <span>মেইন গেট স্টপ</span>
                    <span className="text-amber-400">
                      মাঝারি ভিড়
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[65%] rounded-full bg-amber-500" />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs text-slate-400">
                    <span>বিজ্ঞান অনুষদ</span>
                    <span className="text-emerald-400">
                      খালি
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[20%] rounded-full bg-emerald-500" />
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                AI এবং live system data-এর ভিত্তিতে station crowd information।
              </p>
            </div>

            {/* Green Campus */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl">

              <div>
                <span className="block text-sm font-bold text-slate-200">
                  গ্রিন ক্যাম্পাস ইমপ্যাক্ট
                </span>

                <span className="mt-1 block text-xs text-slate-400">
                  ব্যক্তিগত যানবাহন কমিয়ে shuttle ব্যবহারের অবদান
                </span>
              </div>

              <div className="my-5">
                <span className="text-3xl font-black text-emerald-400">
                  ৪,৮২০ কেজি
                </span>

                <span className="mt-1 block text-xs text-slate-500">
                  CO₂ নির্গমন হ্রাস
                </span>
              </div>

              <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-3 text-center text-[11px] font-bold text-emerald-400">
                🌱 আপনিও Green Campus-এর অংশ হোন
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          5. REVIEWS
      ===================================================== */}
      <section className="bg-slate-950 py-20 sm:py-24">

        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8 lg:px-12">

          <div className="mb-12 text-center">

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
              User Reviews
            </span>

            <h2 className="mt-3 text-3xl font-black text-white">
              ব্যবহারকারীরা কী বলছেন
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
              UniTransit Live ব্যবহার করে campus transportation experience
              আরও সহজ হয়েছে।
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {reviews.map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl transition hover:-translate-y-1 hover:border-slate-700"
              >

                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={
                        index < review.rating
                          ? "text-amber-400"
                          : "text-slate-700"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>

                <p className="text-sm leading-7 text-slate-300">
                  "{review.review}"
                </p>

                <div className="mt-6 border-t border-slate-800 pt-5">
                  <p className="text-sm font-bold text-white">
                    {review.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {review.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          6. PROMO SECTION
      ===================================================== */}
      <section className="px-5 py-10 sm:px-6 md:px-8 lg:px-12">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-slate-950 p-6 shadow-2xl sm:p-8">

          <div className="pointer-events-none absolute -right-20 -top-40 h-[350px] w-[350px] rounded-full bg-indigo-500/10 blur-[80px]" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row">

            <div className="max-w-xl text-center md:text-left">

              <span className="inline-block rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-950">
                Campus Partner Offer
              </span>

              <h3 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                বাস ট্র্যাকিং এর সাথে পান{" "}
                <span className="text-amber-400">
                  ২০% ফ্ল্যাট ডিসকাউন্ট!
                </span>
              </h3>

              <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                UniTransit Live-এর registered ID দেখালে campus cafeteria
                এবং bookstore থেকে selected items-এ বিশেষ discount পাওয়া যাবে।
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

              <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 px-5 py-3 text-center backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Promo Code
                </p>

                <p className="mt-0.5 text-base font-black tracking-wide text-blue-400">
                  CAMPUSRIDE20
                </p>
              </div>

              <button
                type="button"
                className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:opacity-90 active:scale-[0.98]"
              >
                Claim Discount
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          7. FAQ
      ===================================================== */}
      <section className="border-t border-slate-900 bg-slate-900/20 py-20">

        <div className="mx-auto max-w-4xl px-5 sm:px-6">

          <div className="mb-12 text-center">

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-500">
              FAQ
            </span>

            <h2 className="mt-3 text-3xl font-black text-white">
              সাধারণ জিজ্ঞাসা
            </h2>
          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => {

              const isOpen = activeFaq === index;

              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40"
                >

                  <button
                    type="button"
                    onClick={() =>
                      setActiveFaq(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-5 p-5 text-left text-sm font-bold text-slate-200 transition hover:bg-slate-900/70 sm:text-base"
                  >
                    <span>{faq.q}</span>

                    <svg
                      className={`h-5 w-5 shrink-0 text-blue-500 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-800 bg-slate-950/30 px-5 pb-5 pt-4 text-xs leading-6 text-slate-400 sm:text-sm">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          8. MOBILE APP
      ===================================================== */}
      <section className="relative overflow-hidden border-t border-slate-900 bg-gradient-to-b from-slate-950 to-indigo-950/20 py-20 sm:py-24">

        <div className="pointer-events-none absolute inset-0 opacity-10">

          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-500 blur-[120px]" />

          <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-purple-500 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-14 px-5 sm:px-6 md:px-8 lg:flex-row lg:px-12">

          {/* Text */}
          <div className="w-full lg:w-1/2">

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
              Mobile Ready
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
              আপনার ক্যাম্পাসের যাতায়াত হোক পকেট-সাইজড।
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              সবচেয়ে দ্রুত ও smooth experience-এর জন্য ব্যবহার করুন
              UniTransit Live mobile app। Live route, notification এবং
              transportation information এক জায়গায় পান।
            </p>

            {/* App buttons */}
            <div className="mt-7 flex flex-wrap gap-4">

              <button
                type="button"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3 shadow-md transition hover:bg-slate-800"
              >
                <span className="text-2xl">🍏</span>

                <div className="text-left">
                  <p className="text-[10px] uppercase text-slate-400">
                    Download on
                  </p>

                  <p className="text-sm font-bold text-white">
                    App Store
                  </p>
                </div>
              </button>

              <button
                type="button"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3 shadow-md transition hover:bg-slate-800"
              >
                <span className="text-2xl">🤖</span>

                <div className="text-left">
                  <p className="text-[10px] uppercase text-slate-400">
                    Get it on
                  </p>

                  <p className="text-sm font-bold text-white">
                    Google Play
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="flex w-full justify-center lg:w-1/2 lg:justify-end">

            <div className="relative w-[260px] sm:w-[290px]">

              <div className="rounded-[42px] border-[8px] border-slate-800 bg-slate-950 p-3 shadow-2xl shadow-indigo-500/10">

                {/* Status */}
                <div className="flex h-6 items-center justify-between rounded-t-3xl bg-blue-600 px-5 text-white">
                  <span className="text-[9px] font-bold">
                    12:45 PM
                  </span>

                  <div className="flex items-center gap-1.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-white" />
                    <div className="h-2 w-3 rounded-sm bg-white/30" />
                  </div>
                </div>

                {/* Screen */}
                <div className="flex h-[430px] flex-col overflow-hidden rounded-b-3xl bg-slate-900/60">

                  <div className="flex-grow space-y-4 p-4">

                    <div className="flex h-28 items-center justify-center rounded-2xl border border-slate-800/50 bg-slate-950">

                      <svg
                        className="h-10 w-10 animate-pulse text-blue-500"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 4ll-6-3"
                        />
                      </svg>
                    </div>

                    <div className="space-y-2">
                      <div className="h-3.5 w-3/4 rounded bg-blue-500/20" />
                      <div className="h-2.5 w-1/2 rounded bg-slate-800" />
                    </div>

                    <div className="space-y-2.5 pt-2">

                      <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/10 p-2.5">
                        <span>🚌</span>
                        <span className="text-[11px] font-bold text-blue-400">
                          রুট এ - চলমান
                        </span>
                      </div>

                      <div className="flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 p-2.5">
                        <span>🚌</span>
                        <span className="text-[11px] font-bold text-amber-400">
                          রুট বি - বিরতি
                        </span>
                      </div>

                    </div>
                  </div>

                  {/* Nav */}
                  <div className="flex justify-around border-t border-slate-800/60 bg-slate-950 p-3">
                    <span className="text-sm text-blue-500">
                      🧭
                    </span>

                    <span className="text-sm text-slate-500">
                      🚏
                    </span>

                    <span className="text-sm text-slate-500">
                      👤
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="border-t border-slate-900 bg-slate-950 px-5 py-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

          <div>
            <p className="text-sm font-black text-white">
              UniTransit <span className="text-blue-500">Live</span>
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Smart Campus Transportation System
            </p>
          </div>

          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} UniTransit Live. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Home;