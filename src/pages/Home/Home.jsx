import { useEffect } from "react";

const features = [
  {
    icon: "gps_fixed",
    title: "Live Tracking",
    description:
      "Hyper-accurate GPS positioning updated every 2 seconds. Know exactly where your bus is, down to the meter.",
    cardClass: "bg-primary-fixed text-primary",
    textClass: "text-primary",
  },
  {
    icon: "notifications_active",
    title: "Smart Alerts",
    description:
      "Receive instant notifications for delays, reroutes, or sudden closures. Stay ahead of the campus commute curve.",
    cardClass: "bg-tertiary-fixed text-tertiary",
    textClass: "text-tertiary",
  },
  {
    icon: "route",
    title: "Route Optimizer",
    description:
      "Calculate the quickest path to your lecture hall. Our AI predicts traffic patterns to suggest the best line.",
    cardClass: "bg-secondary-fixed text-on-secondary-container",
    textClass: "text-on-secondary-container",
  },
];

const routes = [
  {
    name: "Red Line",
    label: "4 min",
    tone: "border-primary bg-primary-fixed text-primary",
  },
  {
    name: "Blue Express",
    label: "12 min",
    tone: "border-tertiary bg-tertiary-fixed text-tertiary",
  },
  {
    name: "Night Loop",
    label: "Closed",
    tone: "border-secondary bg-secondary-fixed text-on-secondary-container",
  },
];

