import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  CloudUpload,
  FileText,
  Download,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import cvService from '../services/cvService';

export default function CVManager() {
  const [activeCV, setActiveCV] = useState(null);
  const [cvHistory, setCvHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const fileInputRef = useRef(null);

  // Show Toast
  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3500);
  };

  // Load Active CV & History
  const loadData = async (quiet = false) => {
    if (!quiet) setIsLoading(true);
    try {
      const [activeRes, allRes] = await Promise.all([
        cvService.getActiveCV(),
        cvService.getAllCVs(),
      ]);

      if (activeRes?.success && activeRes.data) {
        setActiveCV(activeRes.data);
      } else {
        setActiveCV(null);
      }

      if (allRes?.success && Array.isArray(allRes.data)) {
        setCvHistory(allRes.data);
      } else {
        setCvHistory([]);
      }
    } catch (err) {
      console.warn('[CVManager] Failed to load data:', err.message);
      showToast('Error loading CV records from database', 'error');
    } finally {
      if (!quiet) setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Handle File Selection & Upload
  const handleFileUpload = async (file) => {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Only PDF documents (.pdf) are supported', 'error');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast('File size exceeds the 10MB limit', 'error');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('cv', file);

    try {
      const res = await cvService.uploadCV(formData);
      if (res?.success && res.data) {
        showToast('Resume uploaded and activated on live portfolio!');
        await loadData(true);
      } else {
        throw new Error(res?.message || 'Upload failed');
      }
    } catch (err) {
      showToast(err.message || 'Error uploading resume file', 'error');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Drag and Drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Activate older version
  const handleActivateVersion = async (id) => {
    try {
      const res = await cvService.setActiveCV(id);
      if (res?.success) {
        showToast('Resume version activated on live portfolio!');
        await loadData(true);
      } else {
        throw new Error(res?.message || 'Could not activate version');
      }
    } catch (err) {
      showToast(err.message || 'Error activating version', 'error');
    }
  };

  // Delete version
  const confirmDelete = async () => {
    if (!deleteCandidate) return;
    setIsDeleting(true);
    try {
      const res = await cvService.deleteCV(deleteCandidate._id || deleteCandidate.id);
      if (res?.success) {
        showToast('CV version deleted successfully');
        await loadData(true);
      } else {
        throw new Error(res?.message || 'Delete failed');
      }
    } catch (err) {
      showToast(err.message || 'Error deleting CV version', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteCandidate(null);
    }
  };

  // Copy Download Link to clipboard
  const handleCopyLink = () => {
    const downloadUrl = cvService.getDownloadUrl();
    navigator.clipboard.writeText(downloadUrl);
    setCopiedLink(true);
    showToast('Download link copied to clipboard!');
    setTimeout(() => setCopiedLink(false), 3000);
  };

  // Resolve file URL for preview
  const getFileUrl = (cv) => {
    if (!cv) return '#';
    if (cv.cloudinaryUrl) return cv.cloudinaryUrl;
    if (cv.fileUrl) {
      const base = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${base}${cv.fileUrl}`;
    }
    return cvService.getDownloadUrl();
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
            <FileText className="w-3.5 h-3.5 text-indigo-600" />
            <span>Portfolio Live CV Integration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight">
            CV &amp; Resume Manager
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
            Upload and activate your resume. Any CV uploaded here updates instantly on the portfolio.
          </p>
        </div>

        {/* Top Right Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => loadData(false)}
            title="Refresh from MongoDB Atlas"
            className="p-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-slate-700 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={handleCopyLink}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-800 shadow-2xs hover:shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-slate-600" />
            )}
            <span>{copiedLink ? 'Copied Link' : 'Copy Download URL'}</span>
          </button>
        </div>
      </div>

      {/* 2. Main 2-Column Grid: Active CV Status Card (Left) & Drag/Drop Upload (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* ============================================================== */}
        {/* LEFT: CURRENT ACTIVE RESUME CARD */}
        {/* ============================================================== */}
        <div className="lg:col-span-5 h-full">
          <div className="h-full bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs flex flex-col justify-between gap-6">
            
            {/* Card Header */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Currently Active on Portfolio
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[10px] font-bold flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Active Live</span>
                </span>
              </div>

              {/* PDF Icon + Details */}
              <div className="mt-5 flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0 shadow-2xs">
                  <FileText className="w-7 h-7" />
                </div>
                <div className="min-w-0 text-left">
                  <h3 className="text-base font-bold text-slate-900 truncate">
                    {activeCV?.filename || 'Shiva_Vishwakarma_Resume.pdf'}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">
                    {activeCV?.fileSize || '90 KB'} • PDF Document
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium mt-1.5 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>
                      Updated{' '}
                      {activeCV?.uploadedAt
                        ? new Date(activeCV.uploadedAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })
                        : 'Recently'}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Middle Stats & Live Sync Confirmation */}
            <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Total Downloads:</span>
                <span className="font-bold text-slate-900">{activeCV?.downloadCount || 0} times</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Sync Status:</span>
                <span className="font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Synchronized</span>
                </span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={getFileUrl(activeCV)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-2xl bg-black hover:bg-zinc-800 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download / Preview Active CV</span>
              </a>
            </div>

          </div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT: DRAG & DROP UPLOAD ZONE */}
        {/* ============================================================== */}
        <div className="lg:col-span-7 h-full">
          <div className="h-full bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs flex flex-col justify-between gap-6">
            
            {/* Header */}
            <div>
              <div className="w-8 h-[2px] bg-zinc-900 rounded-full mb-2"></div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                Upload New Resume
              </h3>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Drop your updated resume PDF here. It will immediately replace the active download file across your portfolio.
              </p>
            </div>

            {/* Drag & Drop Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-8 sm:p-10 text-center flex flex-col items-center justify-center gap-3.5 transition-all cursor-pointer ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-50/50 scale-[1.01]'
                  : 'border-slate-200 hover:border-slate-400 bg-slate-50/50 hover:bg-slate-50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
              />

              <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-zinc-800 shadow-2xs">
                {isUploading ? (
                  <RefreshCw className="w-6 h-6 animate-spin text-indigo-600" />
                ) : (
                  <CloudUpload className="w-7 h-7 text-zinc-700" />
                )}
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900">
                  {isUploading
                    ? 'Uploading & Syncing Resume...'
                    : 'Click to Browse or Drag & Drop PDF'}
                </p>
                <p className="text-xs text-slate-400 font-normal mt-1">
                  Supports PDF format up to 10MB
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs mt-1">
                <span>Select PDF File</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </span>
            </div>

            {/* Note info footer */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>
                Automatic Multi-Destination Sync: Uploads to MongoDB Atlas, local uploads, and live portfolio public folder.
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* 3. Version History Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 tracking-tight">
              CV Version History
            </h3>
            <p className="text-xs text-slate-500">
              Manage previous uploads or switch back to an older version anytime.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-400">
            {cvHistory.length} Version{cvHistory.length === 1 ? '' : 's'}
          </span>
        </div>

        {isLoading ? (
          <div className="space-y-3 py-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-12 bg-slate-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : cvHistory.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-400">
            No previous CV versions found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[650px]">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                  <th className="pb-3 pl-2 font-semibold w-12">#</th>
                  <th className="pb-3 px-3 font-semibold">File Name</th>
                  <th className="pb-3 px-3 font-semibold w-24">Size</th>
                  <th className="pb-3 px-3 font-semibold w-36">Uploaded</th>
                  <th className="pb-3 px-3 font-semibold w-24">Downloads</th>
                  <th className="pb-3 px-3 font-semibold w-24">Status</th>
                  <th className="pb-3 pr-2 text-right font-semibold w-36">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cvHistory.map((item, idx) => {
                  const id = item._id || item.id;
                  const isActive = !!item.isActive;

                  return (
                    <tr
                      key={id || idx}
                      className={`hover:bg-slate-50/70 transition-colors ${
                        isActive ? 'bg-emerald-50/30' : ''
                      }`}
                    >
                      {/* # */}
                      <td className="py-3.5 pl-2 font-bold text-slate-400">
                        {idx + 1}
                      </td>

                      {/* File Name */}
                      <td className="py-3.5 px-3 font-bold text-slate-900">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                          <span className="truncate max-w-[220px]">{item.filename}</span>
                        </div>
                      </td>

                      {/* Size */}
                      <td className="py-3.5 px-3 text-slate-500 font-medium">
                        {item.fileSize || 'N/A'}
                      </td>

                      {/* Uploaded */}
                      <td className="py-3.5 px-3 text-slate-500 font-medium">
                        {item.uploadedAt
                          ? new Date(item.uploadedAt).toLocaleDateString('en-IN', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })
                          : 'Recent'}
                      </td>

                      {/* Downloads */}
                      <td className="py-3.5 px-3 font-bold text-slate-700">
                        {item.downloadCount || 0}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3">
                        {isActive ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                            Active
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold">
                            Archived
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 pr-2 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {!isActive && (
                            <button
                              onClick={() => handleActivateVersion(id)}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-black hover:text-white text-slate-700 text-[11px] font-semibold transition-all cursor-pointer"
                            >
                              Make Active
                            </button>
                          )}
                          <a
                            href={getFileUrl(item)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-black hover:bg-slate-100 transition-colors"
                            title="Download / View"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </a>
                          {!isActive && (
                            <button
                              onClick={() => setDeleteCandidate(item)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Delete version"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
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

      {/* 4. Delete Confirmation Dialog */}
      {deleteCandidate &&
        createPortal(
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
            <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 text-center animate-in zoom-in-95 duration-150">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Delete CV version?</h3>
              <p className="text-xs text-slate-500 mt-1 mb-5">
                Are you sure you want to delete &quot;{deleteCandidate.filename}&quot;? This version will be permanently removed.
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
