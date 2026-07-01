import React from "react";
import logo from "../../../assets/hstulogo.png"

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900/60 relative overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] rounded-full bg-blue-500/5 blur-[80px] pointer-events-none"></div>
      
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 lg:gap-12">
          
          {/* Brand & Info Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="text-xl"><img src={logo} className="h10 w-10 rounded"  alt="" /></span>
              <span className="text-lg font-black tracking-wider text-white">
                UniTransit<span className="text-[#BC0010]"> Live</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              শিক্ষার্থীদের জন্য তৈরি রিয়েল-টাইম স্মার্ট শাটল ট্র্যাকিং সিস্টেম। সহজ, নির্ভুল এবং গতিশীল।
            </p>
            <div className="flex items-center gap-3 pt-2">
              {/* Social Icons Placeholder */}
              <a href="#" className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors">
                <span className="text-sm">🌐</span>
              </a>
              <a href="#" className="h-8 w-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-colors">
                <span className="text-sm">📧</span>
              </a>
            </div>
          </div>

          {/* Column 1: Services */}
          <div>
            <h6 className="text-xs font-bold uppercase tracking-[0.15em] text-blue-500 mb-4">
              Services
            </h6>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Live Tracking</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Route Analytics</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Smart Alerts</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Schedules</a>
              </li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div>
            <h6 className="text-xs font-bold uppercase tracking-[0.15em] text-blue-500 mb-4">
              Company
            </h6>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Contact Info</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Tech Stack</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">FAQs</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h6 className="text-xs font-bold uppercase tracking-[0.15em] text-blue-500 mb-4">
              Legal
            </h6>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Terms of Use</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200 block">Cookie Policy</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Area */}
        <div className="mt-12 pt-8 border-t border-slate-900/60 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[11px] text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} CampusBus Tracker. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with 💙 for Students
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;