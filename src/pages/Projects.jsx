import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Plus,
  ExternalLink,
  MoreVertical,
  Edit2,
  Trash2,
  X,
  Check,
  Globe,
  Layers,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  RefreshCw,
  FolderKanban,
  FileCheck,
  Clock,
  Cloud,
} from 'lucide-react';
import projectService from '../services/projectService';

export default function Projects() {
  const [projectsList, setProjectsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  // Form states
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Full Stack');
  const [formTech, setFormTech] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formStatus, setFormStatus] = useState('Published');
  const [formImage, setFormImage] = useState('/projects/project-ecommerce.jpg');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef(null);

  // Show Toast
  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3500);
  };

  // Fetch Projects from API
  const loadProjects = async () => {
    setIsLoading(true);
    try {
      const response = await projectService.getProjects();
      if (response?.data && Array.isArray(response.data)) {
        setProjectsList(response.data);
      }
    } catch (err) {
      console.warn('[Projects] Load failed:', err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const categories = ['All', 'Full Stack', 'ERP / CRM', 'Frontend', 'Mobile App', 'Published', 'Draft'];

  const filteredProjects = projectsList.filter((p) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Published') return p.status === 'Published';
    if (activeTab === 'Draft') return p.status === 'Draft';
    return (p.category || '').toLowerCase() === activeTab.toLowerCase();
  });

  // Dynamic Statistics
  const totalCount = projectsList.length;
  const publishedCount = projectsList.filter((p) => p.status === 'Published').length;
  const draftCount = projectsList.filter((p) => p.status === 'Draft').length;
  const distinctCategories = new Set(projectsList.map((p) => p.category)).size;

  const handleOpenAddModal = () => {
    setEditingProject(null);
    setFormName('');
    setFormCategory('Full Stack');
    setFormTech('React, Node.js, Tailwind CSS');
    setFormUrl('https://');
    setFormStatus('Published');
    setFormImage('/projects/project-ecommerce.jpg');
    setSelectedFile(null);
    setPreviewUrl('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (proj) => {
    setEditingProject(proj);
    setFormName(proj.name || proj.title || '');
    setFormCategory(proj.category || 'Full Stack');
    setFormTech(proj.tech || (Array.isArray(proj.technologies) ? proj.technologies.join(', ') : ''));
    setFormUrl(proj.url || proj.link || proj.liveUrl || '');
    setFormStatus(proj.status || 'Published');
    setFormImage(proj.image || '/projects/project-ecommerce.jpg');
    setSelectedFile(null);
    setPreviewUrl('');
    setActiveMenuId(null);
    setIsModalOpen(true);
  };

  // Handle local file selection for thumbnail
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    }
  };

  // Save Project (POST or PUT with FormData supporting dual image upload)
  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!formName.trim()) return;

    setIsSaving(true);
    try {
      const formData = new FormData();
      formData.append('title', formName.trim());
      formData.append('name', formName.trim());
      formData.append('category', formCategory);
      formData.append('tech', formTech);
      formData.append('link', formUrl.trim());
      formData.append('liveUrl', formUrl.trim());
      formData.append('url', formUrl.trim());
      formData.append('status', formStatus);

      if (selectedFile) {
        formData.append('image', selectedFile);
      } else {
        formData.append('image', formImage);
      }

      if (editingProject) {
        const id = editingProject._id || editingProject.id;
        await projectService.updateProject(id, formData);
        showToast(`Project "${formName}" updated successfully!`);
      } else {
        await projectService.createProject(formData);
        showToast(`Project "${formName}" created with dual image save!`);
      }

      await loadProjects();
      setIsModalOpen(false);
    } catch (err) {
      showToast(err.message || 'Operation failed. Try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Project
  const handleDeleteProject = async (proj) => {
    const id = proj._id || proj.id;
    if (!window.confirm(`Are you sure you want to delete "${proj.name || proj.title}"?`)) {
      return;
    }

    try {
      await projectService.deleteProject(id);
      showToast(`Project deleted successfully.`);
      await loadProjects();
      setActiveMenuId(null);
      setIsModalOpen(false);
    } catch (err) {
      showToast(err.message || 'Failed to delete project.', 'error');
    }
  };

  // Toggle Publish / Draft
  const toggleProjectStatus = async (proj) => {
    const id = proj._id || proj.id;
    const newStatus = proj.status === 'Published' ? 'Draft' : 'Published';
    try {
      await projectService.updateProject(id, { status: newStatus });
      showToast(`Status updated to ${newStatus}`);
      await loadProjects();
      setActiveMenuId(null);
    } catch (err) {
      showToast(err.message || 'Status update failed.', 'error');
    }
  };

  // Helper to resolve project image URL cleanly
  const resolveImageUrl = (img) => {
    if (!img) return '/hero-light-bg.jpg';
    if (img.startsWith('http://') || img.startsWith('https://')) return img;
    if (img.startsWith('/uploads')) {
      const backendBase = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') || 'http://localhost:5001';
      return `${backendBase}${img}`;
    }
    return img;
  };

  return (
    <div className="space-y-6 text-left">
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
            <span>Projects Management</span>
            {isLoading && <RefreshCw className="w-4 h-4 animate-spin text-slate-400" />}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
            Manage your showcase projects with automatic Cloudinary CDN & local storage sync.
          </p>
        </div>

        {/* Add Project Button */}
        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer transition-all active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {/* 2. Top Summary Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
        {/* Card 1: Total Projects */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
            <FolderKanban className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {totalCount}
            </h3>
            <p className="text-xs text-slate-500 font-medium">Total Projects</p>
          </div>
        </div>

        {/* Card 2: Published */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <FileCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {publishedCount}
            </h3>
            <p className="text-xs text-slate-500 font-medium">Published Live</p>
          </div>
        </div>

        {/* Card 3: Draft */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {draftCount}
            </h3>
            <p className="text-xs text-slate-500 font-medium">In Draft</p>
          </div>
        </div>

        {/* Card 4: Categories */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {distinctCategories}
            </h3>
            <p className="text-xs text-slate-500 font-medium">Categories</p>
          </div>
        </div>
      </div>

      {/* 3. Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-3.5 py-1.5 rounded-xl font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === cat
                ? 'bg-black text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:text-black border border-slate-200/80 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4. Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200/80">
          <p className="text-slate-500 text-sm font-medium">
            No projects found in category &ldquo;{activeTab}&rdquo;.
          </p>
          <button
            onClick={handleOpenAddModal}
            className="mt-3 px-4 py-2 rounded-xl bg-black text-white text-xs font-semibold cursor-pointer"
          >
            Create New Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => {
            const displayName = project.name || project.title;
            const displayTech = project.tech || (Array.isArray(project.technologies) ? project.technologies.join(', ') : '');
            const displayUrl = project.url || project.link || project.liveUrl || '#';
            const displayDomain = project.domain || (displayUrl !== '#' ? displayUrl.replace(/^https?:\/\//, '').split('/')[0] : 'project.live');
            const displayImg = resolveImageUrl(project.image || project.cloudinaryImage || project.localImage);

            return (
              <div
                key={project._id || project.id || displayName}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group relative"
              >
                {/* Top Mockup Preview Container */}
                <div className="h-44 sm:h-48 w-full overflow-hidden bg-slate-100 relative">
                  {/* Browser Address Bar Simulation */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 h-6 bg-white/90 backdrop-blur-xs rounded-lg px-2 flex items-center justify-between border border-white/60 shadow-2xs z-10">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono truncate max-w-[150px]">
                      {displayDomain}
                    </span>
                    <Globe className="w-3 h-3 text-slate-400 shrink-0" />
                  </div>

                  {/* Dual Sync Badge */}
                  {project.cloudinaryImage && (
                    <div className="absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-xs text-[10px] font-semibold text-white flex items-center gap-1 shadow-sm">
                      <Cloud className="w-2.5 h-2.5 text-sky-400" />
                      <span>Cloudinary</span>
                    </div>
                  )}

                  {/* Project Image */}
                  <img
                    src={displayImg}
                    alt={displayName}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = '/hero-light-bg.jpg';
                    }}
                  />
                </div>

                {/* Bottom Content Area */}
                <div className="p-4 sm:p-5 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 tracking-tight leading-snug">
                      {displayName}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1 truncate">
                      {displayTech}
                    </p>
                  </div>

                  {/* Footer Controls Row */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 relative">
                    {/* Visit / Live URL Button */}
                    <a
                      href={displayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate-700 hover:text-black font-semibold bg-slate-50 hover:bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3 h-3 text-slate-500" />
                      <span>Visit</span>
                    </a>

                    {/* Right: Status Pill & More Actions (•••) */}
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          project.status === 'Published'
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/90'
                            : 'bg-amber-50 text-amber-600 border border-amber-200/90'
                        }`}
                      >
                        {project.status || 'Published'}
                      </span>

                      {/* 3-dots Menu Button */}
                      <div className="relative">
                        <button
                          onClick={() =>
                            setActiveMenuId(
                              activeMenuId === (project._id || project.id) ? null : (project._id || project.id)
                            )
                          }
                          className="p-1 rounded-lg text-slate-400 hover:text-black hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {/* Dropdown Menu */}
                        {activeMenuId === (project._id || project.id) && (
                          <div className="absolute right-0 bottom-full mb-1 w-36 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-20 animate-in fade-in">
                            <button
                              onClick={() => handleOpenEditModal(project)}
                              className="w-full px-3 py-1.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => toggleProjectStatus(project)}
                              className="w-full px-3 py-1.5 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                            >
                              <Layers className="w-3.5 h-3.5" />
                              <span>
                                {project.status === 'Published' ? 'Set as Draft' : 'Publish'}
                              </span>
                            </button>
                            <button
                              onClick={() => handleDeleteProject(project)}
                              className="w-full px-3 py-1.5 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. ADD / EDIT PROJECT MODAL (Mounted in document.body via Portal) */}
      {/* ============================================================== */}
      {isModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs animate-in fade-in overflow-y-auto"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto relative z-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    {editingProject ? 'Edit Project' : 'Add New Project'}
                  </h3>
                  <p className="text-xs text-slate-500 font-normal">
                    Images are automatically saved to local storage AND Cloudinary CDN.
                  </p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-black hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSaveProject} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bharat EV Prime or AI SaaS"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 font-medium focus:outline-none focus:border-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Category
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-black"
                    >
                      <option value="Full Stack">Full Stack</option>
                      <option value="ERP / CRM">ERP / CRM</option>
                      <option value="Frontend">Frontend</option>
                      <option value="Mobile App">Mobile App</option>
                      <option value="Backend">Backend</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-black"
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tech Stack (comma separated)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="React, Next.js, Node.js, Tailwind CSS"
                    value={formTech}
                    onChange={(e) => setFormTech(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 font-medium focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Live Project URL
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://yourproject.com"
                    value={formUrl}
                    onChange={(e) => setFormUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 font-medium focus:outline-none focus:border-black"
                  />
                </div>

                {/* Image Upload Area with Dual Save Notice */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Thumbnail Image (Cloudinary & Local Sync)
                    </label>
                    <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                      Dual Saving Active
                    </span>
                  </div>

                  {/* File Upload Chooser / Preview */}
                  <div className="space-y-2">
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-slate-200 hover:border-black rounded-2xl p-4 text-center cursor-pointer transition-colors bg-slate-50/60 hover:bg-slate-50 flex flex-col items-center justify-center gap-2"
                    >
                      {previewUrl ? (
                        <div className="relative w-full h-32 rounded-xl overflow-hidden bg-slate-100">
                          <img
                            src={previewUrl}
                            alt="Preview"
                            className="w-full h-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity text-white text-xs font-semibold">
                            Click to change image
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-2xs">
                            <Upload className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              Upload new thumbnail from device
                            </p>
                            <p className="text-[11px] text-slate-400 font-normal">
                              PNG, JPG, WEBP up to 10MB (Saved to uploads/ & Cloudinary)
                            </p>
                          </div>
                        </>
                      )}
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    {/* Or choose preset template */}
                    {!selectedFile && (
                      <div className="pt-1">
                        <label className="block text-[11px] font-medium text-slate-500 mb-1">
                          Or select preset mockup:
                        </label>
                        <select
                          value={formImage}
                          onChange={(e) => setFormImage(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 font-medium focus:outline-none"
                        >
                          <option value="/projects/project-ecommerce.jpg">E-Commerce Mockup</option>
                          <option value="/projects/project-college.jpg">College ERP Mockup</option>
                          <option value="/projects/project-ev.jpg">Bharat EV Mockup</option>
                          <option value="/projects/project-crm.jpg">CRM Dashboard Mockup</option>
                          <option value="/projects/project-pathology.jpg">Pathology / HRMS Mockup</option>
                          <option value="/projects/project-consultancy.jpg">Consultancy / Inventory Mockup</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>

                {/* Form Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  {editingProject && (
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(editingProject)}
                      className="px-3 py-2 rounded-xl text-rose-500 hover:bg-rose-50 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}

                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      {isSaving ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Check className="w-3.5 h-3.5" />
                      )}
                      <span>{editingProject ? 'Save Changes' : 'Create & Sync'}</span>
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
