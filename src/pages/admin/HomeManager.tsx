import React, { useState, useEffect } from 'react';
import { 
  doc, 
  getDoc, 
  setDoc, 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  writeBatch 
} from 'firebase/firestore';
import { db, logAdminActivity } from '../../lib/firebase';
import CloudinaryUploadButton from '../../components/CloudinaryUploadButton';
import LucideIcon from '../../components/LucideIcon';

// Predefined lists of dynamic icons available in LucideIcon.tsx
const AVAILABLE_ICONS = [
  "Compass", "ShieldAlert", "Gauge", "CheckCircle", "TrendingUp",
  "Layers", "BadgePercent", "Briefcase", "Home", "Key", 
  "Users", "MapPin", "Calendar", "Award", "GraduationCap"
];

export default function HomeManager() {
  const [activeTab, setActiveTab] = useState<'heros' | 'why' | 'updates' | 'testimonials'>('heros');
  const [loading, setLoading] = useState(true);

  // 1. Hero Panels states
  const [drivingHero, setDrivingHero] = useState<any>({});
  const [reHero, setReHero] = useState<any>({});

  // 2. Why Choose Items states
  const [whyItems, setWhyItems] = useState<any[]>([]);
  const [editingWhy, setEditingWhy] = useState<any | null>(null);
  const [whyForm, setWhyForm] = useState({ title: '', description: '', iconName: 'Compass', displayOrder: 1 });

  // 3. New Updates states
  const [updates, setUpdates] = useState<any[]>([]);
  const [editingUpdate, setEditingUpdate] = useState<any | null>(null);
  const [updateForm, setUpdateForm] = useState({
    businessType: 'driving',
    title: '',
    description: '',
    badgeText: '',
    ctaLink: '',
    active: true
  });

  // 4. Testimonials review selection states
  const [allTestimonials, setAllTestimonials] = useState<any[]>([]);

  // Fetch all states
  const loadHomeConfig = async () => {
    try {
      setLoading(true);

      // Fetch Driving card
      const dhDoc = await getDoc(doc(db, 'homeDrivingCard', 'main'));
      if (dhDoc.exists()) setDrivingHero(dhDoc.data());

      // Fetch Real Estate card
      const rehDoc = await getDoc(doc(db, 'homeRealEstateCard', 'main'));
      if (rehDoc.exists()) setReHero(rehDoc.data());

      // Fetch Why Choose Items
      const whySnap = await getDocs(collection(db, 'whyChooseItems'));
      const whyList = whySnap.docs.map(d => ({ id: d.id, ...d.data() }));
      whyList.sort((a: any, b: any) => (a.displayOrder || 0) - (b.displayOrder || 0));
      setWhyItems(whyList);

      // Fetch Updates
      const updSnap = await getDocs(collection(db, 'updateCards'));
      const updList = updSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      setUpdates(updList);

      // Fetch testimonials list
      const testSnap = await getDocs(collection(db, 'testimonials'));
      const tList = testSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      setAllTestimonials(tList);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomeConfig();
  }, []);

  // --- Handlers ---

  // Save Heros
  const handleSaveHero = async (branch: 'driving' | 'realestate') => {
    try {
      const colName = branch === 'driving' ? 'homeDrivingCard' : 'homeRealEstateCard';
      const payload = branch === 'driving' ? drivingHero : reHero;
      
      await setDoc(doc(db, colName, 'main'), payload, { merge: true });
      await logAdminActivity('UPDATE', colName, `Updated home hero content for ${branch}`);
      alert("Hero configurations saved dynamically!");
    } catch (err) {
      alert("Save failed, check authorization permissions.");
    }
  };

  // Why Choose CRUD
  const handleSaveWhyItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingWhy) {
        await setDoc(doc(db, 'whyChooseItems', editingWhy.id), whyForm);
        await logAdminActivity('UPDATE', 'whyChooseItems', `Updated why choose item: ${whyForm.title}`);
      } else {
        await addDoc(collection(db, 'whyChooseItems'), whyForm);
        await logAdminActivity('CREATE', 'whyChooseItems', `Created why choose item: ${whyForm.title}`);
      }
      setEditingWhy(null);
      setWhyForm({ title: '', description: '', iconName: 'Compass', displayOrder: 1 });
      loadHomeConfig();
    } catch (err) {
      alert("Error saving Why Choose entry.");
    }
  };

  const handleDeleteWhy = async (id: string, text: string) => {
    if (!confirm("Are you sure you want to delete this Why Choose item?")) return;
    try {
      await deleteDoc(doc(db, 'whyChooseItems', id));
      await logAdminActivity('DELETE', 'whyChooseItems', `Deleted item: ${text}`);
      loadHomeConfig();
    }  catch (err) {
      alert("Error deleting item.");
    }
  };

  // Updates CRUD
  const handleSaveUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingUpdate) {
        await setDoc(doc(db, 'updateCards', editingUpdate.id), updateForm);
        await logAdminActivity('UPDATE', 'updateCards', `Updated announcement: ${updateForm.title}`);
      } else {
        await addDoc(collection(db, 'updateCards'), updateForm);
        await logAdminActivity('CREATE', 'updateCards', `Created announcement: ${updateForm.title}`);
      }
      setEditingUpdate(null);
      setUpdateForm({ businessType: 'driving', title: '', description: '', badgeText: '', ctaLink: '', active: true });
      loadHomeConfig();
    } catch (err) {
      alert("Error saving updates item.");
    }
  };

  const handleDeleteUpdate = async (id: string, text: string) => {
    if (!confirm("Are you sure you want to delete this Update card?")) return;
    try {
      await deleteDoc(doc(db, 'updateCards', id));
      await logAdminActivity('DELETE', 'updateCards', `Deleted update: ${text}`);
      loadHomeConfig();
    } catch (err) {
      alert("Error deleting updates card.");
    }
  };

  // Featured Testimonials selector toggler
  const handleToggleTestimonialFeatured = async (id: string, prevFeatured: boolean) => {
    try {
      // User requested max 3 testimonials on home page
      const featuredCount = allTestimonials.filter(t => t.featuredOnHome).length;
      if (!prevFeatured && featuredCount >= 3) {
        alert("You have already selected the maximum allowance of 3 featured testimonials for the home page. Please uncheck one before checking another.");
        return;
      }

      await updateDoc(doc(db, 'testimonials', id), { featuredOnHome: !prevFeatured });
      await logAdminActivity('UPDATE', 'testimonials', `Toggled featured-on-home status of testimonial: ${id}`);
      loadHomeConfig();
    } catch (err) {
      alert("Toggle failed, permissions missing.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 text-slate-500 animate-pulse space-y-4">
        <div className="w-10 h-10 border-4 border-t-teal-500 border-slate-200 rounded-full animate-spin" />
        <div className="text-xs">Loading Dynamic Home Elements...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div>
        <h1 className="font-display font-black text-2xl text-slate-800 tracking-tight">
          Home Page Manager
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Adjust Hero cards, testimonials featured locks, static highlights, and promotional widgets.
        </p>
      </div>

      {/* Tabs navigation menu */}
      <div className="flex border-b border-slate-200">
        {[
          { id: 'heros', label: 'SaaS Split Hero Cards', icon: 'Sliders' },
          { id: 'why', label: '"Why Choose Me" Section', icon: 'Award' },
          { id: 'updates', label: 'Latest Promotional Updates', icon: 'Calendar' },
          { id: 'testimonials', label: 'Featured Testimonials Locker (Max 3)', icon: 'Users' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 text-xs font-bold tracking-wide border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === tab.id 
                ? 'border-[#319795] text-[#319795] bg-[#319795]/5 bg-opacity-30' 
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <LucideIcon name={tab.icon} size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
        
        {/* TAB 1: HERO CANVAS EDITORS (DRIVING & REAL ESTATE DIVISION CARDS) */}
        {activeTab === 'heros' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Driving Academy Half */}
            <div className="space-y-6 border-r border-slate-100 pr-0 lg:pr-8">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                  <LucideIcon name="Car" size={16} />
                </div>
                <h3 className="font-display font-extrabold text-sm text-slate-800">
                  Driving Safety Academy Promo Card
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Section Title</label>
                  <input
                    type="text"
                    value={drivingHero.title || ''}
                    onChange={(e) => setDrivingHero({ ...drivingHero, title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500 text-slate-800 h-10"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Section Description</label>
                  <textarea
                    rows={3}
                    value={drivingHero.description || ''}
                    onChange={(e) => setDrivingHero({ ...drivingHero, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500 text-slate-850 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Badge Indicator 1</label>
                    <input
                      type="text"
                      value={drivingHero.stat1 || ''}
                      onChange={(e) => setDrivingHero({ ...drivingHero, stat1: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500 text-slate-800 h-10"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Badge Indicator 2</label>
                    <input
                      type="text"
                      value={drivingHero.stat2 || ''}
                      onChange={(e) => setDrivingHero({ ...drivingHero, stat2: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500 text-slate-800 h-10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Primary Button Text</label>
                    <input
                      type="text"
                      value={drivingHero.buttonText || ''}
                      onChange={(e) => setDrivingHero({ ...drivingHero, buttonText: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500 text-slate-800 h-10"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Button Router Target</label>
                    <input
                      type="text"
                      value={drivingHero.buttonLink || ''}
                      onChange={(e) => setDrivingHero({ ...drivingHero, buttonLink: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500 text-slate-800 h-10"
                    />
                  </div>
                </div>

                {/* Cloudinary element */}
                <CloudinaryUploadButton
                  value={drivingHero.imageUrl || ''}
                  onChange={(url) => setDrivingHero({ ...drivingHero, imageUrl: url })}
                  label="Featured Card Graphic (Fallback Url optional)"
                />

                <button
                  type="button"
                  onClick={() => handleSaveHero('driving')}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-colors cursor-pointer mt-4"
                >
                  Save Driving Academy Card
                </button>
              </div>
            </div>

            {/* Real Estate Half */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                  <LucideIcon name="Home" size={16} />
                </div>
                <h3 className="font-display font-extrabold text-sm text-slate-800">
                  Real Estate Advisor Card Editor
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Section Title</label>
                  <input
                    type="text"
                    value={reHero.title || ''}
                    onChange={(e) => setReHero({ ...reHero, title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Section Description</label>
                  <textarea
                    rows={3}
                    value={reHero.description || ''}
                    onChange={(e) => setReHero({ ...reHero, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-805 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Badge Indicator 1</label>
                    <input
                      type="text"
                      value={reHero.stat1 || ''}
                      onChange={(e) => setReHero({ ...reHero, stat1: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Badge Indicator 2</label>
                    <input
                      type="text"
                      value={reHero.stat2 || ''}
                      onChange={(e) => setReHero({ ...reHero, stat2: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Primary Button Text</label>
                    <input
                      type="text"
                      value={reHero.buttonText || ''}
                      onChange={(e) => setReHero({ ...reHero, buttonText: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Button Router Target</label>
                    <input
                      type="text"
                      value={reHero.buttonLink || ''}
                      onChange={(e) => setReHero({ ...reHero, buttonLink: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                    />
                  </div>
                </div>

                {/* Cloudinary element */}
                <CloudinaryUploadButton
                  value={reHero.imageUrl || ''}
                  onChange={(url) => setReHero({ ...reHero, imageUrl: url })}
                  label="Featured Card Graphic"
                />

                <button
                  type="button"
                  onClick={() => handleSaveHero('realestate')}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-colors cursor-pointer mt-4"
                >
                  Save Real Estate Card
                </button>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: "WHY CHOOSE ME" ITEMS MANAGER */}
        {activeTab === 'why' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Editor */}
            <form onSubmit={handleSaveWhyItem} className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingWhy ? "Edit Why Choose Highlight" : "Create Choose Indicator"}
              </h3>
              
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Icon Representation</label>
                <select
                  value={whyForm.iconName}
                  onChange={(e) => setWhyForm({ ...whyForm, iconName: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 h-10 text-slate-800"
                >
                  {AVAILABLE_ICONS.map(ic => (
                    <option key={ic} value={ic}>{ic}</option>
                  ))}
                </select>
                <div className="flex gap-2 items-center bg-white p-2 rounded-lg border border-slate-250 border-slate-200 mt-2">
                  <LucideIcon name={whyForm.iconName} className="text-[#ed8936]" size={16} />
                  <span className="text-[10px] text-slate-500 font-mono">Selected: {whyForm.iconName}</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Title Block</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Master Safety Record"
                  value={whyForm.title}
                  onChange={(e) => setWhyForm({ ...whyForm, title: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Description Body</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Short value description..."
                  value={whyForm.description}
                  onChange={(e) => setWhyForm({ ...whyForm, description: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 bg-opacity-70 focus:outline-none focus:border-amber-500 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Sort Display Order</label>
                <input
                  type="number"
                  value={whyForm.displayOrder}
                  onChange={(e) => setWhyForm({ ...whyForm, displayOrder: parseInt(e.target.value) || 1 })}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-teal-500 text-slate-800 h-10"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-grow bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl cursor-pointer shadow-sm transition-colors"
                >
                  {editingWhy ? "Update Entry" : "Save Indicator"}
                </button>
                {editingWhy && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingWhy(null);
                      setWhyForm({ title: '', description: '', iconName: 'Compass', displayOrder: 1 });
                    }}
                    className="border border-slate-200 text-slate-500 hover:bg-slate-100 font-bold py-2.5 px-4 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* List Preview */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display font-medium text-xs text-slate-400 uppercase tracking-wider">
                Current Structured Indentations
              </h3>

              <div className="border border-slate-100 rounded-2xl overflow-hidden divide-y divide-slate-100">
                {whyItems.map((item) => (
                  <div key={item.id} className="p-4 bg-white flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-[#ed8936]">
                        <LucideIcon name={item.iconName || 'Compass'} size={18} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 font-display flex items-center gap-2">
                          {item.title}
                          <span className="text-[9px] font-mono font-medium tracking-wide bg-slate-100 text-slate-500 rounded px-1.5 py-0.5">
                            Order {item.displayOrder}
                          </span>
                        </h4>
                        <p className="text-slate-500 font-light mt-1">{item.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          setEditingWhy(item);
                          setWhyForm({
                            title: item.title,
                            description: item.description,
                            iconName: item.iconName || 'Compass',
                            displayOrder: item.displayOrder || 1
                          });
                        }}
                        className="text-teal-600 hover:text-teal-800 font-bold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteWhy(item.id, item.title)}
                        className="text-red-500 hover:text-red-700 font-bold cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: ANNOUNCEMENT CARDS */}
        {activeTab === 'updates' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Editor */}
            <form onSubmit={handleSaveUpdate} className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingUpdate ? "Edit Announcement Update" : "Publish Promotional Notice"}
              </h3>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Target Business Unit</label>
                <select
                  value={updateForm.businessType}
                  onChange={(e) => setUpdateForm({ ...updateForm, businessType: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 h-10 text-slate-800"
                >
                  <option value="driving">Driving Academy</option>
                  <option value="realestate">Real Estate Brokerage</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Title (Promotion summary)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Summer Teen Signups Open"
                  value={updateForm.title}
                  onChange={(e) => setUpdateForm({ ...updateForm, title: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Detailed description wording</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Promotion outline or discount metrics..."
                  value={updateForm.description}
                  onChange={(e) => setUpdateForm({ ...updateForm, description: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Badge Tag Text</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Special Offer"
                    value={updateForm.badgeText}
                    onChange={(e) => setUpdateForm({ ...updateForm, badgeText: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Action Button URL</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. /driving"
                    value={updateForm.ctaLink}
                    onChange={(e) => setUpdateForm({ ...updateForm, ctaLink: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-amber-500 text-slate-800 h-10"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 py-2">
                <input
                  type="checkbox"
                  id="activeUp"
                  checked={updateForm.active}
                  onChange={(e) => setUpdateForm({ ...updateForm, active: e.target.checked })}
                  className="w-4 h-4 text-amber-500 focus:ring-amber-500 border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="activeUp" className="font-semibold text-slate-700 cursor-pointer">
                  Toggle Notice Publish Status (Active on Home page)
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-grow bg-[#1a365d] hover:bg-[#11243f] text-white font-bold py-2.5 rounded-xl cursor-pointer shadow-sm transition-colors"
                >
                  {editingUpdate ? "Apply Update" : "Publish Notice"}
                </button>
                {editingUpdate && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingUpdate(null);
                      setUpdateForm({ businessType: 'driving', title: '', description: '', badgeText: '', ctaLink: '', active: true });
                    }}
                    className="border border-slate-200 text-slate-500 hover:bg-slate-100 font-bold py-2.5 px-4 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* List preview of updates */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display font-medium text-xs text-slate-400">
                LATEST CARD PROMOTIONS REGISTERED
              </h3>

              <div className="space-y-3">
                {updates.map((item) => (
                  <div 
                    key={item.id} 
                    className={`p-5 rounded-2xl border flex items-center justify-between gap-4 text-xs transition-all ${
                      item.active ? 'bg-indigo-50/10 border-slate-100' : 'bg-slate-50/40 border-slate-200 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-mono font-black uppercase rounded py-0.5 px-1.5 ${
                          item.businessType === 'driving' ? 'bg-teal-150 text-teal-800 bg-teal-50' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {item.businessType}
                        </span>
                        <span className="font-mono text-[9px] bg-indigo-105 text-indigo-705 px-1.5 py-0.5 rounded font-bold bg-indigo-50 text-indigo-600">
                          {item.badgeText}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-800 font-display mt-2 leading-none">
                        {item.title}
                      </h4>
                      <p className="text-slate-500 mt-1 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          setEditingUpdate(item);
                          setUpdateForm({
                            businessType: item.businessType,
                            title: item.title,
                            description: item.description,
                            badgeText: item.badgeText,
                            ctaLink: item.ctaLink,
                            active: item.active !== false
                          });
                        }}
                        className="text-teal-600 hover:text-teal-800 font-bold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteUpdate(item.id, item.title)}
                        className="text-red-500 hover:text-red-700 font-bold cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: FEATURED TESTIMONIAL PREVIEW */}
        {activeTab === 'testimonials' && (
          <div className="space-y-6">
            <div className="max-w-xl">
              <h3 className="font-display font-bold text-sm text-slate-800 mb-2">
                Home Page Testimonials Picker (Max 3)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Select exactly which 3 testimonials from the database compile directly on the Home Screen. 
                Checked testimonials are marked as "Featured" instantly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allTestimonials.map((t) => (
                <div 
                  key={t.id} 
                  className={`p-4 rounded-2xl border transition-all flex items-start gap-3 select-none text-xs leading-relaxed ${
                    t.featuredOnHome 
                      ? 'border-emerald-500 bg-emerald-50/5' 
                      : 'border-slate-100 bg-white hover:border-slate-250 hover:border-slate-205'
                  }`}
                >
                  <input
                    type="checkbox"
                    id={`test-${t.id}`}
                    checked={t.featuredOnHome === true}
                    onChange={() => handleToggleTestimonialFeatured(t.id, t.featuredOnHome === true)}
                    className="w-4.5 h-4.5 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded cursor-pointer mt-0.5"
                  />
                  
                  <div className="space-y-2 flex-grow">
                    <label htmlFor={`test-${t.id}`} className="font-bold text-slate-800 font-display block cursor-pointer">
                      {t.clientName}
                      <span className="text-[9px] text-slate-500 border border-slate-200 px-1 py-0.5 rounded ml-2 uppercase tracking-wide font-mono">
                        {t.businessType}
                      </span>
                    </label>
                    
                    <p className="text-slate-500 italic">
                      "{t.content}"
                    </p>

                    <div className="flex gap-1 text-amber-400">
                      {Array.from({ length: t.rating || 5 }).map((_, i) => (
                        <LucideIcon key={i} name="Star" size={12} className="fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mt-6 text-xs text-slate-500 flex items-center justify-between">
              <span>Selected Counter: {allTestimonials.filter(t => t.featuredOnHome).length} / 3</span>
              {allTestimonials.filter(t => t.featuredOnHome).length < 3 && (
                <span className="text-amber-600 font-semibold font-mono animate-pulse">
                  Prompt: Recommend selecting exactly 3 testimonials for display balance!
                </span>
              )}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
