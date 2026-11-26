import React, { useState } from 'react';
import {
  Code2,
  FolderKanban,
  Quote,
  Mail,
  FileText,
  Calendar,
  ChevronDown,
  ChevronRight,
  BarChart2,
  Zap,
  Laptop,
  CloudUpload,
  ArrowRight,
  Reply,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Dashboard() {
  const { setCurrentPage, adminUser } = useAdmin();
  const [activeRange, setActiveRange] = useState('30D');
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const stats = [
    {
      id: 'skills',
      label: 'Total Skills',
      value: '12',
      change: '+1',
      icon: Code2,
      path: 'skills',
    },
    {
      id: 'projects',
      label: 'Total Projects',
      value: '8',
      change: '+1',
      icon: FolderKanban,
      path: 'projects',
    },
    {
      id: 'testimonials',
      label: 'Testimonials',
      value: '5',
      change: '+1',
      icon: Quote,
      path: 'testimonials',
    },
    {
      id: 'enquiries',
      label: 'Total Enquiries',
      value: '24',
      change: '+4',
      icon: Mail,
      path: 'enquiries',
    },
    {
      id: 'cv_files',
      label: 'CV Files',
      value: '1',
      change: '+0',
      icon: FileText,
      path: 'cv_manager',
    },
  ];

  const recentEnquiries = [
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      subject: 'E-Commerce Website Collaboration',
      date: '2h ago',
      status: 'New',
      statusStyle: 'bg-sky-50 text-sky-600 border border-sky-200/90',
    },
    {
      id: 2,
      name: 'Priya Singh',
      email: 'priya@gmail.com',
      subject: 'MERN Stack Developer Role',
      date: '3h ago',
      status: 'Read',
      statusStyle: 'bg-emerald-50 text-emerald-600 border border-emerald-200/90',
    },
    {
      id: 3,
      name: 'Amit Kumar',
      email: 'amit@gmail.com',
      subject: 'College ERP Consultancy',
      date: '1d ago',
      status: 'Replied',
      statusStyle: 'bg-purple-50 text-purple-600 border border-purple-200/90',
    },
    {
      id: 4,
      name: 'Neha Gupta',
      email: 'neha@gmail.com',
      subject: 'Freelance Project Consultation',
      date: '1d ago',
      status: 'New',
      statusStyle: 'bg-sky-50 text-sky-600 border border-sky-200/90',
    },
    {
      id: 5,
      name: 'Sandeep Yadav',
      email: 'sandeep@gmail.com',
      subject: 'Frontend Engineering Contract',
      date: '2d ago',
      status: 'Read',
      statusStyle: 'bg-emerald-50 text-emerald-600 border border-emerald-200/90',
    },
  ];

  const quickActions = [
    { label: 'Add New Skill', desc: 'Create or update technical stack', icon: Code2, page: 'skills' },
    { label: 'Add New Project', desc: 'Upload case study & live url', icon: Laptop, page: 'projects' },
    { label: 'Add Testimonial', desc: 'Add client review & rating', icon: Quote, page: 'testimonials' },
    { label: 'View Enquiries', desc: 'Manage incoming messages', icon: Mail, page: 'enquiries' },
    { label: 'Upload CV', desc: 'Replace active resume PDF', icon: CloudUpload, page: 'cv_manager' },
  ];

  // Exact coordinates matching the Y-axis scale (0 - 20)
  // Grid lines: Y=30 (20), Y=65 (15), Y=100 (10), Y=135 (5), Y=170 (0)
  const chartPoints = [
    { x: 45, y: 128, label: 'Oct 20', val: '6.2k' },
    { x: 130, y: 86, label: 'Oct 25', val: '12.4k' },
    { x: 215, y: 114, label: 'Oct 30', val: '8.1k' },
    { x: 300, y: 68, label: 'Nov 04', val: '14.6k' },
    { x: 385, y: 100, label: 'Nov 09', val: '10.0k' },
    { x: 470, y: 44, label: 'Nov 14', val: '18.2k' },
    { x: 555, y: 79, label: 'Nov 19', val: '13.1k' },
  ];

  // Catmull-Rom spline algorithm that passes EXACTLY through every point
  const getSplinePath = (pts) => {
    if (pts.length < 2) return '';
    let path = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = i > 0 ? pts[i - 1] : pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = i < pts.length - 2 ? pts[i + 2] : p2;

      const cp1x = p1.x + (p2.x - p0.x) / 5.5;
      const cp1y = p1.y + (p2.y - p0.y) / 5.5;
      const cp2x = p2.x - (p3.x - p1.x) / 5.5;
      const cp2y = p2.y - (p3.y - p1.y) / 5.5;

      path += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x} ${p2.y}`;
    }
    return path;
  };

  const splinePath = getSplinePath(chartPoints);
  const areaPath = `${splinePath} L 555 170 L 45 170 Z`;

  return (
    <div className="space-y-5 text-left">
      
      {/* 1. Header Greeting & Date Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs sm:text-sm font-medium text-slate-500">
            Welcome Back,
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight flex items-center gap-2 mt-0.5">
            <span>{adminUser?.name || 'Shiva Vishwakarma'}</span>
            <span className="text-2xl">👋</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
            Here's whats happening with your portfolio today.
          </p>
        </div>

        {/* Date Selector Dropdown Button */}
        <div className="self-start sm:self-auto">
          <button className="px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 text-xs font-semibold text-slate-800 flex items-center gap-2 transition-all cursor-pointer">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>Last 30 Days</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* 2. Top Stats Row (5 Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3.5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.id}
              onClick={() => setCurrentPage(stat.path)}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Top: Icon + Green Badge */}
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-slate-100/90 flex items-center justify-center text-slate-800 group-hover:bg-slate-200/80 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-0.5 text-[11px] font-bold text-emerald-600">
                  <span>↑</span>
                  <span>{stat.change}</span>
                </div>
              </div>

              {/* Middle: Number + Label */}
              <div className="mt-2.5 relative z-10">
                <h3 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight leading-tight">
                  {stat.value}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                  {stat.label}
                </p>
              </div>

              {/* Decorative Sparkline Wave */}
              <div className="absolute -bottom-1 -right-2 w-20 h-10 opacity-30 pointer-events-none">
                <svg viewBox="0 0 100 40" fill="none" className="w-full h-full stroke-slate-400">
                  <path
                    d="M0 28 Q 25 8, 50 22 T 100 14"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Upper 2-Grid Section: Portfolio Overview + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Left Column: Portfolio Overview (7-8 cols) */}
        <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-slate-700" />
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                Portfolio Overview
              </h2>
            </div>

            {/* Time Filter Pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-full text-[11px]">
              {['7D', '30D', '90D', '1Y'].map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`px-2.5 py-1 rounded-full font-semibold transition-all cursor-pointer ${
                    activeRange === range
                      ? 'bg-black text-white shadow-xs'
                      : 'text-slate-500 hover:text-black'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Line Chart with Accurate Catmull-Rom Spline and Zero-Jitter Hover */}
          <div className="w-full h-56 sm:h-64 relative mt-1">
            <svg viewBox="0 0 600 200" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f172a" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid lines */}
              {[30, 65, 100, 135, 170].map((yVal, i) => (
                <line
                  key={i}
                  x1="35"
                  y1={yVal}
                  x2="575"
                  y2={yVal}
                  stroke="#f1f5f9"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
              ))}

              {/* Y Axis Labels */}
              <text x="14" y="34" fontSize="10" fill="#94a3b8" fontWeight="500">20</text>
              <text x="14" y="69" fontSize="10" fill="#94a3b8" fontWeight="500">15</text>
              <text x="14" y="104" fontSize="10" fill="#94a3b8" fontWeight="500">10</text>
              <text x="18" y="139" fontSize="10" fill="#94a3b8" fontWeight="500">5</text>
              <text x="18" y="174" fontSize="10" fill="#94a3b8" fontWeight="500">0</text>

              {/* Area Gradient Fill */}
              <path
                d={areaPath}
                fill="url(#chartGrad)"
              />

              {/* Accurate Spline Line that passes EXACTLY through all points */}
              <path
                d={splinePath}
                fill="none"
                stroke="#0f172a"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data Points with Jitter-Free Hover */}
              {chartPoints.map((pt, idx) => {
                const isHovered = hoveredPoint?.label === pt.label;
                return (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(pt)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  >
                    {/* Invisible Hitbox (32px diameter) prevents hover flickering */}
                    <circle cx={pt.x} cy={pt.y} r="16" fill="transparent" />

                    {/* Smooth Circle */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 5.5 : 3.8}
                      fill={isHovered ? '#0f172a' : '#ffffff'}
                      stroke={isHovered ? '#ffffff' : '#0f172a'}
                      strokeWidth={isHovered ? 2.5 : 2}
                      className="transition-all duration-150"
                    />

                    {/* X Axis Date Label */}
                    <text
                      x={pt.x}
                      y="188"
                      fontSize="10"
                      fill={isHovered ? '#0f172a' : '#94a3b8'}
                      fontWeight={isHovered ? 'bold' : '500'}
                      textAnchor="middle"
                      className="transition-colors duration-150"
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}

              {/* Floating Tooltip Pill (Positioned perfectly, no flickering) */}
              {hoveredPoint && (
                <g pointerEvents="none" className="transition-all duration-150">
                  <rect
                    x={hoveredPoint.x - 28}
                    y={hoveredPoint.y - 32}
                    width="56"
                    height="22"
                    rx="6"
                    fill="#0f172a"
                    className="drop-shadow-sm"
                  />
                  <polygon
                    points={`${hoveredPoint.x - 4},${hoveredPoint.y - 10} ${hoveredPoint.x + 4},${hoveredPoint.y - 10} ${hoveredPoint.x},${hoveredPoint.y - 6}`}
                    fill="#0f172a"
                  />
                  <text
                    x={hoveredPoint.x}
                    y={hoveredPoint.y - 17}
                    fontSize="10"
                    fontWeight="bold"
                    fill="#ffffff"
                    textAnchor="middle"
                  >
                    {hoveredPoint.val}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Right Column: Quick Actions (4-5 cols) */}
        <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-3.5">
              <Zap className="w-4 h-4 text-slate-900 fill-slate-900" />
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                Quick Actions
              </h2>
            </div>

            {/* Vertical Stack of Action Cards */}
            <div className="space-y-2.5">
              {quickActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(action.page)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-slate-300 shadow-2xs hover:shadow-xs flex items-center justify-between text-xs font-semibold text-slate-800 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-semibold whitespace-nowrap truncate">
                        {action.label}
                      </span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-black shrink-0 transition-colors" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* 4. Lower Section: Full Width Recent Enquiries Card */}
      <div className="w-full bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <span>Recent Enquiries</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                  {recentEnquiries.length} New
                </span>
              </h2>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Messages received via your portfolio contact form
              </p>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('enquiries')}
            className="text-xs font-semibold text-slate-700 hover:text-black flex items-center gap-1 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/80 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View All Enquiries</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Full-width Responsive Table with roomy columns */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <th className="pb-3 pl-2 font-semibold">Sender</th>
                <th className="pb-3 px-3 font-semibold">Email</th>
                <th className="pb-3 px-3 font-semibold">Subject / Purpose</th>
                <th className="pb-3 px-3 font-semibold">Received</th>
                <th className="pb-3 px-3 font-semibold">Status</th>
                <th className="pb-3 pr-2 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentEnquiries.map((enq) => (
                <tr key={enq.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 pl-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
                        {enq.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-900 text-xs">
                        {enq.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-slate-600 font-medium">
                    {enq.email}
                  </td>
                  <td className="py-3.5 px-3 text-slate-700 font-medium max-w-xs truncate">
                    {enq.subject}
                  </td>
                  <td className="py-3.5 px-3 text-slate-400 text-[11px] whitespace-nowrap">
                    {enq.date}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-block ${enq.statusStyle}`}>
                      {enq.status}
                    </span>
                  </td>
                  <td className="py-3.5 pr-2 text-right">
                    <a
                      href={`mailto:${enq.email}?subject=Re: ${encodeURIComponent(enq.subject)}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-black hover:text-white text-slate-700 text-[11px] font-semibold transition-all cursor-pointer"
                    >
                      <Reply className="w-3 h-3" />
                      <span>Reply</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
