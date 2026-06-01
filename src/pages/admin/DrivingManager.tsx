import React, { useState, useEffect } from 'react';
import { 
  collection, 
  getDocs, 
  addDoc, 
  setDoc, 
  doc, 
  deleteDoc, 
  updateDoc 
} from 'firebase/firestore';
import { db, logAdminActivity } from '../../lib/firebase';
import CloudinaryUploadButton from '../../components/CloudinaryUploadButton';
import LucideIcon from '../../components/LucideIcon';

const PRE_ICONS = ["Compass", "ShieldAlert", "Gauge", "CheckCircle", "Car", "GraduationCap"];

export default function DrivingManager() {
  const [activeSubTab, setActiveSubTab] = useState<'services' | 'packages' | 'instructors' | 'faqs'>('services');
  const [loading, setLoading] = useState(true);

  // Lists
  const [services, setServices] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  const [instructors, setInstructors] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);

  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Multi-Form Edit States
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Individual Form Fields
  // 1. Service Form
  const [serviceForm, setServiceForm] = useState({
    name: '',
    description: '',
    iconName: 'Car',
    duration: '',
    price: 0,
    priceBadge: '',
    displayOrder: 1,
    active: true,
    imageUrl: ''
  });

  // 2. Package Form
  const [pkgForm, setPkgForm] = useState<{
    name: string;
    hoursIncluded: number;
    price: number;
    isRecommended: boolean;
    displayOrder: number;
    active: boolean;
    features: string[];
  }>({
    name: '',
    hoursIncluded: 10,
    price: 499,
    isRecommended: false,
    displayOrder: 1,
    active: true,
    features: []
  });
  const [newFeatureText, setNewFeatureText] = useState('');

  // 3. Instructor Form
  const [insForm, setInsForm] = useState({
    name: '',
    title: '',
    experience: '',
    bio: '',
    photoUrl: '',
    availability: 'Available' as 'Available' | 'Busy' | 'On Leave',
    displayOrder: 1,
    active: true
  });

  // 4. FAQ Form
  const [faqForm, setFaqForm] = useState({
    question: '',
    answer: '',
    displayOrder: 1,
    active: true
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const [serSnap, pkgSnap, insSnap, faqSnap] = await Promise.all([
        getDocs(collection(db, 'drivingServices')),
        getDocs(collection(db, 'drivingPackages')),
        getDocs(collection(db, 'drivingInstructors')),
        getDocs(collection(db, 'drivingFaqs'))
      ]);

      setServices(serSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.displayOrder - b.displayOrder));
      setPackages(pkgSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.displayOrder - b.displayOrder));
      setInstructors(insSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.displayOrder - b.displayOrder));
      setFaqs(faqSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.displayOrder - b.displayOrder));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForms = () => {
    setEditingId(null);
    setShowForm(false);
    setServiceForm({ name: '', description: '', iconName: 'Car', duration: '', price: 0, priceBadge: '', displayOrder: 1, active: true, imageUrl: '' });
    setPkgForm({ name: '', hoursIncluded: 10, price: 499, isRecommended: false, displayOrder: 1, active: true, features: [] });
    setInsForm({ name: '', title: '', experience: '', bio: '', photoUrl: '', availability: 'Available', displayOrder: 1, active: true });
    setFaqForm({ question: '', answer: '', displayOrder: 1, active: true });
  };

  // --- SERVICE ACTIONS ---
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'drivingServices', editingId), serviceForm);
        await logAdminActivity('UPDATE', 'drivingServices', `Updated service item: ${serviceForm.name}`);
      } else {
        await addDoc(collection(db, 'drivingServices'), serviceForm);
        await logAdminActivity('CREATE', 'drivingServices', `Created service item: ${serviceForm.name}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("Error writing Driving Service.");
    }
  };

  const handleDeleteService = async (id: string, name: string) => {
    if (!confirm(`Delete driving service "${name}"?`)) return;
    try {
      await deleteDoc(doc(db, 'drivingServices', id));
      await logAdminActivity('DELETE', 'drivingServices', `Deleted service item: ${name}`);
      loadData();
    } catch (err) {
      alert("Removal failed.");
    }
  };

  // --- PACKAGE ACTIONS ---
  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'drivingPackages', editingId), pkgForm);
        await logAdminActivity('UPDATE', 'drivingPackages', `Updated package: ${pkgForm.name}`);
      } else {
        await addDoc(collection(db, 'drivingPackages'), pkgForm);
        await logAdminActivity('CREATE', 'drivingPackages', `Created package: ${pkgForm.name}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("Error saving Package.");
    }
  };

  const handleDuplicatePackage = async (item: any) => {
    try {
      const duplicatedItem = {
        ...item,
        name: `${item.name} - Duplicate Copy`,
        isRecommended: false,
        displayOrder: (item.displayOrder || 1) + 1
      };
      delete duplicatedItem.id; // remove id to trigger auto-id in addDoc
      await addDoc(collection(db, 'drivingPackages'), duplicatedItem);
      await logAdminActivity('CREATE', 'drivingPackages', `Duplicated package config: ${item.name}`);
      loadData();
    } catch (err) {
      alert("Duplicate failed.");
    }
  };

  const handleToggleRecommended = async (id: string, prevState: boolean) => {
    try {
      await updateDoc(doc(db, 'drivingPackages', id), { isRecommended: !prevState });
      await logAdminActivity('UPDATE', 'drivingPackages', `Toggled recommended status of package: ${id}`);
      loadData();
    } catch (err) {
      alert("Error updating recommended lock.");
    }
  };

  const handleDeletePackage = async (id: string, name: string) => {
    if (!confirm(`Delete package "${name}"?`)) return;
    try {
      await deleteDoc(doc(db, 'drivingPackages', id));
      await logAdminActivity('DELETE', 'drivingPackages', `Deleted package: ${name}`);
      loadData();
    } catch (err) {
      alert("Removal failed.");
    }
  };

  const addPkgFeature = () => {
    if (!newFeatureText.trim()) return;
    setPkgForm(prev => ({
      ...prev,
      features: [...prev.features, newFeatureText.trim()]
    }));
    setNewFeatureText('');
  };

  const removePkgFeature = (idxToRemove: number) => {
    setPkgForm(prev => ({
      ...prev,
      features: prev.features.filter((_, idx) => idx !== idxToRemove)
    }));
  };

  // --- INSTRUCTOR ACTIONS ---
  const handleSaveInstructor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'drivingInstructors', editingId), insForm);
        await logAdminActivity('UPDATE', 'drivingInstructors', `Updated instructor: ${insForm.name}`);
      } else {
        await addDoc(collection(db, 'drivingInstructors'), insForm);
        await logAdminActivity('CREATE', 'drivingInstructors', `Created instructor: ${insForm.name}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("Error saving Instructor.");
    }
  };

  const handleDeleteInstructor = async (id: string, name: string) => {
    if (!confirm(`Delete instructor record for "${name}"?`)) return;
    try {
      await deleteDoc(doc(db, 'drivingInstructors', id));
      await logAdminActivity('DELETE', 'drivingInstructors', `Deleted instructor profile: ${name}`);
      loadData();
    } catch (err) {
      alert("Removal failed.");
    }
  };

  // --- FAQ ACTIONS ---
  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'drivingFaqs', editingId), faqForm);
        await logAdminActivity('UPDATE', 'drivingFaqs', `Updated academy FAQ: ${faqForm.question}`);
      } else {
        await addDoc(collection(db, 'drivingFaqs'), faqForm);
        await logAdminActivity('CREATE', 'drivingFaqs', `Created academy FAQ: ${faqForm.question}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("Error saving FAQ.");
    }
  };

  const handleDeleteFaq = async (id: string, question: string) => {
    if (!confirm(`Delete FAQ: "${question}"?`)) return;
    try {
      await deleteDoc(doc(db, 'drivingFaqs', id));
      await logAdminActivity('DELETE', 'drivingFaqs', `Deleted FAQ card: ${question}`);
      loadData();
    } catch (err) {
      alert("Deletion failed.");
    }
  };

  // Filtering list
  const getFilteredList = (list: any[]) => {
    return list.filter(item => {
      const matchSearch = (item.name || item.title || item.question || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = statusFilter === 'all' 
        ? true 
        : statusFilter === 'active' 
          ? item.active === true 
          : item.active === false;
      return matchSearch && matchStatus;
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 text-slate-500 animate-pulse space-y-4">
        <div className="w-10 h-10 border-4 border-t-teal-700 border-slate-205 rounded-full animate-spin" />
        <div className="text-xs">Connecting J&S Driving Academy database...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display font-black text-2xl text-slate-800 tracking-tight">
            Driving School Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Maintain dynamic courses, bundle package details, active safety instructors, and FAQs.
          </p>
        </div>
        
        {!showForm && (
          <button
            onClick={() => { resetForms(); setShowForm(true); }}
            className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-4 py-3 rounded-xl flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
          >
            <LucideIcon name="X" size={14} className="rotate-45" />
            Add New Item
          </button>
        )}
      </div>

      {/* Sub tabs lists */}
      <div className="flex border-b border-slate-200">
        {[
          { id: 'services', label: 'Safety Service Courses', icon: 'Car' },
          { id: 'packages', label: 'Trained Driving Packages', icon: 'Award' },
          { id: 'instructors', label: 'Certified Safety Guides', icon: 'Users' },
          { id: 'faqs', label: 'FAQ Inquiries', icon: 'FileText' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveSubTab(tab.id as any); resetForms(); }}
            className={`px-5 py-3.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === tab.id 
                ? 'border-teal-600 text-teal-600 bg-teal-50/5' 
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <LucideIcon name={tab.icon} size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Form Area Wrapper */}
      {showForm && (
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm max-w-2xl">
          
          {/* SERVICE FORM */}
          {activeSubTab === 'services' && (
            <form onSubmit={handleSaveService} className="space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingId ? "Edit Driving Course" : "Create New Safety Course"}
              </h3>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Course Name / Title</label>
                <input
                  type="text" required value={serviceForm.name}
                  onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-250 border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-505 h-10"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Icon Representation</label>
                <select
                  value={serviceForm.iconName}
                  onChange={(e) => setServiceForm({ ...serviceForm, iconName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 h-10 text-slate-800"
                >
                  {PRE_ICONS.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Course Wording / Description</label>
                <textarea
                  rows={3} required value={serviceForm.description}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Duration Metric (e.g. 10 Hours)</label>
                  <input
                    type="text" required value={serviceForm.duration}
                    onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Base Price ($ Number)</label>
                  <input
                    type="number" required value={serviceForm.price}
                    onChange={(e) => setServiceForm({ ...serviceForm, price: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none h-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Promotional Badge (e.g. Popular)</label>
                  <input
                    type="text" value={serviceForm.priceBadge}
                    onChange={(e) => setServiceForm({ ...serviceForm, priceBadge: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Order Sequence (Number)</label>
                  <input
                    type="number" value={serviceForm.displayOrder}
                    onChange={(e) => setServiceForm({ ...serviceForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
              </div>

              <CloudinaryUploadButton
                value={serviceForm.imageUrl}
                onChange={(url) => setServiceForm({ ...serviceForm, imageUrl: url })}
                label="Course Header Graphic (Unsigned Preset widget)"
              />

              <div className="flex gap-2">
                <input
                  type="checkbox" id="scActive" checked={serviceForm.active}
                  onChange={(e) => setServiceForm({ ...serviceForm, active: e.target.checked })}
                  className="w-4 h-4 text-teal-600 border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="scActive" className="font-semibold text-slate-700 cursor-pointer">Active in Registry</label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-2.5 rounded-xl cursor-pointer">Update Course</button>
                <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
              </div>
            </form>
          )}

          {/* PACKAGE FORM */}
          {activeSubTab === 'packages' && (
            <form onSubmit={handleSavePackage} className="space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingId ? "Edit Driving Package" : "Publish Dynamic Training Package"}
              </h3>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Package Name</label>
                <input
                  type="text" required value={pkgForm.name}
                  onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-205 border-slate-200 rounded-xl p-3 h-10"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Hours Volume Included</label>
                  <input
                    type="number" required value={pkgForm.hoursIncluded}
                    onChange={(e) => setPkgForm({ ...pkgForm, hoursIncluded: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Retail Price ($ Number)</label>
                  <input
                    type="number" required value={pkgForm.price}
                    onChange={(e) => setPkgForm({ ...pkgForm, price: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Render Display Order</label>
                  <input
                    type="number" value={pkgForm.displayOrder}
                    onChange={(e) => setPkgForm({ ...pkgForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="flex flex-col justify-end gap-2 shrink-0">
                  <div className="flex gap-2">
                    <input
                      type="checkbox" id="isRec" checked={pkgForm.isRecommended}
                      onChange={(e) => setPkgForm({ ...pkgForm, isRecommended: e.target.checked })}
                      className="w-4 h-4 text-teal-600 rounded cursor-pointer"
                    />
                    <label htmlFor="isRec" className="font-semibold text-slate-700 cursor-pointer">Best Value Accent</label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="checkbox" id="actPkg" checked={pkgForm.active}
                      onChange={(e) => setPkgForm({ ...pkgForm, active: e.target.checked })}
                      className="w-4 h-4 text-teal-600 rounded cursor-pointer"
                    />
                    <label htmlFor="actPkg" className="font-semibold text-slate-700 cursor-pointer">Published Active</label>
                  </div>
                </div>
              </div>

              {/* FEATURES MANAGEMENT LIST */}
              <div className="space-y-2 border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <label className="font-bold text-slate-800 block">Curriculum Features / Milestones</label>
                
                <div className="flex gap-2">
                  <input
                    type="text" placeholder="e.g. 5 practice mock tests"
                    value={newFeatureText} onChange={(e) => setNewFeatureText(e.target.value)}
                    className="flex-grow bg-white border border-slate-250 border-slate-200 rounded-xl px-3 h-10"
                  />
                  <button
                    type="button" onClick={addPkgFeature}
                    className="bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs px-4 rounded-xl cursor-pointer transition-colors"
                  >
                    Add Tags
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {pkgForm.features.map((feat, idx) => (
                    <span 
                      key={idx} 
                      className="bg-white border border-slate-200 text-slate-700 rounded-full px-3 py-1 text-[10px] flex items-center gap-1.5"
                    >
                      {feat}
                      <button
                        type="button" onClick={() => removePkgFeature(idx)}
                        className="text-red-500 hover:text-red-700 font-bold"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {pkgForm.features.length === 0 && (
                    <span className="text-[10px] text-slate-400">No features assigned yet. Add some above.</span>
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-2.5 rounded-xl">Save Package</button>
                <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
              </div>
            </form>
          )}

          {/* INSTRUCTOR FORM */}
          {activeSubTab === 'instructors' && (
            <form onSubmit={handleSaveInstructor} className="space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingId ? "Edit Instructor Record" : "Enroll Driving Instructor"}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Full Legal Name</label>
                  <input
                    type="text" required value={insForm.name}
                    onChange={(e) => setInsForm({ ...insForm, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Speciality / Focus Title</label>
                  <input
                    type="text" required placeholder="e.g. Highway mastery"
                    value={insForm.title}
                    onChange={(e) => setInsForm({ ...insForm, title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Years of Active Experience</label>
                  <input
                    type="text" required placeholder="e.g. 15 Years"
                    value={insForm.experience}
                    onChange={(e) => setInsForm({ ...insForm, experience: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Instructor Availability Status</label>
                  <select
                    value={insForm.availability}
                    onChange={(e) => setInsForm({ ...insForm, availability: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 h-10 text-slate-800 font-sans"
                  >
                    <option value="Available">Available</option>
                    <option value="Busy">Busy</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Professional Bio & Philosophy</label>
                <textarea
                  rows={3} value={insForm.bio}
                  onChange={(e) => setInsForm({ ...insForm, bio: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 items-end">
                <CloudinaryUploadButton
                  value={insForm.photoUrl}
                  onChange={(url) => setInsForm({ ...insForm, photoUrl: url })}
                  label="Instructor Face Portrait"
                />
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Display Rank Sequence</label>
                  <input
                    type="number" value={insForm.displayOrder}
                    onChange={(e) => setInsForm({ ...insForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
              </div>

              <div className="flex gap-2 py-2">
                <input
                  type="checkbox" id="insAct" checked={insForm.active}
                  onChange={(e) => setInsForm({ ...insForm, active: e.target.checked })}
                  className="w-4 h-4 text-teal-600 rounded cursor-pointer"
                />
                <label htmlFor="insAct" className="font-semibold text-slate-700 cursor-pointer">Publish Active</label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-2.5 rounded-xl">Save Instructor</button>
                <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
              </div>
            </form>
          )}

          {/* FAQ FORM */}
          {activeSubTab === 'faqs' && (
            <form onSubmit={handleSaveFaq} className="space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingId ? "Edit Academy FAQ" : "Publish FAQ Card"}
              </h3>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">FAQ Question</label>
                <input
                  type="text" required placeholder="e.g. What is the cancellation policy?"
                  value={faqForm.question}
                  onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">FAQ Answer</label>
                <textarea
                  rows={4} required placeholder="Detailed answers regarding policy..."
                  value={faqForm.answer}
                  onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Sort Display order</label>
                  <input
                    type="number" value={faqForm.displayOrder}
                    onChange={(e) => setFaqForm({ ...faqForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox" id="faqAct" checked={faqForm.active}
                    onChange={(e) => setFaqForm({ ...faqForm, active: e.target.checked })}
                    className="w-4 h-4 text-teal-600 rounded cursor-pointer"
                  />
                  <label htmlFor="faqAct" className="font-semibold text-[#1a365d] font-bold cursor-pointer">Active Published</label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-2.5 rounded-xl">Save FAQ</button>
                <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
              </div>
            </form>
          )}

        </div>
      )}

      {/* FILTER AND LISTING AREA */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
        
        {/* Search controls row */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <span className="absolute left-3.5 top-3.5 text-slate-400">
              <LucideIcon name="Compass" size={14} className="rotate-45" />
            </span>
            <input
              type="text" placeholder="Search entries by title/name..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-teal-500 h-[42px]"
            />
          </div>

          <div className="flex gap-2 shrink-0">
            <select
              value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 text-xs rounded-xl px-4 py-2 h-[42px] focus:outline-none"
            >
              <option value="all">Status: All</option>
              <option value="active">Active Only</option>
              <option value="inactive">Unpublished Only</option>
            </select>
          </div>
        </div>

        {/* COMPILING RENDER GRID BASED ON TAB */}
        <div className="overflow-x-auto">
          
          {/* 1. SERVICES LIST */}
          {activeSubTab === 'services' && (
            <table className="w-full text-left border-collapse text-xs divide-y divide-slate-100">
              <thead>
                <tr className="bg-slate-50/40 text-slate-500 font-bold">
                  <th className="p-4">Rank No</th>
                  <th className="p-4">Icon</th>
                  <th className="p-4">Course Name</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4">Retail Price</th>
                  <th className="p-4">Active</th>
                  <th className="p-4 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-10s divide-slate-100">
                {getFilteredList(services).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/20">
                    <td className="p-4 font-mono font-medium">{item.displayOrder}</td>
                    <td className="p-4 text-teal-600"><LucideIcon name={item.iconName || 'Compass'} size={16} /></td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800 font-display">{item.name}</div>
                      {item.imageUrl && <span className="text-[9px] bg-sky-50 text-sky-600 font-bold rounded px-1 mt-0.5 inline-block">Cloudinary Image Loaded</span>}
                    </td>
                    <td className="p-4 text-slate-550 text-slate-500 font-medium">{item.duration}</td>
                    <td className="p-4 font-bold font-mono text-[#ed8936]">${item.price}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono ${
                        item.active !== false ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                      }`}>{item.active !== false ? 'ACTIVE' : 'DRAFT'}</span>
                    </td>
                    <td className="p-4 text-right space-x-2 font-bold select-none shrink-0 border-collapse">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setServiceForm({
                            name: item.name || '',
                            description: item.description || '',
                            iconName: item.iconName || 'Car',
                            duration: item.duration || '',
                            price: item.price || 0,
                            priceBadge: item.priceBadge || '',
                            displayOrder: item.displayOrder || 1,
                            active: item.active !== false,
                            imageUrl: item.imageUrl || ''
                          });
                          setShowForm(true);
                        }}
                        className="text-teal-650 text-teal-600 hover:text-teal-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteService(item.id, item.name)}
                        className="text-red-500 hover:text-red-650"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* 2. PACKAGES LIST */}
          {activeSubTab === 'packages' && (
            <table className="w-full text-left border-collapse text-xs divide-y divide-slate-100">
              <thead>
                <tr className="bg-slate-50/40 text-slate-500 font-bold">
                  <th className="p-4">Rank No</th>
                  <th className="p-4">Package</th>
                  <th className="p-4">Hours</th>
                  <th className="p-4">Retail Price</th>
                  <th className="p-4">Best Value</th>
                  <th className="p-4">Publish</th>
                  <th className="p-4 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {getFilteredList(packages).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/10">
                    <td className="p-4 font-mono">{item.displayOrder}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800 font-display">{item.name}</div>
                      <div className="text-[10px] text-slate-400 mt-1">{item.features?.length || 0} features added</div>
                    </td>
                    <td className="p-4 font-mono font-bold text-slate-650 text-slate-600">{item.hoursIncluded} hrs</td>
                    <td className="p-4 font-bold font-mono text-[#ed8936]">${item.price}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleRecommended(item.id, item.isRecommended === true)}
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full cursor-pointer select-none transition-colors border ${
                          item.isRecommended 
                            ? 'bg-amber-100/40 border-amber-300 text-amber-700 font-extrabold' 
                            : 'bg-slate-100 border-slate-200 text-slate-400'
                        }`}
                      >
                        {item.isRecommended ? 'HIGH ACCENT' : 'STANDARD'}
                      </button>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        item.active !== false ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-650'
                      }`}>{item.active !== false ? 'ACTIVE' : 'DRAFT'}</span>
                    </td>
                    <td className="p-4 text-right space-x-2 font-mono text-[10px]">
                      <button
                        onClick={() => handleDuplicatePackage(item)}
                        className="text-indigo-600 hover:text-indigo-850 font-bold"
                        title="Duplicate package parameters"
                      >
                        Clone
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setPkgForm({
                            name: item.name || '',
                            hoursIncluded: item.hoursIncluded || 10,
                            price: item.price || 499,
                            isRecommended: item.isRecommended === true,
                            displayOrder: item.displayOrder || 1,
                            active: item.active !== false,
                            features: item.features || []
                          });
                          setShowForm(true);
                        }}
                        className="text-teal-600 hover:text-teal-800 font-bold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeletePackage(item.id, item.name)}
                        className="text-red-500 hover:text-red-700 font-bold"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* 3. INSTRUCTORS LIST */}
          {activeSubTab === 'instructors' && (
            <table className="w-full text-left border-collapse text-xs divide-y divide-slate-105 divide-slate-100">
              <thead>
                <tr className="bg-slate-50/40 text-slate-505 text-slate-500 font-bold col-span-3">
                  <th className="p-4">Sequence</th>
                  <th className="p-4">Photo</th>
                  <th className="p-4">Instructor</th>
                  <th className="p-4">Title Speciality</th>
                  <th className="p-4">Availability</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {getFilteredList(instructors).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/10">
                    <td className="p-4 font-mono">{item.displayOrder}</td>
                    <td className="p-4">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-150 bg-slate-200">
                        <img src={item.photoUrl} alt="Instructor avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    </td>
                    <td className="p-4 font-bold text-slate-800 font-display">
                      {item.name}
                      <span className="text-[10px] font-mono text-slate-400 font-light block mt-0.5">{item.experience} Exp.</span>
                    </td>
                    <td className="p-4 text-slate-500 text-slate-600">{item.title}</td>
                    <td className="p-4 font-bold text-[10px]">
                      <span className={`px-2 py-0.5 rounded-full ${
                        item.availability === 'Available' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-700'
                      }`}>
                        {item.availability}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        item.active !== false ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-650'
                      }`}>{item.active !== false ? 'PUBLISHED' : 'DRAFT'}</span>
                    </td>
                    <td className="p-4 text-right space-x-2 font-semibold">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setInsForm({
                            name: item.name || '',
                            title: item.title || '',
                            experience: item.experience || '',
                            bio: item.bio || '',
                            photoUrl: item.photoUrl || '',
                            availability: item.availability || 'Available',
                            displayOrder: item.displayOrder || 1,
                            active: item.active !== false
                          });
                          setShowForm(true);
                        }}
                        className="text-teal-600 hover:text-teal-850"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteInstructor(item.id, item.name)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* 4. FAQs LIST */}
          {activeSubTab === 'faqs' && (
            <table className="w-full text-left border-collapse text-xs divide-y divide-slate-100">
              <thead>
                <tr className="bg-slate-50/40 text-slate-500 font-bold">
                  <th className="p-4">Rank No</th>
                  <th className="p-4">Question</th>
                  <th className="p-4">Answer Snippet</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {getFilteredList(faqs).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/10">
                    <td className="p-4 font-mono">{item.displayOrder}</td>
                    <td className="p-4 font-semibold text-slate-800 font-sans">{item.question}</td>
                    <td className="p-4 text-slate-500 truncate max-w-xs">{item.answer}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        item.active !== false ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-650'
                      }`}>{item.active !== false ? 'ACTIVE' : 'DRAFT'}</span>
                    </td>
                    <td className="p-4 text-right space-x-2 font-bold">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setFaqForm({
                            question: item.question || '',
                            answer: item.answer || '',
                            displayOrder: item.displayOrder || 1,
                            active: item.active !== false
                          });
                          setShowForm(true);
                        }}
                        className="text-teal-650 text-teal-600 hover:text-teal-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteFaq(item.id, item.question)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>

    </div>
  );
}
