import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Calendar, Clock, Bell, ExternalLink, LogOut } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function Header() {
  const { toggleSidebar, adminUser, setCurrentPage } = useAdmin();
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentDateTime.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const formattedTime = currentDateTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <header className="h-16 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
      
      {/* Left: Mobile Menu Toggle + Live Date & Time Display */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 hover:text-black hover:bg-slate-100 lg:hidden cursor-pointer transition-colors"
          aria-label="Toggle Menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Live Date & Time Badge (Replaced Search Bar) */}
        <div className="flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-700 shadow-2xs">
          <div className="flex items-center gap-1.5 font-semibold text-slate-800">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[11px] sm:text-xs">{formattedDate}</span>
          </div>

          <span className="text-slate-300 font-light">|</span>

          <div className="flex items-center gap-1.5 text-slate-900 font-bold font-mono">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[11px] sm:text-xs tracking-tight">{formattedTime}</span>
          </div>
        </div>
      </div>

      {/* Right: Portfolio Link, Notifications & User Card */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Live Portfolio Link */}
        <a
          href="http://localhost:3000"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-xs font-semibold text-slate-700 transition-colors"
        >
          <span>Live Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </a>

        {/* Notification Bell */}
        <button
          className="relative p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-700 hover:text-black shadow-2xs transition-all cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-slate-900"></span>
        </button>

        {/* User Profile Badge */}
        <Link
          to="/profile"
          className="flex items-center gap-2 pl-1 py-1 pr-2.5 rounded-xl bg-slate-50/80 hover:bg-slate-100/90 border border-slate-200/90 shadow-2xs transition-all cursor-pointer text-left"
          title="Go to Profile"
        >
          <img
            src={adminUser?.avatar || '/avatar.png'}
            alt="Shiva Vishwakarma"
            className="w-7 h-7 rounded-full object-cover border border-slate-200 shadow-xs"
            onError={(e) => {
              e.currentTarget.src = '/logo.png';
            }}
          />
          <div className="text-left hidden sm:block">
            <p className="text-xs font-bold text-slate-900 leading-tight">
              {adminUser?.name || 'Shiva Vishwakarma'}
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              {adminUser?.role || 'Admin'}
            </p>
          </div>
        </Link>
      </div>

    </header>
  );
}
