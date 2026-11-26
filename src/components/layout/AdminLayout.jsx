import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f1f3f7] text-slate-900 flex relative overflow-x-hidden selection:bg-slate-200">
      {/* Soft Claymorphic Ambient Wave Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-25 bg-cover bg-center"
        style={{ backgroundImage: `url('/hero-light-bg.jpg')` }}
      />

      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-60 flex flex-col min-h-screen relative">
        <Header />
        
        <main className="flex-1 px-4 sm:px-6 pt-5 sm:pt-6 pb-8 w-full max-w-[1500px] mx-auto">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
