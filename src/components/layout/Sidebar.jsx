import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Code2,
  Laptop,
  Quote,
  Mail,
  FileText,
  User,
  LogOut,
  X,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function Sidebar() {
  const location = useLocation();
  const { isSidebarOpen, setIsSidebarOpen, logout } = useAdmin();

  const navItems = [
    { id: 'dashboard', path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'skills', path: '/skills', label: 'Skills', icon: Code2 },
    { id: 'projects', path: '/projects', label: 'Projects', icon: Laptop },
    { id: 'testimonials', path: '/testimonials', label: 'Testimonials', icon: Quote },
    { id: 'enquiries', path: '/enquiries', label: 'Enquiries', icon: Mail },
    { id: 'cv_manager', path: '/cv-manager', label: 'CV Manager', icon: FileText },
    { id: 'profile', path: '/profile', label: 'Profile', icon: User },
    { id: 'logout', label: 'Logout', icon: LogOut, isAction: true },
  ];

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-60 bg-white border-r border-slate-200/80 transition-transform duration-300 flex flex-col justify-between ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex-1 flex flex-col overflow-y-auto">
          {/* Top: Logo & Title */}
          <div className="pt-6 pb-4 px-5 text-center relative border-b border-slate-100">
            {/* Mobile Close Button */}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 lg:hidden cursor-pointer"
              aria-label="Close Sidebar"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Public Logo Clickable to Dashboard */}
            <Link
              to="/"
              onClick={handleLinkClick}
              className="flex items-center justify-center mb-2.5 cursor-pointer"
              title="Dashboard"
            >
              <img
                src="/logo.png"
                alt="SV Logo"
                className="w-26 sm:w-28 h-auto object-contain drop-shadow-xs"
              />
            </Link>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              
              if (item.isAction && item.id === 'logout') {
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      logout();
                      handleLinkClick();
                    }}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all cursor-pointer text-left"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              }

              // Calculate active state
              const isActive =
                item.path === '/'
                  ? location.pathname === '/' || location.pathname === '/dashboard'
                  : location.pathname === item.path ||
                    location.pathname.startsWith(item.path + '/');

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={handleLinkClick}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-black text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Panel Branding */}
        <div className="p-3.5 text-center border-t border-slate-100 bg-slate-50/60">
          <p className="text-[11px] font-semibold text-slate-500">
            Portfolio Admin Panel
          </p>
          <p className="text-[10px] text-slate-400 font-medium">
            v1.0.0
          </p>
        </div>
      </aside>
    </>
  );
}
