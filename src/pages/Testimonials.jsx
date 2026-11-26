import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Plus,
  Star,
  Quote,
  Edit2,
  Trash2,
  X,
  Check,
  User,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Upload,
  Globe,
  Building,
} from 'lucide-react';
import testimonialService from '../services/testimonialService';

const AVATAR_COLORS = [
  'bg-slate-900 text-white',
  'bg-blue-600 text-white',
  'bg-indigo-600 text-white',
  'bg-emerald-600 text-white',
  'bg-purple-600 text-white',
  'bg-amber-600 text-white',
  'bg-rose-600 text-white',
  'bg-teal-600 text-white',
  'bg-cyan-700 text-white',
  'bg-sky-600 text-white',
];

export default function Testimonials() {
  const [testimonialsList, setTestimonialsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  // Form states
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formLocation, setFormLocation] = useState('India');
  const [formFeedback, setFormFeedback] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formStatus, setFormStatus] = useState('Active');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3500);
  };

  // Fetch live testimonials from backend API
  const loadTestimonials = async () => {
    setIsLoading(true);
    try {
      const response = await testimonialService.getTestimonials();
      if (response?.data && Array.isArray(response.data)) {
        setTestimonialsList(response.data);
      } else {
        setTestimonialsList([]);
      }
    } catch (err) {
      console.warn('[Testimonials] Load failed:', err.message);
      setTestimonialsList([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormName('');
    setFormRole('');
    setFormCompany('');
    setFormLocation('India');
    setFormFeedback('');
    setFormRating(5);
    setFormStatus('Active');
    setSelectedFile(null);
    setPreviewUrl('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setEditingItem(item);
    setFormName(item.name || item.clientName || '');
    setFormRole(item.role || '');
    setFormCompany(item.company || '');
    setFormLocation(item.location || 'India');
    setFormFeedback(item.feedback || '');
    setFormRating(item.rating || 5);
    setFormStatus(item.status || 'Active');
    setSelectedFile(null);
    setPreviewUrl(item.avatar || item.cloudinaryAvatar || item.localAvatar || '');
    setIsModalOpen(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSaveTestimonial = async (e) => {
    e.preventDefault();
    if (!formName.trim() || !formFeedback.trim()) {
      showToast('Name and feedback are required', 'error');
      return;
    }

    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append('name', formName.trim());
      formData.append('clientName', formName.trim());
      formData.append('role', formRole.trim() || 'Client');
      formData.append('company', formCompany.trim());
      formData.append('location', formLocation.trim() || 'India');
      formData.append('feedback', formFeedback.trim());
      formData.append('rating', String(formRating));
      formData.append('status', formStatus);

      if (selectedFile) {
        formData.append('avatar', selectedFile);
      }

      if (editingItem) {
        await testimonialService.updateTestimonial(editingItem._id || editingItem.id, formData);
        showToast('Testimonial updated successfully!');
      } else {
        await testimonialService.createTestimonial(formData);
        showToast('Testimonial added successfully!');
      }

      setIsModalOpen(false);
      await loadTestimonials();
    } catch (err) {
      showToast(err.message || 'Failed to save testimonial', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteTestimonial = async (id) => {
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
    try {
      await testimonialService.deleteTestimonial(id);
      showToast('Testimonial deleted successfully!');
      setIsModalOpen(false);
      await loadTestimonials();
    } catch (err) {
      showToast(err.message || 'Failed to delete testimonial', 'error');
    }
  };

  const handleImport10IndianTestimonials = async () => {
    setIsSeeding(true);
    try {
      await testimonialService.seedIndianTestimonials();
      showToast('10 Indian Client Testimonials imported successfully!');
      await loadTestimonials();
    } catch (err) {
      showToast(err.message || 'Failed to import testimonials', 'error');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="space-y-5 text-left">
      {/* Toast Notification */}
      {notification.show && (
        <div
          className={`fixed top-5 right-5 z-[10000] px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 border text-xs sm:text-sm font-semibold transition-all animate-in slide-in-from-top-4 ${
            notification.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notification.message}</span>
        </div>
      )}

      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight leading-tight flex items-center gap-2.5">
            <span>Testimonials & Reviews</span>
            {isLoading && <RefreshCw className="w-4 h-4 animate-spin text-slate-400" />}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
            Manage authentic client reviews and testimonials shown live on your portfolio.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleImport10IndianTestimonials}
            disabled={isSeeding}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-[0.98] disabled:opacity-60"
          >
            {isSeeding ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
            <span>Re-import 10 Indian Reviews</span>
          </button>

          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Testimonial</span>
          </button>
        </div>
      </div>

      {/* 2. Top Summary Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {testimonialsList.length}
          </h3>
          <p className="text-xs text-slate-500 font-medium">Total Reviews</p>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-600 tracking-tight">
            {testimonialsList.filter((t) => t.status === 'Active').length}
          </h3>
          <p className="text-xs text-slate-500 font-medium">Active & Visible</p>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-500 tracking-tight flex items-center gap-1">
            <span>5.0</span>
            <Star className="w-5 h-5 fill-amber-400 text-amber-400 inline" />
          </h3>
          <p className="text-xs text-slate-500 font-medium">Average Rating</p>
        </div>
      </div>

      {/* 3. 3-Column Testimonials Cards Grid */}
      {testimonialsList.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200/80">
          <p className="text-slate-500 text-sm font-medium">No testimonials found.</p>
          <button
            onClick={handleImport10IndianTestimonials}
            className="mt-3 px-4 py-2 rounded-xl bg-black text-white text-xs font-semibold cursor-pointer"
          >
            Import 10 Indian Client Reviews
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonialsList.map((item, index) => {
            const displayName = item.name || item.clientName || 'Client';
            const initials = displayName
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();
            const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];
            const displayAvatar = item.cloudinaryAvatar || item.avatar || item.localAvatar;

            return (
              <div
                key={item._id || item.id || displayName}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3.5">
                  {/* Client Info Header */}
                  <div className="flex items-center gap-3">
                    {displayAvatar ? (
                      <img
                        src={displayAvatar}
                        alt={displayName}
                        className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-2xs shrink-0"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div
                        className={`w-12 h-12 rounded-full ${avatarColor} font-bold text-sm flex items-center justify-center shadow-2xs shrink-0`}
                      >
                        {initials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight leading-snug truncate">
                        {displayName}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium truncate">
                        {item.role} {item.company ? `• ${item.company}` : ''}
                      </p>
                      {item.location && (
                        <p className="text-[11px] text-slate-400 font-normal truncate">
                          {item.location}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Rating Stars & Quote Icon */}
                  <div className="flex items-center gap-2 pt-1">
                    <Quote className="w-4 h-4 text-slate-400 rotate-180 shrink-0" />
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  {/* Feedback Quote */}
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">
                    &ldquo;{item.feedback}&rdquo;
                  </p>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 ${
                      item.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/90'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>{item.status || 'Active'}</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleOpenEditModal(item)}
                      title="Edit Testimonial"
                      className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-600 hover:text-black transition-colors cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteTestimonial(item._id || item.id)}
                      title="Delete Testimonial"
                      className="p-2 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-200/80 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. Add / Edit Testimonial Modal wrapped in Portal */}
      {isModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
            <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
              <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">
                  {editingItem ? 'Edit Client Review' : 'Add Client Review'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-black hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveTestimonial} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Client Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Singhania"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Role / Designation
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. CEO & Founder"
                      value={formRole}
                      onChange={(e) => setFormRole(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. TechVista Solutions"
                      value={formCompany}
                      onChange={(e) => setFormCompany(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Bengaluru, India"
                      value={formLocation}
                      onChange={(e) => setFormLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Rating (Stars)
                    </label>
                    <select
                      value={formRating}
                      onChange={(e) => setFormRating(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400"
                    >
                      <option value={5}>5 Stars ★★★★★</option>
                      <option value={4}>4 Stars ★★★★☆</option>
                      <option value={3}>3 Stars ★★★☆☆</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400"
                    >
                      <option value="Active">Active (Visible)</option>
                      <option value="Hidden">Hidden</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Client Review / Feedback *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Enter detailed client feedback..."
                    value={formFeedback}
                    onChange={(e) => setFormFeedback(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Client Avatar Photo (Optional)
                  </label>
                  <div className="flex items-center gap-3">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0">
                        <User className="w-6 h-6" />
                      </div>
                    )}
                    <label className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Choose Avatar Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                  {editingItem ? (
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(editingItem._id || editingItem.id)}
                      className="px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  ) : <div></div>}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                    >
                      {isSaving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                      <span>{editingItem ? 'Save Changes' : 'Publish Review'}</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
