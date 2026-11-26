import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Code2,
  FolderKanban,
  ShieldCheck,
  Plus,
  Edit2,
  Trash2,
  X,
  Check,
  Search,
  Sparkles,
  Layers,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import skillService from '../services/skillService';
import { MASTER_SKILLS_DATA, SKILL_CATEGORIES } from '../data/masterSkills';
import SkillIcon from '../components/SkillIcon';

export default function Skills() {
  const [skillsList, setSkillsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  // Add / Edit Custom Skill Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Frontend');
  const [formProficiency, setFormProficiency] = useState(90);
  const [isSaving, setIsSaving] = useState(false);

  // Master Skills Catalog Modal
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCategory, setCatalogCategory] = useState('All');
  const [selectedMasterSkills, setSelectedMasterSkills] = useState([]);
  const [customProficiencies, setCustomProficiencies] = useState({});
  const [isBatchAdding, setIsBatchAdding] = useState(false);

  // Show Toast
  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3500);
  };

  // Fetch Skills from Backend
  const loadSkills = async () => {
    setIsLoading(true);
    try {
      const response = await skillService.getSkills();
      if (response?.data && Array.isArray(response.data)) {
        setSkillsList(response.data);
      }
    } catch (err) {
      console.warn('[Skills] Failed to load from backend:', err.message);
      setSkillsList([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  // Quick lookup of skills already in portfolio
  const existingSkillNamesSet = useMemo(() => {
    return new Set(skillsList.map((s) => s.name.toLowerCase()));
  }, [skillsList]);

  // Derived Category Lists
  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Mobile', 'DevOps', 'Tools'];

  // Filtered skills for main grid
  const filteredSkills =
    activeTab === 'All'
      ? skillsList
      : skillsList.filter((s) => s.category?.toLowerCase() === activeTab.toLowerCase());

  // Filtered master catalog items
  const filteredCatalogSkills = useMemo(() => {
    return MASTER_SKILLS_DATA.filter((skill) => {
      const matchesSearch =
        skill.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
        skill.category.toLowerCase().includes(catalogSearch.toLowerCase());
      const matchesCategory =
        catalogCategory === 'All' ||
        skill.category.toLowerCase() === catalogCategory.toLowerCase();
      return matchesSearch && matchesCategory;
    });
  }, [catalogSearch, catalogCategory]);

  // Dynamic Metrics
  const totalSkills = skillsList.length;
  const distinctCategories = new Set(skillsList.map((s) => s.category)).size;
  const avgProficiency =
    totalSkills > 0
      ? Math.round(skillsList.reduce((acc, curr) => acc + (Number(curr.proficiency) || 0), 0) / totalSkills)
      : 0;

  // Handlers for Add/Edit Custom Skill
  const handleOpenAddModal = () => {
    setEditingSkill(null);
    setFormName('');
    setFormCategory('Frontend');
    setFormProficiency(90);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (skill) => {
    setEditingSkill(skill);
    setFormName(skill.name);
    setFormCategory(skill.category || 'Frontend');
    setFormProficiency(skill.proficiency || 90);
    setIsModalOpen(true);
  };

  const handleSaveSkill = async (e) => {
    e.preventDefault();
    if (!formName.trim()) return;

    setIsSaving(true);
    try {
      if (editingSkill) {
        // Update Skill
        const id = editingSkill._id || editingSkill.id;
        await skillService.updateSkill(id, {
          name: formName.trim(),
          category: formCategory,
          proficiency: Number(formProficiency),
        });
        showToast(`Skill "${formName}" updated successfully!`);
        await loadSkills();
      } else {
        // Create Skill
        const matchedMaster = MASTER_SKILLS_DATA.find(
          (m) => m.name.toLowerCase() === formName.trim().toLowerCase()
        );

        await skillService.createSkill({
          name: formName.trim(),
          category: formCategory,
          proficiency: Number(formProficiency),
          iconType: matchedMaster?.iconType || formName.trim().toLowerCase().replace(/[^a-z0-9]/g, ''),
          color: matchedMaster?.color || '#3b82f6',
          badgeText: matchedMaster?.badgeText || '',
          badgeBg: matchedMaster?.badgeBg || '',
          badgeColor: matchedMaster?.badgeColor || '',
        });
        showToast(`Skill "${formName}" added to portfolio!`);
        await loadSkills();
      }
      setIsModalOpen(false);
    } catch (err) {
      showToast(err.message || 'Operation failed. Try again.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Skill
  const handleDeleteSkill = async (skill) => {
    if (!window.confirm(`Are you sure you want to remove "${skill.name}" from your portfolio?`)) {
      return;
    }

    try {
      const id = skill._id || skill.id;
      await skillService.deleteSkill(id);
      showToast(`Skill "${skill.name}" removed from portfolio.`);
      await loadSkills();
      setIsModalOpen(false);
    } catch (err) {
      showToast(err.message || 'Failed to delete skill.', 'error');
    }
  };

  // Master Catalog: Toggle Selection
  const toggleMasterSelect = (skillName) => {
    setSelectedMasterSkills((prev) =>
      prev.includes(skillName)
        ? prev.filter((name) => name !== skillName)
        : [...prev, skillName]
    );
  };

  // Master Catalog: 1-Click Add
  const handleQuickAddMaster = async (masterSkill) => {
    try {
      setIsBatchAdding(true);
      const proficiency = customProficiencies[masterSkill.name] || masterSkill.defaultProficiency || 90;

      await skillService.createSkill({
        name: masterSkill.name,
        category: masterSkill.category,
        proficiency,
        iconType: masterSkill.iconType,
        color: masterSkill.color,
        badgeText: masterSkill.badgeText || '',
        badgeBg: masterSkill.badgeBg || '',
        badgeColor: masterSkill.badgeColor || '',
      });

      showToast(`"${masterSkill.name}" added to portfolio!`);
      await loadSkills();
    } catch (err) {
      showToast(err.message || 'Failed to add skill.', 'error');
    } finally {
      setIsBatchAdding(false);
    }
  };

  // Master Catalog: Batch Save Selected
  const handleBatchSaveMaster = async () => {
    if (selectedMasterSkills.length === 0) return;

    setIsBatchAdding(true);
    try {
      const skillsToBatch = selectedMasterSkills.map((name) => {
        const master = MASTER_SKILLS_DATA.find((m) => m.name === name);
        const proficiency = customProficiencies[name] || master?.defaultProficiency || 90;
        return {
          name: master.name,
          category: master.category,
          proficiency,
          iconType: master.iconType,
          color: master.color,
          badgeText: master.badgeText || '',
          badgeBg: master.badgeBg || '',
          badgeColor: master.badgeColor || '',
        };
      });

      await skillService.batchAddSkills(skillsToBatch);
      showToast(`Successfully added ${skillsToBatch.length} skills to portfolio!`);
      setSelectedMasterSkills([]);
      await loadSkills();
      setIsCatalogOpen(false);
    } catch (err) {
      showToast(err.message || 'Batch addition failed.', 'error');
    } finally {
      setIsBatchAdding(false);
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Toast Notification */}
      {notification.show && (
        <div
          className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 border text-xs sm:text-sm font-semibold transition-all animate-in slide-in-from-top-4 ${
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight leading-tight flex items-center gap-2.5">
            <span>Skills Management</span>
            {isLoading && <RefreshCw className="w-4 h-4 animate-spin text-slate-400" />}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
            Manage, customize, and sync your technical skills directly with your public portfolio.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Master Skills Catalog Button */}
          <button
            onClick={() => setIsCatalogOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-xs font-semibold shadow-sm flex items-center gap-2 cursor-pointer transition-all active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>Master Skills Catalog</span>
          </button>

          {/* Add Custom Skill Button */}
          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom</span>
          </button>
        </div>
      </div>

      {/* 2. Top Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
        {/* Card 1: Total Skills */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {totalSkills}
            </h3>
            <p className="text-xs text-slate-500 font-medium">Active Portfolio Skills</p>
          </div>
        </div>

        {/* Card 2: Categories */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center shrink-0">
            <FolderKanban className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {distinctCategories}
            </h3>
            <p className="text-xs text-slate-500 font-medium">Distinct Categories</p>
          </div>
        </div>

        {/* Card 3: Avg Proficiency */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {avgProficiency}%
            </h3>
            <p className="text-xs text-slate-500 font-medium">Avg Proficiency</p>
          </div>
        </div>
      </div>

      {/* 3. Category Filter Tabs */}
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

      {/* 4. Skills Grid */}
      {filteredSkills.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200/80">
          <p className="text-slate-500 text-sm font-medium">
            No skills found in category &ldquo;{activeTab}&rdquo;.
          </p>
          <button
            onClick={() => setIsCatalogOpen(true)}
            className="mt-3 px-4 py-2 rounded-xl bg-black text-white text-xs font-semibold cursor-pointer"
          >
            Add from Master Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill._id || skill.id || skill.name}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between space-y-4 group"
            >
              {/* Top row: Brand Icon + Skill Name */}
              <div className="flex items-center gap-3">
                <SkillIcon
                  iconType={skill.iconType}
                  name={skill.name}
                  color={skill.color}
                  badgeText={skill.badgeText}
                  badgeBg={skill.badgeBg}
                  badgeColor={skill.badgeColor}
                />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 tracking-tight truncate group-hover:text-black">
                    {skill.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium">{skill.category}</p>
                </div>
              </div>

              {/* Bottom row: Percentage + Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-lg">
                  {skill.proficiency}%
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEditModal(skill)}
                    className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-200/80 text-slate-600 hover:text-black transition-colors cursor-pointer"
                    title="Edit Skill"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteSkill(skill)}
                    className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer"
                    title="Delete Skill"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. MASTER SKILLS CATALOG MODAL / DIRECTORY                     */}
      {/* ============================================================== */}
      {isCatalogOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs animate-in fade-in overflow-y-auto"
            onClick={() => setIsCatalogOpen(false)}
          >
            <div
              className="w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto relative z-10"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-violet-600 flex items-center justify-center text-white shadow-xs">
                  <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Master Technical Skills Catalog
                  </h3>
                  <p className="text-xs text-slate-500 font-normal">
                    Browse global technologies, customize proficiency, and save directly to your live portfolio.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsCatalogOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-black hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="p-4 sm:p-5 border-b border-slate-100 space-y-3 shrink-0 bg-white">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Search 70+ master skills (e.g. Docker, Python, AWS, Flutter, Mongo)..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-black"
                  />
                  {catalogSearch && (
                    <button
                      onClick={() => setCatalogSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-black"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Batch Action Status */}
                {selectedMasterSkills.length > 0 && (
                  <button
                    onClick={handleBatchSaveMaster}
                    disabled={isBatchAdding}
                    className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
                  >
                    {isBatchAdding ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Check className="w-4 h-4 text-emerald-400" />
                    )}
                    <span>Save Selected ({selectedMasterSkills.length}) to Portfolio</span>
                  </button>
                )}
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCatalogCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      catalogCategory === cat
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Catalog Grid (Scrollable) */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-50/40">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {filteredCatalogSkills.map((master) => {
                  const isAlreadyAdded = existingSkillNamesSet.has(master.name.toLowerCase());
                  const isSelected = selectedMasterSkills.includes(master.name);
                  const currentProf =
                    customProficiencies[master.name] || master.defaultProficiency || 90;

                  return (
                    <div
                      key={master.name}
                      className={`relative bg-white rounded-2xl p-3.5 border transition-all flex flex-col justify-between space-y-3 ${
                        isAlreadyAdded
                          ? 'border-emerald-200 bg-emerald-50/20'
                          : isSelected
                          ? 'border-black ring-1 ring-black bg-slate-50'
                          : 'border-slate-200 hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      {/* Top: Icon + Name + Selection/Badge */}
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <SkillIcon
                            iconType={master.iconType}
                            name={master.name}
                            color={master.color}
                            badgeText={master.badgeText}
                            badgeBg={master.badgeBg}
                            badgeColor={master.badgeColor}
                            size="md"
                          />
                          <div className="min-w-0">
                            <h5 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight truncate">
                              {master.name}
                            </h5>
                            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                              {master.category}
                            </span>
                          </div>
                        </div>

                        {/* Top Right: Status or Checkbox */}
                        {isAlreadyAdded ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 shrink-0">
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>In Portfolio</span>
                          </span>
                        ) : (
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleMasterSelect(master.name)}
                            className="w-4 h-4 rounded text-black accent-black cursor-pointer shrink-0 mt-1"
                          />
                        )}
                      </div>

                      {/* Middle: Proficiency Slider (Adjustable before adding) */}
                      {!isAlreadyAdded && (
                        <div className="space-y-1 pt-1 border-t border-slate-100">
                          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                            <span>Proficiency</span>
                            <span className="font-bold text-slate-900">{currentProf}%</span>
                          </div>
                          <input
                            type="range"
                            min="50"
                            max="100"
                            value={currentProf}
                            onChange={(e) =>
                              setCustomProficiencies((prev) => ({
                                ...prev,
                                [master.name]: Number(e.target.value),
                              }))
                            }
                            className="w-full accent-black h-1 bg-slate-200 rounded-lg cursor-pointer"
                          />
                        </div>
                      )}

                      {/* Bottom Action: 1-Click Add */}
                      {!isAlreadyAdded ? (
                        <button
                          onClick={() => handleQuickAddMaster(master)}
                          disabled={isBatchAdding}
                          className="w-full py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-black hover:text-white text-slate-800 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Portfolio</span>
                        </button>
                      ) : (
                        <div className="text-[11px] text-slate-400 font-medium text-center py-1">
                          Active in Portfolio
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between shrink-0 bg-white">
              <span className="text-xs text-slate-500 font-medium">
                Showing {filteredCatalogSkills.length} master skills • {selectedMasterSkills.length} selected
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsCatalogOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
                {selectedMasterSkills.length > 0 && (
                  <button
                    onClick={handleBatchSaveMaster}
                    disabled={isBatchAdding}
                    className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs flex items-center gap-2 cursor-pointer"
                  >
                    {isBatchAdding && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                    <span>Save Selected ({selectedMasterSkills.length})</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ============================================================== */}
      {/* 6. ADD / EDIT SKILL MODAL                                      */}
      {/* ============================================================== */}
      {isModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in overflow-y-auto"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden my-auto relative z-10"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                {editingSkill ? `Edit "${editingSkill.name}"` : 'Add Custom Skill'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-black hover:bg-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveSkill} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Skill Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Next.js, Docker, Python"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Category</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-medium focus:outline-none focus:border-slate-400"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="Mobile">Mobile</option>
                  <option value="DevOps">DevOps</option>
                  <option value="Tools">Tools</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">Proficiency (%)</label>
                  <span className="text-xs font-bold text-slate-900">{formProficiency}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={formProficiency}
                  onChange={(e) => setFormProficiency(e.target.value)}
                  className="w-full accent-black cursor-pointer"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-2">
                {editingSkill && (
                  <button
                    type="button"
                    onClick={() => handleDeleteSkill(editingSkill)}
                    className="px-3 py-2 rounded-xl text-rose-500 hover:bg-rose-50 text-xs font-semibold transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-3.5 py-2 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
                  >
                    {isSaving ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Check className="w-3.5 h-3.5" />
                    )}
                    <span>{editingSkill ? 'Save Changes' : 'Add Skill'}</span>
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