const Home = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-on-background">
      <section className="relative flex min-h-[85vh] items-center overflow-hidden pt-24">
        <div className="absolute inset-0 z-0">
          <img
            className="h-full w-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoNBzrOYBXkdilzx3_zaX1JP9k7k0TOSEmqFR_VHocdEA0M6Uzg2Izpy3HsxiQVYE7NoHXUKfOUjg1fFG4Q0B0J1fh0iaXt8AYm2pMn-1hrs1578mZIYYT0PyY7DsmsuZxYCQozXsGioEr8Y276Msdo18rWrN6sR9WrJHjAzLbAfLdqERb6vGRnp-2AIPTVZIbzz4kv8A8WajHGXdvwi10ONuHjESLiMCDlckD2fOk4YM_7K9-nSp-XP_pRTB-8i1Imx5k6uYtC072"
            alt="Campus shuttle"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent"></div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="max-w-2xl space-y-6">
            <h1 className="font-semibold leading-tight text-white md:text-[64px] md:leading-[1.1]">
              Never Miss Your <br />
              <span className="text-primary-fixed">Ride Again.</span>
            </h1>
            <p className="max-w-lg text-lg text-white/90">
              Real-time university shuttle tracking at your fingertips. Get
              precise ETAs and live route updates across the entire campus
              ecosystem.
            </p>

            <div className="flex max-w-xl flex-col gap-2 rounded-xl border border-outline-variant bg-white p-2 shadow-xl md:flex-row">
              <div className="flex flex-grow items-center gap-3 px-4">
                <span className="material-symbols-outlined text-primary">
                  search
                </span>
                <input
                  className="w-full border-none py-3 font-medium text-on-surface focus:ring-0"
                  type="text"
                  placeholder="Enter bus number or stop..."
                />
              </div>
              <button className="flex items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 font-semibold text-on-primary transition-colors hover:bg-red-700">
                Track Now
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>

            <div className="flex items-center gap-4 text-sm text-white/80">
              <div className="flex -space-x-2">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-surface-container"
                  >
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      person
                    </span>
                  </div>
                ))}
              </div>
              <span>Join 12,000+ students tracking daily</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
                Live System Status
              </span>
              <h2 className="text-3xl font-semibold text-on-background md:text-4xl">
                Real-Time Campus Dashboard
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-primary-fixed px-4 py-2">
              <div className="h-2 w-2 rounded-full bg-primary bus-pulse"></div>
              <span className="text-sm font-semibold text-primary">
                All Routes Operating Normal
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-3">
              <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4">
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-on-surface">
                  <span className="material-symbols-outlined text-[20px]">
                    directions_bus
                  </span>
                  Active Routes
                </h3>
                <div className="space-y-3">
                  {routes.map((route) => (
                    <div
                      key={route.name}
                      className={`flex items-center justify-between rounded-lg border-l-4 bg-white p-2 shadow-sm ${route.tone}`}
                    >
                      <span className="font-semibold text-on-surface">
                        {route.name}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 text-xs font-semibold ${route.tone.includes("primary") ? "bg-primary-fixed" : "bg-white/70"}`}
                      >
                        {route.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-surface-container-highest p-4 text-center">
                <span className="material-symbols-outlined text-[32px] text-primary">
                  smartphone
                </span>
                <p className="mt-2 font-semibold text-on-surface-variant">
                  Personalized Alerts
                </p>
                <p className="mb-3 text-[11px] text-on-secondary-fixed-variant">
                  Set favorite stops to receive push notifications.
                </p>
                <button className="font-semibold text-primary underline">
                  Enable Notifications
                </button>
              </div>
            </div>

            <div className="relative h-[500px] overflow-hidden rounded-2xl border border-outline-variant bg-surface-container lg:col-span-9">
              <div className="absolute inset-0 z-0 opacity-40 grayscale">
                <img
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgerxmdsgPgWvre4_7MkpKudzNru35Hzl_FKn8N2qp0whup1DjbH2fK1pdNeS0JsX5Qx2HkjUS7D3XLZ3qpc6NouoK2jsnn3MOaJ6VKAos8nYemRNmmIay5oYkksSCdJR10LlPEchVq__d5E8rUmHEZVPPxG4r6JyQ8GUk3zy7xhgL5RsyJXAWdPCrOnJlp13lqIl7eBW_lrAoxOhxgkrtjmDddBopBIJeMlDgGFqSAhVRVK-9G8bGEvh1yiw5ZjHtKf_8E24_fKyL"
                  alt="Campus map"
                />
              </div>
              <div className="absolute left-[45%] top-[30%] z-10 flex flex-col items-center animate-bounce">
                <div className="relative rounded-full bg-primary p-2 text-white shadow-lg">
                  <span className="material-symbols-outlined text-[20px]">
                    directions_bus
                  </span>
                  <div className="absolute -inset-2 rounded-full bg-primary/30 bus-pulse"></div>
                </div>
                <div className="mt-1 rounded border border-outline-variant bg-white px-2 py-1 shadow-sm">
                  <span className="text-[10px] font-bold text-primary">
                    BUS-082 (On Time)
                  </span>
                </div>
              </div>
              <div className="absolute left-[70%] top-[60%] z-10 flex flex-col items-center">
                <div className="rounded-full bg-on-secondary-container p-2 text-white shadow-lg">
                  <span className="material-symbols-outlined text-[16px]">
                    location_on
                  </span>
                </div>
                <div className="mt-1 rounded bg-white px-2 py-1 shadow-sm">
                  <span className="text-[10px] font-bold text-on-surface">
                    Main Library Stop
                  </span>
                </div>
              </div>

              <div className="glass-card absolute bottom-4 left-4 z-20 rounded-xl p-3">
                <div className="flex items-center gap-4 text-[11px] font-semibold">
                  <div className="flex items-center gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-primary"></div>{" "}
                    Moving Bus
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-on-secondary-container"></div>{" "}
                    Bus Stop
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
          <div className="mb-8 space-y-2 text-center">
            <h2 className="text-3xl font-semibold text-on-background md:text-4xl">
              Engineered for Efficiency
            </h2>
            <p className="mx-auto max-w-xl text-on-surface-variant">
              Built by students, for students. Our proprietary tracking system
              integrates multiple data points for unparalleled accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="scroll-reveal rounded-2xl border border-outline-variant bg-white p-6 shadow-sm transition-all hover:shadow-md"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${feature.cardClass}`}
                >
                  <span className="material-symbols-outlined text-[28px]">
                    {feature.icon}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-on-surface">
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-on-surface-variant">
                  {feature.description}
                </p>
                <div
                  className={`mt-6 flex items-center justify-between border-t border-surface-container-high pt-6 font-semibold ${feature.textClass}`}
                >
                  Learn more{" "}
                  <span className="material-symbols-outlined">
                    chevron_right
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-on-background py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-tertiary blur-[100px]"></div>
        </div>
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 md:flex-row md:px-8 lg:px-12">
          <div className="w-full space-y-6 md:w-1/2">
            <span className="font-semibold uppercase tracking-[0.25em] text-primary">
              Mobile Ready
            </span>
            <h2 className="text-4xl font-semibold leading-tight text-white md:text-[48px]">
              Your Campus Commute, Pocket-Sized.
            </h2>
            <p className="max-w-md text-lg text-surface-container-highest">
              Download the UniTransit Live app for the best experience.
              Featuring interactive maps, favorite stops, and live push
              notifications.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#"
                className="inline-block transition-transform hover:scale-105"
              >
                <img
                  className="h-14"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzVb6MEnJ5jm1A9xyxLTTsyh8vA1eCSGl0ijVUty4CcpmhYLUI-iRZ_WDjptgXoyB9MLT38gWGqkGRDgp_tRAO4c1PsFxR-faPSTtBiT5wUylW-7kuABX6NJJpnZKjxop2eUYW0Dey4irp5eu6GDk4MGE_j2GRerj6RhjKbhN1PGRQ6-kc5zMlnwg7oUM24cCfuIgn1vv2EA_pPbBGNzwYq4zGLJzqeS7jHy5Adva8G5qkoxoGAnctZEMzbVuEKmhMoFT3MGEVsR2X"
                  alt="App Store"
                />
              </a>
              <a
                href="#"
                className="inline-block transition-transform hover:scale-105"
              >
                <img
                  className="h-14"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAo5MRgLTvODCLyF7wfZPMJK1bkCcmKvul1ez7gFEENf6HqBHLWskFbhWKUgR7SgtbKS6Fgs4V_6aIsJ852EYkHOZYtoMw-LEI_ynI0kx6lv6cIfvTptgGrSXdLVql6RhrIrP6ddvm3t4-JulDZu3cz9BPrhRMSG3Y4Y8KceYixRr_jc_ir5sY0y4u-UT7-wQBV9SjYx9U2nnNfHDgvISWq8_oXlROlGf5CYCk2sYF9kDB3Fc2M8IFvhaITOwScKwoE5_lnexDh0k07"
                  alt="Google Play"
                />
              </a>
            </div>
          </div>

          <div className="flex w-full justify-center md:w-1/2 md:justify-end">
            <div className="relative w-64 md:w-80">
              <div className="rounded-[40px] border-8 border-surface-dim bg-background p-3 shadow-2xl">
                <div className="flex h-8 items-center justify-between rounded-t-3xl bg-primary px-6 text-white">
                  <span className="text-[10px] font-bold">12:45</span>
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-white"></span>
                    <span className="h-2 w-2 rounded-full bg-white/50"></span>
                  </div>
                </div>
                <div className="flex h-[450px] flex-col overflow-hidden bg-surface">
                  <div className="flex-grow space-y-4 p-4">
                    <div className="flex h-32 items-center justify-center rounded-xl bg-surface-container-highest">
                      <span className="material-symbols-outlined text-[48px] text-primary">
                        map
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 w-3/4 rounded bg-primary-fixed"></div>
                      <div className="h-4 w-1/2 rounded bg-surface-container"></div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 rounded-lg border border-outline-variant p-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-[12px] font-bold text-white">
                          R
                        </div>
                        <div>
                          <div className="mb-1 h-3 w-16 rounded bg-on-surface-variant"></div>
                          <div className="h-2 w-10 rounded bg-secondary-fixed"></div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 rounded-lg border border-outline-variant p-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tertiary text-[12px] font-bold text-white">
                          B
                        </div>
                        <div>
                          <div className="mb-1 h-3 w-16 rounded bg-on-surface-variant"></div>
                          <div className="h-2 w-10 rounded bg-secondary-fixed"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-around bg-surface-container-low p-4">
                    <span className="material-symbols-outlined text-primary">
                      explore
                    </span>
                    <span className="material-symbols-outlined text-on-secondary-container">
                      directions
                    </span>
                    <span className="material-symbols-outlined text-on-secondary-container">
                      person
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 -top-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-xl animate-bounce">
                <span className="material-symbols-outlined">electric_bolt</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
