import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Download,
  ChevronDown,
  Mail,
  Reply,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  User,
  ExternalLink,
  Search,
  RefreshCw,
  Sparkles,
  Inbox,
  Send,
  AlertCircle,
  MessageSquare,
  Check,
} from 'lucide-react';
import enquiryService from '../services/enquiryService';

export default function Enquiries() {
  const [enquiriesList, setEnquiriesList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  // Show Toast
  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3500);
  };

  // Fetch enquiries from MongoDB Atlas
  const loadEnquiries = async (quiet = false) => {
    if (!quiet) setIsLoading(true);
    try {
      const response = await enquiryService.getEnquiries();
      if (response?.data && Array.isArray(response.data)) {
        setEnquiriesList(response.data);
      } else {
        setEnquiriesList([]);
      }
    } catch (err) {
      console.warn('[Enquiries] Failed to load:', err.message);
      showToast('Failed to load enquiries from database', 'error');
      setEnquiriesList([]);
    } finally {
      if (!quiet) setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  // Filter & Search Logic
  const filteredEnquiries = useMemo(() => {
    return enquiriesList.filter((item) => {
      const matchesStatus =
        selectedStatus === 'All Status' ||
        (item.status || 'New').toLowerCase() === selectedStatus.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.email || '').toLowerCase().includes(q) ||
        (item.subject || '').toLowerCase().includes(q) ||
        (item.message || '').toLowerCase().includes(q);

      return matchesStatus && matchesSearch;
    });
  }, [enquiriesList, selectedStatus, searchQuery]);

  // Metric Stats Counters
  const stats = useMemo(() => {
    const total = enquiriesList.length;
    const unread = enquiriesList.filter((e) => (e.status || 'New') === 'New').length;
    const read = enquiriesList.filter((e) => e.status === 'Read').length;
    const replied = enquiriesList.filter((e) => e.status === 'Replied').length;
    return { total, unread, read, replied };
  }, [enquiriesList]);

  // Update Status in MongoDB
  const handleUpdateStatus = async (id, newStatus) => {
    setIsUpdatingStatus(true);
    try {
      const res = await enquiryService.updateEnquiryStatus(id, newStatus);
      if (res?.success) {
        setEnquiriesList((prev) =>
          prev.map((e) => (e._id === id || e.id === id ? { ...e, status: newStatus } : e))
        );
        if (selectedEnquiry && (selectedEnquiry._id === id || selectedEnquiry.id === id)) {
          setSelectedEnquiry((prev) => ({ ...prev, status: newStatus }));
        }
        showToast(`Status updated to "${newStatus}"`);
      } else {
        throw new Error(res?.message || 'Could not update status');
      }
    } catch (err) {
      showToast(err.message || 'Error updating status', 'error');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Delete Enquiry
  const confirmDelete = async () => {
    if (!deleteCandidate) return;
    setIsDeleting(true);
    try {
      const id = deleteCandidate._id || deleteCandidate.id;
      const res = await enquiryService.deleteEnquiry(id);
      if (res?.success) {
        setEnquiriesList((prev) => prev.filter((e) => (e._id || e.id) !== id));
        if (selectedEnquiry && (selectedEnquiry._id === id || selectedEnquiry.id === id)) {
          setSelectedEnquiry(null);
        }
        showToast('Enquiry deleted successfully');
      } else {
        throw new Error(res?.message || 'Delete failed');
      }
    } catch (err) {
      showToast(err.message || 'Error deleting enquiry', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteCandidate(null);
    }
  };

  // Re-seed Initial Enquiries
  const handleSeedEnquiries = async () => {
    if (!window.confirm('Reset/Re-seed sample enquiries into MongoDB?')) return;
    setIsLoading(true);
    try {
      const res = await enquiryService.seedEnquiries();
      if (res?.success) {
        showToast('Initial enquiries seeded successfully!');
        await loadEnquiries();
      }
    } catch (err) {
      showToast('Error seeding enquiries', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (filteredEnquiries.length === 0) {
      showToast('No enquiries to export', 'error');
      return;
    }
    const headers = 'ID,Name,Email,Subject,Message,Date,Status\n';
    const rows = filteredEnquiries
      .map((e, idx) => {
        const id = e._id || e.id || idx + 1;
        const name = (e.name || '').replace(/"/g, '""');
        const email = (e.email || '').replace(/"/g, '""');
        const subject = (e.subject || 'Portfolio Inquiry').replace(/"/g, '""');
        const message = (e.message || '').replace(/"/g, '""');
        const date = e.createdAt ? new Date(e.createdAt).toLocaleString('en-IN') : 'Recent';
        const status = e.status || 'New';
        return `"${id}","${name}","${email}","${subject}","${message}","${date}","${status}"`;
      })
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `portfolio_enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported enquiries to CSV!');
  };

  // Status Badge Helper
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Read':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-200/90';
      case 'Replied':
        return 'bg-purple-50 text-purple-700 border border-purple-200/90';
      default:
        return 'bg-sky-50 text-sky-700 border border-sky-200/90';
    }
  };

  // Date Formatter Helper
  const formatDate = (dateStr) => {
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
      {/* Toast Notification */}
      {notification.show && (
        <div className="fixed bottom-6 right-6 z-[10000] animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div
            className={`px-4 py-3 rounded-2xl shadow-xl border flex items-center gap-2.5 text-xs font-semibold ${
              notification.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-zinc-900 border-zinc-800 text-white'
            }`}
          >
            {notification.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{notification.message}</span>
          </div>
        </div>
      )}

      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700 mb-1.5 shadow-2xs">
            <Inbox className="w-3.5 h-3.5 text-indigo-600" />
            <span>MongoDB Atlas Dynamic Enquiries</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight">
            Client Inquiries &amp; Messages
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
            Manage contact form submissions, inquiries, and reply directly via email.
          </p>
        </div>

        {/* Right Controls: Refresh, Export, Seed */}
        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          <button
            onClick={() => loadEnquiries(false)}
            title="Refresh from MongoDB Atlas"
            className="p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-800 shadow-2xs hover:shadow-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-600" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleSeedEnquiries}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Seed Samples</span>
          </button>
        </div>
      </div>

      {/* 2. Live Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Enquiries</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-slate-900">{stats.total}</span>
            <span className="text-xs text-slate-400 font-medium">All time</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">New (Unread)</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-sky-600">{stats.unread}</span>
            <span className="text-xs text-sky-500 font-medium">Requires action</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">Read</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-emerald-600">{stats.read}</span>
            <span className="text-xs text-emerald-500 font-medium">Reviewed</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">Replied</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black text-purple-600">{stats.replied}</span>
            <span className="text-xs text-purple-500 font-medium">Addressed</span>
          </div>
        </div>
      </div>

      {/* 3. Search and Status Filter Bar */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, or message..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Status Dropdown */}
        <div className="relative w-full sm:w-auto self-end sm:self-auto">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full sm:w-auto appearance-none px-3.5 py-2 pr-8 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/90 text-xs font-semibold text-slate-800 focus:outline-none focus:border-slate-400 cursor-pointer transition-all"
          >
            <option value="All Status">All Status ({enquiriesList.length})</option>
            <option value="New">New ({stats.unread})</option>
            <option value="Read">Read ({stats.read})</option>
            <option value="Replied">Replied ({stats.replied})</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* 4. Enquiries Table */}
      <div className="w-full bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs overflow-hidden">
        {isLoading ? (
          // Loading Skeleton
          <div className="space-y-3 py-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-14 bg-slate-100/80 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : filteredEnquiries.length === 0 ? (
          // Empty State
          <div className="py-16 text-center flex flex-col items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 mb-3">
              <Inbox className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-slate-800">No Enquiries Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mt-1">
              {searchQuery || selectedStatus !== 'All Status'
                ? 'No messages match your search filter.'
                : 'Inquiries submitted through the portfolio contact form will appear here dynamically.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                  <th className="pb-3 pl-2 font-semibold w-12">#</th>
                  <th className="pb-3 px-3 font-semibold w-40">Sender</th>
                  <th className="pb-3 px-3 font-semibold w-48">Email</th>
                  <th className="pb-3 px-3 font-semibold">Message Preview</th>
                  <th className="pb-3 px-3 font-semibold w-24">Date</th>
                  <th className="pb-3 px-3 font-semibold w-24">Status</th>
                  <th className="pb-3 pr-2 text-right font-semibold w-28">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEnquiries.map((enq, index) => {
                  const id = enq._id || enq.id;
                  const status = enq.status || 'New';
                  const dateDisplay = formatDate(enq.createdAt);

                  return (
                    <tr
                      key={id || index}
                      className={`hover:bg-slate-50/80 transition-colors group ${
                        status === 'New' ? 'bg-sky-50/20' : ''
                      }`}
                    >
                      {/* # Index */}
                      <td className="py-4 pl-2 font-bold text-slate-400 text-xs">
                        {index + 1}
                      </td>

                      {/* Name */}
                      <td className="py-4 px-3 font-bold text-slate-900 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0">
                            {(enq.name || 'U').charAt(0).toUpperCase()}
                          </div>
                          <span className="truncate">{enq.name}</span>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="py-4 px-3 text-slate-600 font-medium text-xs">
                        <a
                          href={`mailto:${enq.email}`}
                          className="hover:text-black hover:underline truncate block"
                        >
                          {enq.email}
                        </a>
                      </td>

                      {/* Message Preview */}
                      <td className="py-4 px-3 text-slate-600 font-normal text-xs max-w-xs truncate">
                        {enq.subject && (
                          <span className="font-semibold text-slate-800 mr-1">
                            [{enq.subject}]
                          </span>
                        )}
                        <span>{enq.message}</span>
                      </td>

                      {/* Date */}
                      <td className="py-4 px-3 text-slate-400 text-[11px] whitespace-nowrap">
                        {dateDisplay}
                      </td>

                      {/* Status Badge */}
                      <td className="py-4 px-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-block ${getStatusBadge(
                            status
                          )}`}
                        >
                          {status}
                        </span>
                      </td>

                      {/* Action View & Delete */}
                      <td className="py-4 pr-2 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedEnquiry(enq);
                              if (status === 'New') {
                                handleUpdateStatus(id, 'Read');
                              }
                            }}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-black font-semibold text-xs transition-colors cursor-pointer"
                          >
                            View
                          </button>
                          <button
                            onClick={() => setDeleteCandidate(enq)}
                            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Delete enquiry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 5. Detailed View & Action Modal (Rendered with React Portal to avoid clipping) */}
      {selectedEnquiry &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-left animate-in zoom-in-95 duration-200">
              {/* Modal Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      Inquiry from {selectedEnquiry.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {selectedEnquiry.createdAt
                        ? new Date(selectedEnquiry.createdAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })
                        : 'Recent'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedEnquiry(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-black hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-4">
                {/* Sender Details Box */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-semibold">Sender Email:</span>
                    <a
                      href={`mailto:${selectedEnquiry.email}`}
                      className="text-xs font-bold text-slate-900 hover:underline flex items-center gap-1.5"
                    >
                      <span>{selectedEnquiry.email}</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  </div>

                  {selectedEnquiry.subject && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500 font-semibold">Subject:</span>
                      <span className="text-xs font-bold text-slate-800">{selectedEnquiry.subject}</span>
                    </div>
                  )}

                  {/* Status Toggle Row */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                    <span className="text-xs text-slate-500 font-semibold">Status in DB:</span>
                    <div className="flex items-center gap-1.5">
                      {['New', 'Read', 'Replied'].map((st) => {
                        const isCurrent = (selectedEnquiry.status || 'New') === st;
                        return (
                          <button
                            key={st}
                            disabled={isUpdatingStatus}
                            onClick={() =>
                              handleUpdateStatus(selectedEnquiry._id || selectedEnquiry.id, st)
                            }
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                              isCurrent
                                ? 'bg-black text-white shadow-xs'
                                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Full Message Body */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Message Content:
                  </label>
                  <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200 text-xs sm:text-[13px] text-slate-800 leading-relaxed font-normal whitespace-pre-wrap max-h-60 overflow-y-auto">
                    {selectedEnquiry.message}
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-3 flex items-center justify-between gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setDeleteCandidate(selectedEnquiry);
                    }}
                    className="px-3.5 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedEnquiry(null)}
                      className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                    <a
                      href={`mailto:${selectedEnquiry.email}?subject=Re:%20${encodeURIComponent(
                        selectedEnquiry.subject || 'Portfolio Inquiry'
                      )}&body=Hi%20${encodeURIComponent(
                        selectedEnquiry.name
                      )},%0D%0A%0D%0AThank%20you%20for%20reaching%20out%20through%20my%20portfolio!%0D%0A%0D%0A`}
                      onClick={() => {
                        handleUpdateStatus(selectedEnquiry._id || selectedEnquiry.id, 'Replied');
                      }}
                      className="px-4 py-2.5 rounded-xl bg-black hover:bg-zinc-800 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Reply className="w-4 h-4" />
                      <span>Reply via Email</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* 6. Delete Confirmation Dialog */}
      {deleteCandidate &&
        createPortal(
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 text-center animate-in zoom-in-95 duration-150">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Delete this enquiry?</h3>
              <p className="text-xs text-slate-500 mt-1 mb-5">
                Are you sure you want to delete message from &quot;{deleteCandidate.name}&quot;? This action cannot be undone.
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteCandidate(null)}
                  disabled={isDeleting}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
                >
                  {isDeleting ? 'Deleting...' : 'Confirm Delete'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
