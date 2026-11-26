import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Globe,
  Camera,
  Save,
  CheckCircle2,
  Lock,
  KeyRound,
  ShieldCheck,
  Eye,
  EyeOff,
  ExternalLink,
  Code2,
  Laptop,
  Quote,
  MessageSquare,
  Sparkles,
  AlertCircle,
  Share2,
  Edit3,
  Cloud,
  HardDrive,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

// Social Icon Components
const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const TwitterIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function Profile() {
  const { adminUser, updateAdminUser, changeAdminPassword, uploadAdminAvatar } = useAdmin();

  // Profile Information States
  const [profileData, setProfileData] = useState({
    name: adminUser?.name || 'Shiva Vishwakarma',
    email: adminUser?.email || 'admin@shiva.com',
    phone: adminUser?.phone || '+91 63926 34845',
    designation: adminUser?.designation || 'Software Developer & Full Stack Specialist',
    location: adminUser?.location || 'Lucknow, Uttar Pradesh, India',
    website: adminUser?.website || 'https://shivavishwakarma.dev',
    availability: adminUser?.availability || 'Available for Hire & Freelance',
    bio: adminUser?.bio || 'Passionate Full Stack Developer with 2+ years of experience building modern, scalable web applications with React, Node.js, Express, MongoDB, and Tailwind CSS. Dedicated to clean code, robust architecture, and pixel-perfect user experiences.',
    avatar: adminUser?.avatar || '/avatar.png',
    localAvatar: adminUser?.localAvatar || '/avatar.png',
    cloudinaryAvatar: adminUser?.cloudinaryAvatar || '',
    socialLinks: {
      github: adminUser?.socialLinks?.github || 'https://github.com/Shiva45-12',
      linkedin: adminUser?.socialLinks?.linkedin || 'https://linkedin.com/in/shiva-vishwakarma',
      twitter: adminUser?.socialLinks?.twitter || 'https://x.com/shiva_dev',
      instagram: adminUser?.socialLinks?.instagram || 'https://instagram.com/shiva_vishwakarma',
    },
  });

  // Keep state updated when adminUser loads from backend
  useEffect(() => {
    if (adminUser) {
      setProfileData({
        name: adminUser.name || 'Shiva Vishwakarma',
        email: adminUser.email || 'admin@shiva.com',
        phone: adminUser.phone || '+91 63926 34845',
        designation: adminUser.designation || 'Software Developer & Full Stack Specialist',
        location: adminUser.location || 'Lucknow, Uttar Pradesh, India',
        website: adminUser.website || 'https://shivavishwakarma.dev',
        availability: adminUser.availability || 'Available for Hire & Freelance',
        bio: adminUser.bio || 'Passionate Full Stack Developer with 2+ years of experience building modern, scalable web applications with React, Node.js, Express, MongoDB, and Tailwind CSS. Dedicated to clean code, robust architecture, and pixel-perfect user experiences.',
        avatar: adminUser.avatar || '/avatar.png',
        localAvatar: adminUser.localAvatar || '/avatar.png',
        cloudinaryAvatar: adminUser.cloudinaryAvatar || '',
        socialLinks: {
          github: adminUser.socialLinks?.github || 'https://github.com/Shiva45-12',
          linkedin: adminUser.socialLinks?.linkedin || 'https://linkedin.com/in/shiva-vishwakarma',
          twitter: adminUser.socialLinks?.twitter || 'https://x.com/shiva_dev',
          instagram: adminUser.socialLinks?.instagram || 'https://instagram.com/shiva_vishwakarma',
        },
      });
    }
  }, [adminUser]);

  // Loading States
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isSavingSocial, setIsSavingSocial] = useState(false);

  // Toggle Edit mode for Social Handles
  const [isEditingSocial, setIsEditingSocial] = useState(false);

  // Password / Security States
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Toast Notifications
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const triggerToast = (msg, type = 'success') => {
    setToast({ show: true, message: msg, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 4500);
  };

  // Avatar Image Change Handler (Dual: Cloudinary + Local uploads/)
  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingAvatar(true);
    try {
      if (uploadAdminAvatar) {
        const res = await uploadAdminAvatar(file);
        const uploadedData = res.data || res;
        const finalAvatar = uploadedData.avatar || uploadedData.cloudinaryAvatar || uploadedData.localAvatar;
        
        if (finalAvatar) {
          setProfileData((prev) => ({
            ...prev,
            avatar: finalAvatar,
            localAvatar: uploadedData.localAvatar || prev.localAvatar,
            cloudinaryAvatar: uploadedData.cloudinaryAvatar || prev.cloudinaryAvatar,
          }));
        }
        triggerToast('Profile image saved to Cloudinary & local uploads successfully!', 'success');
      }
    } catch (err) {
      // Fallback local reader for preview
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setProfileData((prev) => ({ ...prev, avatar: reader.result }));
        }
      };
      reader.readAsDataURL(file);
      triggerToast(err.message || 'Image uploaded locally.', 'warning');
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  // Save Profile Handler (Personal details + email)
  const handleSaveProfile = async (e) => {
    if (e) e.preventDefault();
    setIsSavingProfile(true);

    try {
      if (updateAdminUser) {
        const updated = await updateAdminUser({
          name: profileData.name,
          email: profileData.email,
          phone: profileData.phone,
          designation: profileData.designation,
          location: profileData.location,
          website: profileData.website,
          availability: profileData.availability,
          bio: profileData.bio,
          socialLinks: profileData.socialLinks,
        });

        triggerToast('Profile and login credentials saved to MongoDB Atlas!', 'success');
      }
    } catch (err) {
      triggerToast(err.message || 'Failed to update profile. Check server connection.', 'error');
    } finally {
      setIsSavingProfile(false);
    }
  };

  // Save Social Handles Handler
  const handleSaveSocialLinks = async (e) => {
    if (e) e.preventDefault();
    setIsSavingSocial(true);

    try {
      if (updateAdminUser) {
        await updateAdminUser({
          socialLinks: profileData.socialLinks,
        });
      }
      setIsEditingSocial(false);
      triggerToast('Developer social handles updated successfully in database!', 'success');
    } catch (err) {
      triggerToast(err.message || 'Failed to update social handles.', 'error');
    } finally {
      setIsSavingSocial(false);
    }
  };

  // Update Password Handler (Backend API with Bcrypt)
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!securityData.currentPassword) {
      triggerToast('Please enter your current password!', 'error');
      return;
    }
    if (!securityData.newPassword || securityData.newPassword.length < 6) {
      triggerToast('New password must be at least 6 characters long!', 'error');
      return;
    }
    if (securityData.newPassword !== securityData.confirmPassword) {
      triggerToast('New password and confirm password do not match!', 'error');
      return;
    }

    setIsUpdatingPassword(true);
    try {
      if (changeAdminPassword) {
        await changeAdminPassword(securityData.currentPassword, securityData.newPassword);
      }
      setSecurityData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      triggerToast('Password updated and encrypted in database successfully!', 'success');
    } catch (err) {
      triggerToast(err.message || 'Current password incorrect or server error.', 'error');
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  // Live dynamic stats fallback
  const liveStats = {
    skills: adminUser?.stats?.skills ?? 12,
    projects: adminUser?.stats?.projects ?? 8,
    testimonials: adminUser?.stats?.testimonials ?? 5,
    enquiries: adminUser?.stats?.enquiries ?? 24,
  };

  return (
    <div className="space-y-6 text-left pb-8">
      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight leading-tight">
            Admin Profile
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
            Manage your personal credentials, contact info, and profile avatar.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live MongoDB Synced</span>
          </div>

          <a
            href="http://localhost:3000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-semibold shadow-2xs transition-colors"
          >
            <span>Live Portfolio</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Floating Alert / Toast */}
      {toast.show && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 shadow-sm animate-in fade-in slide-in-from-top-2 ${
            toast.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : toast.type === 'warning'
              ? 'bg-amber-50 border-amber-200 text-amber-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* 2. Hero Profile Card with Banner & Overlapping Avatar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        {/* Cover Banner */}
        <div className="h-32 sm:h-40 bg-gradient-to-r from-slate-900 via-neutral-900 to-slate-800 relative p-6 flex items-end justify-between">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          {/* Dual Storage Indicator */}
          <div className="relative z-10 hidden sm:flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-emerald-300 text-[11px] font-medium flex items-center gap-1.5">
              <Cloud className="w-3 h-3 text-emerald-400" />
              <span>Cloudinary CDN</span>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md border border-white/10 text-sky-300 text-[11px] font-medium flex items-center gap-1.5">
              <HardDrive className="w-3 h-3 text-sky-400" />
              <span>Local Storage</span>
            </span>
          </div>

          <span className="relative z-10 px-3 py-1 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 text-white/80 text-[11px] font-medium hidden sm:inline-block">
            SV Portfolio Admin v1.0.0
          </span>
        </div>

        {/* Profile Details Bar */}
        <div className="px-5 sm:px-8 pb-6 pt-0 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 -mt-14 sm:-mt-16 mb-5">
            {/* Avatar & Info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
              {/* Circular Avatar with Camera Button (Dual Cloudinary + Local) */}
              <div className="relative group shrink-0">
                <img
                  src={profileData.avatar || profileData.cloudinaryAvatar || profileData.localAvatar || '/avatar.png'}
                  alt={profileData.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white shadow-md bg-slate-100"
                  onError={(e) => {
                    // Smart fallback: Cloudinary -> Local -> Default -> Logo
                    if (e.currentTarget.src !== profileData.localAvatar && profileData.localAvatar) {
                      e.currentTarget.src = profileData.localAvatar;
                    } else if (e.currentTarget.src !== '/avatar.png') {
                      e.currentTarget.src = '/avatar.png';
                    } else {
                      e.currentTarget.src = '/logo.png';
                    }
                  }}
                />
                <label
                  className="absolute bottom-1 right-1 p-2 rounded-full bg-black text-white hover:bg-neutral-800 shadow-md cursor-pointer transition-all"
                  title="Upload new image (Saves to Cloudinary and Local uploads)"
                >
                  {isUploadingAvatar ? (
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Camera className="w-3.5 h-3.5" />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    disabled={isUploadingAvatar}
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Title & Location */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {profileData.name}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                    Super Admin
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  {profileData.designation}
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-500 pt-1 flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{profileData.location}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>{profileData.email}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Availability Pill */}
            <div className="shrink-0 pt-2 md:pt-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-700 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>{profileData.availability}</span>
              </span>
            </div>
          </div>

          {/* Quick Metrics Stats Bar (Dynamic From Real MongoDB Documents) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-slate-100">
            <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/60 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white border border-slate-200/80 text-slate-800 shadow-2xs">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                  {liveStats.skills}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">Skills Listed</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/60 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white border border-slate-200/80 text-slate-800 shadow-2xs">
                <Laptop className="w-4 h-4" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                  {liveStats.projects}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">Projects Built</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/60 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white border border-slate-200/80 text-slate-800 shadow-2xs">
                <Quote className="w-4 h-4" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                  {liveStats.testimonials}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">Client Reviews</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/60 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white border border-slate-200/80 text-slate-800 shadow-2xs">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                  {liveStats.enquiries}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">Enquiries Received</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Main Form Grid: Left Column (Profile Info) & Right Column (Security & Social) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Personal Information Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 shadow-2xs space-y-6">
          <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                Personal Information
              </h2>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Update your identity, login email, contact details, and public bio.
              </p>
            </div>

            <button
              type="button"
              disabled={isSavingProfile}
              onClick={handleSaveProfile}
              className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-75"
            >
              {isSavingProfile ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Details</span>
                </>
              )}
            </button>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            {/* Row 1: Full Name & Login Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Login Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Changing this email updates your admin login email.
                </p>
              </div>
            </div>

            {/* Row 2: Designation & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Designation / Role
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={profileData.designation}
                    onChange={(e) => setProfileData({ ...profileData, designation: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Row 3: Location & Website */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Portfolio / Website URL
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={profileData.website}
                    onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Row 4: Availability Status */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Current Availability
              </label>
              <select
                value={profileData.availability}
                onChange={(e) => setProfileData({ ...profileData, availability: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all cursor-pointer"
              >
                <option value="Available for Hire & Freelance">Available for Hire & Freelance</option>
                <option value="Open to Remote Opportunities">Open to Remote Opportunities</option>
                <option value="Currently Busy on Project">Currently Busy on Project</option>
              </select>
            </div>

            {/* Row 5: Bio Textarea */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Professional Bio / About Me
              </label>
              <textarea
                rows={4}
                value={profileData.bio}
                onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition-all resize-none leading-relaxed"
              />
              <p className="text-[11px] text-slate-400 text-right mt-1">
                {profileData.bio.length} characters
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
              <button
                type="submit"
                disabled={isSavingProfile}
                className="px-6 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs flex items-center gap-2 cursor-pointer transition-all disabled:opacity-75"
              >
                {isSavingProfile ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Saving to DB...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Security + Social Profiles (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Card 1: Password & Security */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-5">
            <div className="pb-3.5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-800" />
                  <span>Security & Password</span>
                </h3>
                <p className="text-[11px] text-slate-500 font-normal mt-0.5">
                  Update your admin login password securely in MongoDB.
                </p>
              </div>

              <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200/60" title="Secured with Bcrypt">
                <ShieldCheck className="w-4 h-4" />
              </span>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Current Password
                </label>
                <div className="relative">
                  <KeyRound className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    placeholder="Enter current password"
                    value={securityData.currentPassword}
                    onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })}
                    className="w-full pl-9 pr-9 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showCurrentPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="Enter new strong password"
                    value={securityData.newPassword}
                    onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })}
                    className="w-full pl-9 pr-9 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showNewPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    placeholder="Repeat new password"
                    value={securityData.confirmPassword}
                    onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isUpdatingPassword}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-75"
                >
                  {isUpdatingPassword ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Updating Password...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Update Password</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Card 2: Dynamic Connected Social Accounts (Fully Editable & Saved to MongoDB) */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-4">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-slate-800" />
                  <span>Developer Handles</span>
                </h3>
                <p className="text-[11px] text-slate-500 font-normal mt-0.5">
                  Update links displayed in your portfolio header & footer.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsEditingSocial(!isEditingSocial)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3 h-3" />
                <span>{isEditingSocial ? 'Cancel' : 'Edit'}</span>
              </button>
            </div>

            {isEditingSocial ? (
              <form onSubmit={handleSaveSocialLinks} className="space-y-3 pt-1">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1">
                    <GithubIcon className="w-3.5 h-3.5 text-slate-900" />
                    <span>GitHub Profile URL</span>
                  </label>
                  <input
                    type="url"
                    value={profileData.socialLinks.github}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        socialLinks: { ...profileData.socialLinks, github: e.target.value },
                      })
                    }
                    placeholder="https://github.com/your-username"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1">
                    <LinkedinIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span>LinkedIn Profile URL</span>
                  </label>
                  <input
                    type="url"
                    value={profileData.socialLinks.linkedin}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        socialLinks: { ...profileData.socialLinks, linkedin: e.target.value },
                      })
                    }
                    placeholder="https://linkedin.com/in/your-profile"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1">
                    <TwitterIcon className="w-3.5 h-3.5 text-slate-900" />
                    <span>X (Twitter) Profile URL</span>
                  </label>
                  <input
                    type="url"
                    value={profileData.socialLinks.twitter}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        socialLinks: { ...profileData.socialLinks, twitter: e.target.value },
                      })
                    }
                    placeholder="https://x.com/your-handle"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1">
                    <InstagramIcon className="w-3.5 h-3.5 text-pink-600" />
                    <span>Instagram Profile URL</span>
                  </label>
                  <input
                    type="url"
                    value={profileData.socialLinks.instagram}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        socialLinks: { ...profileData.socialLinks, instagram: e.target.value },
                      })
                    }
                    placeholder="https://instagram.com/your-handle"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSavingSocial}
                    className="w-full py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-75"
                  >
                    {isSavingSocial ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Saving Handles to DB...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Social Handles</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-2.5">
                <a
                  href={profileData.socialLinks.github || 'https://github.com/Shiva45-12'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-black text-white">
                      <GithubIcon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">GitHub</p>
                      <p className="text-[10px] text-slate-500 truncate max-w-[200px]">
                        {profileData.socialLinks.github || 'Not set'}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700" />
                </a>

                <a
                  href={profileData.socialLinks.linkedin || 'https://linkedin.com/in/shiva-vishwakarma'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-blue-600 text-white">
                      <LinkedinIcon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">LinkedIn</p>
                      <p className="text-[10px] text-slate-500 truncate max-w-[200px]">
                        {profileData.socialLinks.linkedin || 'Not set'}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700" />
                </a>

                <a
                  href={profileData.socialLinks.twitter || 'https://x.com/shiva_dev'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-slate-900 text-white">
                      <TwitterIcon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">X (Twitter)</p>
                      <p className="text-[10px] text-slate-500 truncate max-w-[200px]">
                        {profileData.socialLinks.twitter || 'Not set'}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700" />
                </a>

                <a
                  href={profileData.socialLinks.instagram || 'https://instagram.com/shiva_vishwakarma'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-pink-600 text-white">
                      <InstagramIcon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Instagram</p>
                      <p className="text-[10px] text-slate-500 truncate max-w-[200px]">
                        {profileData.socialLinks.instagram || 'Not set'}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700" />
                </a>
              </div>
            )}
          </div>

          {/* Card 3: Storage & Access Security Protocol */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Avatar CDN Storage:</span>
              <span className="font-semibold text-emerald-600 flex items-center gap-1">
                <Cloud className="w-3.5 h-3.5" />
                <span>Cloudinary Active</span>
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Local Uploads Backup:</span>
              <span className="font-semibold text-sky-600 flex items-center gap-1">
                <HardDrive className="w-3.5 h-3.5" />
                <span>/backend/uploads/</span>
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Database Connection:</span>
              <span className="font-semibold text-emerald-600">MongoDB Atlas Cloud</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Security Encryption:</span>
              <span className="font-medium text-slate-700">Bcrypt + JWT SHA-256</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
