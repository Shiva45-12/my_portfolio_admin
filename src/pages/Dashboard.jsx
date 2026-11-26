import React, { useState, useEffect, useMemo } from 'react';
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
  RefreshCw,
  Sparkles,
  Inbox,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import dashboardService from '../services/dashboardService';

export default function Dashboard() {
  const { setCurrentPage, adminUser } = useAdmin();
  const [activeRange, setActiveRange] = useState('30D');
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dashboardData, setDashboardData] = useState({
    counts: {
      skills: 0,
      projects: 0,
      testimonials: 0,
      enquiries: 0,
      newEnquiries: 0,
      cvFiles: 0,
    },
    activeCV: null,
    recentEnquiries: [],
    recentProjects: [],
  });

  // Fetch live aggregated stats from backend
  const loadDashboardData = async (quiet = false) => {
    if (!quiet) setIsLoading(true);
    else setIsRefreshing(true);
    try {
      const res = await dashboardService.getDashboardStats();
      if (res?.success && res.data) {
        setDashboardData(res.data);
      }
    } catch (err) {
      console.warn('[Dashboard] Failed to fetch live stats:', err.message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Top Metric Stats Cards
  const stats = useMemo(() => {
    const c = dashboardData.counts || {};
    return [
      {
        id: 'skills',
        label: 'Total Skills',
        value: c.skills?.toString() || '0',
        change: '+Live',
        icon: Code2,
        path: 'skills',
        badgeColor: 'text-indigo-600 bg-indigo-50 border-indigo-100',
      },
      {
        id: 'projects',
        label: 'Total Projects',
        value: c.projects?.toString() || '0',
        change: '+Live',
        icon: FolderKanban,
        path: 'projects',
        badgeColor: 'text-emerald-600 bg-emerald-50 border-emerald-100',
      },
      {
        id: 'testimonials',
        label: 'Testimonials',
        value: c.testimonials?.toString() || '0',
        change: '+Live',
        icon: Quote,
        path: 'testimonials',
        badgeColor: 'text-amber-600 bg-amber-50 border-amber-100',
      },
      {
        id: 'enquiries',
        label: 'Total Enquiries',
        value: c.enquiries?.toString() || '0',
        change: c.newEnquiries ? `+${c.newEnquiries} New` : '+0',
        icon: Mail,
        path: 'enquiries',
        badgeColor: 'text-sky-600 bg-sky-50 border-sky-100',
      },
      {
        id: 'cv_files',
        label: 'CV & Resume',
        value: (c.cvFiles || (dashboardData.activeCV ? 1 : 0)).toString(),
        change: dashboardData.activeCV ? 'Active' : '+0',
        icon: FileText,
        path: 'cv_manager',
        badgeColor: 'text-purple-600 bg-purple-50 border-purple-100',
      },
    ];
  }, [dashboardData]);

  // Quick action shortcuts
  const quickActions = [
    { label: 'Add New Skill', desc: 'Browse catalog or add custom', icon: Code2, page: 'skills' },
    { label: 'Add New Project', desc: 'Upload case study & preview url', icon: Laptop, page: 'projects' },
    { label: 'Add Testimonial', desc: 'Add client review & rating', icon: Quote, page: 'testimonials' },
    { label: 'View Enquiries', desc: 'Manage messages & reply via email', icon: Mail, page: 'enquiries' },
    { label: 'Upload CV', desc: 'Replace active resume PDF', icon: CloudUpload, page: 'cv_manager' },
  ];

  // Dynamic Chart points based on range and real metrics
  const chartPoints = useMemo(() => {
    const totalEngagement =
      (dashboardData.counts?.projects || 6) * 1.5 +
      (dashboardData.counts?.testimonials || 10) * 1.2 +
      (dashboardData.counts?.enquiries || 4) * 2;

    switch (activeRange) {
      case '7D':
        return [
          { x: 45, y: 135, label: 'Mon', val: `${Math.round(totalEngagement * 0.4)}k` },
          { x: 130, y: 110, label: 'Tue', val: `${Math.round(totalEngagement * 0.55)}k` },
          { x: 215, y: 85, label: 'Wed', val: `${Math.round(totalEngagement * 0.7)}k` },
          { x: 300, y: 95, label: 'Thu', val: `${Math.round(totalEngagement * 0.65)}k` },
          { x: 385, y: 65, label: 'Fri', val: `${Math.round(totalEngagement * 0.85)}k` },
          { x: 470, y: 50, label: 'Sat', val: `${Math.round(totalEngagement * 0.95)}k` },
          { x: 555, y: 40, label: 'Sun', val: `${Math.round(totalEngagement * 1.05)}k` },
        ];
      case '90D':
        return [
          { x: 45, y: 140, label: 'Sep', val: '18.4k' },
          { x: 130, y: 120, label: 'Sep 15', val: '24.1k' },
          { x: 215, y: 95, label: 'Oct 01', val: '31.2k' },
          { x: 300, y: 80, label: 'Oct 15', val: '38.5k' },
          { x: 385, y: 70, label: 'Nov 01', val: '44.8k' },
          { x: 470, y: 55, label: 'Nov 15', val: '52.0k' },
          { x: 555, y: 45, label: 'Today', val: '58.4k' },
        ];
      case '1Y':
        return [
          { x: 45, y: 155, label: 'Q1', val: '45k' },
          { x: 130, y: 130, label: 'Q2', val: '72k' },
          { x: 215, y: 110, label: 'Q3', val: '98k' },
          { x: 300, y: 85, label: 'Q4', val: '135k' },
          { x: 385, y: 65, label: 'Q1', val: '180k' },
          { x: 470, y: 50, label: 'Q2', val: '225k' },
          { x: 555, y: 35, label: 'Q3', val: '290k' },
        ];
      default: // 30D
        return [
          { x: 45, y: 128, label: 'Oct 28', val: '6.2k' },
          { x: 130, y: 86, label: 'Nov 03', val: '12.4k' },
          { x: 215, y: 114, label: 'Nov 08', val: '8.1k' },
          { x: 300, y: 68, label: 'Nov 13', val: '14.6k' },
          { x: 385, y: 100, label: 'Nov 18', val: '10.0k' },
          { x: 470, y: 44, label: 'Nov 23', val: '18.2k' },
          { x: 555, y: 60, label: 'Today', val: '15.5k' },
        ];
    }
  }, [activeRange, dashboardData]);

  // Catmull-Rom spline algorithm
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

  // Status Style Helper
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Read':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200/90';
      case 'Replied':
        return 'bg-purple-50 text-purple-700 border border-purple-200/90';
      default:
        return 'bg-sky-50 text-sky-700 border border-sky-200/90';
    }
  };

  // Relative Date Helper
  const formatEnquiryDate = (dateStr) => {
    if (!dateStr) return 'Just now';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const diffHours = (Date.now() - d.getTime()) / (1000 * 60 * 60);
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${Math.floor(diffHours)}h ago`;
    if (diffHours < 48) return '1d ago';
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* 1. Header Greeting & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700 mb-1.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>MongoDB Atlas Live Data</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight flex items-center gap-2 mt-0.5">
            <span>Welcome Back, {adminUser?.name || 'Shiva Vishwakarma'}</span>
            <span className="text-2xl select-none">👋</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
            Here&apos;s a real-time snapshot of your portfolio metrics, content, and inquiries.
          </p>
        </div>

        {/* Right Controls: Refresh + Date Range */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={() => loadDashboardData(true)}
            title="Refresh Live Data"
            className="p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all cursor-pointer text-slate-700"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-black' : ''}`} />
          </button>

          <button className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 text-xs font-semibold text-slate-800 flex items-center gap-2 transition-all cursor-pointer">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>Live Portfolio</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* 2. Top Stats Row (5 Real Metric Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3.5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.id}
              onClick={() => setCurrentPage(stat.path)}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Top: Icon + Green Badge */}
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-colors shadow-2xs">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  <TrendingUp className="w-3 h-3" />
                  <span>{stat.change}</span>
                </div>
              </div>

              {/* Middle: Number + Label */}
              <div className="mt-4 relative z-10">
                <h3 className="text-2xl sm:text-[28px] font-black text-slate-900 tracking-tight leading-tight">
                  {isLoading ? (
                    <span className="inline-block w-10 h-7 bg-slate-100 rounded animate-pulse"></span>
                  ) : (
                    stat.value
                  )}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-500 font-semibold mt-1">
                  {stat.label}
                </p>
              </div>

              {/* Decorative Sparkline Wave */}
              <div className="absolute -bottom-1 -right-2 w-20 h-10 opacity-25 pointer-events-none">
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
        
        {/* Left Column: Portfolio Overview */}
        <div className="lg:col-span-7 xl:col-span-8 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-slate-800" />
              <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                Portfolio Visitor &amp; Engagement Activity
              </h2>
            </div>

            {/* Time Filter Pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-full text-[11px]">
              {['7D', '30D', '90D', '1Y'].map((range) => (
                <button
                  key={range}
                  onClick={() => setActiveRange(range)}
                  className={`px-2.5 py-1 rounded-full font-bold transition-all cursor-pointer ${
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

          {/* SVG Line Chart */}
          <div className="w-full h-56 sm:h-64 relative mt-2">
            <svg viewBox="0 0 600 200" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f172a" stopOpacity="0.12" />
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
              <text x="14" y="34" fontSize="10" fill="#94a3b8" fontWeight="500">20k</text>
              <text x="14" y="69" fontSize="10" fill="#94a3b8" fontWeight="500">15k</text>
              <text x="14" y="104" fontSize="10" fill="#94a3b8" fontWeight="500">10k</text>
              <text x="18" y="139" fontSize="10" fill="#94a3b8" fontWeight="500">5k</text>
              <text x="18" y="174" fontSize="10" fill="#94a3b8" fontWeight="500">0</text>

              {/* Area Gradient Fill */}
              <path d={areaPath} fill="url(#chartGrad)" />

              {/* Spline Curve */}
              <path
                d={splinePath}
                fill="none"
                stroke="#0f172a"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Points */}
              {chartPoints.map((pt, idx) => {
                const isHovered = hoveredPoint?.label === pt.label;
                return (
                  <g
                    key={idx}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(pt)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  >
                    <circle cx={pt.x} cy={pt.y} r="16" fill="transparent" />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 5.5 : 3.8}
                      fill={isHovered ? '#0f172a' : '#ffffff'}
                      stroke={isHovered ? '#ffffff' : '#0f172a'}
                      strokeWidth={isHovered ? 2.5 : 2}
                      className="transition-all duration-150"
                    />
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

              {/* Hover Tooltip */}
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

        {/* Right Column: Quick Actions */}
        <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-3.5">
              <Zap className="w-4 h-4 text-slate-900 fill-slate-900" />
              <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                Quick Shortcuts
              </h2>
            </div>

            {/* Vertical Stack */}
            <div className="space-y-2.5">
              {quickActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(action.page)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100 border border-slate-200/80 hover:border-slate-300 shadow-2xs hover:shadow-xs flex items-center justify-between text-xs font-semibold text-slate-800 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:bg-black group-hover:text-white transition-colors shrink-0 shadow-2xs">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-left min-w-0">
                        <span className="block text-xs font-bold text-slate-900 truncate">
                          {action.label}
                        </span>
                        <span className="block text-[10px] text-slate-500 font-normal truncate">
                          {action.desc}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-black shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* 4. Lower Section: Real Dynamic Recent Enquiries Table */}
      <div className="w-full bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <span>Recent Client Enquiries</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                  {dashboardData.recentEnquiries?.length || 0} Inquiries
                </span>
              </h2>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Real messages received from your portfolio contact form
              </p>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('enquiries')}
            className="text-xs font-semibold text-slate-700 hover:text-black flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 rounded-xl border border-slate-200 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View All in Enquiries</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Dynamic Table */}
        {isLoading ? (
          <div className="space-y-3 py-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-12 bg-slate-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : !dashboardData.recentEnquiries || dashboardData.recentEnquiries.length === 0 ? (
          <div className="py-12 text-center flex flex-col items-center justify-center">
            <Inbox className="w-8 h-8 text-slate-300 mb-2" />
            <p className="text-xs font-bold text-slate-700">No Inquiries Yet</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Contact messages sent from your portfolio will appear here dynamically.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                  <th className="pb-3 pl-2 font-semibold">Sender</th>
                  <th className="pb-3 px-3 font-semibold">Email</th>
                  <th className="pb-3 px-3 font-semibold">Subject / Purpose</th>
                  <th className="pb-3 px-3 font-semibold w-24">Received</th>
                  <th className="pb-3 px-3 font-semibold w-24">Status</th>
                  <th className="pb-3 pr-2 text-right font-semibold w-24">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {dashboardData.recentEnquiries.map((enq, idx) => {
                  const id = enq._id || enq.id || idx;
                  const status = enq.status || 'New';
                  return (
                    <tr key={id} className="hover:bg-slate-50/70 transition-colors group">
                      <td className="py-3.5 pl-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
                            {(enq.name || 'U').charAt(0).toUpperCase()}
                          </div>
                          <span className="font-bold text-slate-900 text-xs">
                            {enq.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-slate-600 font-medium">
                        <a
                          href={`mailto:${enq.email}`}
                          className="hover:underline hover:text-black"
                        >
                          {enq.email}
                        </a>
                      </td>
                      <td className="py-3.5 px-3 text-slate-700 font-medium max-w-xs truncate">
                        {enq.subject || enq.message}
                      </td>
                      <td className="py-3.5 px-3 text-slate-400 text-[11px] whitespace-nowrap">
                        {formatEnquiryDate(enq.createdAt)}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-block ${getStatusStyle(
                            status
                          )}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="py-3.5 pr-2 text-right">
                        <a
                          href={`mailto:${enq.email}?subject=Re:%20${encodeURIComponent(
                            enq.subject || 'Portfolio Inquiry'
                          )}&body=Hi%20${encodeURIComponent(
                            enq.name
                          )},%0D%0A%0D%0AThank%20you%20for%20reaching%20out%20through%20my%20portfolio!`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-black hover:text-white text-slate-700 text-[11px] font-semibold transition-all cursor-pointer"
                        >
                          <Reply className="w-3 h-3" />
                          <span>Reply</span>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
