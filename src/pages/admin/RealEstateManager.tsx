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

const PRE_ICONS_RE = ["Compass", "TrendingUp", "Layers", "BadgePercent", "Home", "Key", "MapPin"];
const PROPERTY_TYPES = ["House", "Condo", "Townhouse", "Land", "Commercial", "Apartment"];
const PROPERTY_STATUSES = ["For Sale", "Pending", "Sold"];

export default function RealEstateManager() {
  const [activeSubTab, setActiveSubTab] = useState<'properties' | 'services' | 'neighborhoods' | 'faqs'>('properties');
  const [loading, setLoading] = useState(true);

  // States for lists
  const [properties, setProperties] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [neighborhoods, setNeighborhoods] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);

  // Filtering states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [featuredFilter, setFeaturedFilter] = useState('all');

  // Multi-Form Edit States
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // --- FORM FIELDS ---
  // 1. Property Form
  const [propForm, setPropForm] = useState<{
    address: string;
    price: number;
    bedrooms: number;
    bathrooms: number;
    sqft: number;
    propertyType: string;
    status: string;
    mainImage: string;
    additionalImages: string[];
    description: string;
    isFeatured: boolean;
    displayOrder: number;
    active: boolean;
  }>({
    address: '',
    price: 350000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    propertyType: 'House',
    status: 'For Sale',
    mainImage: '',
    additionalImages: [],
    description: '',
    isFeatured: false,
    displayOrder: 1,
    active: true
  });
  const [newAddImageUrl, setNewAddImageUrl] = useState('');

  // 2. Real Estate Service Form
  const [serviceForm, setServiceForm] = useState<{
    name: string;
    description: string;
    iconName: string;
    benefits: string[];
    displayOrder: number;
    active: boolean;
  }>({
    name: '',
    description: '',
    iconName: 'Compass',
    benefits: [],
    displayOrder: 1,
    active: true
  });
  const [newBenefitText, setNewBenefitText] = useState('');

  // 3. Neighborhood Form
  const [nhForm, setNhForm] = useState<{
    name: string;
    priceRange: string;
    vibe: string;
    schoolRating: string;
    commuteTime: string;
    amenities: string[];
    imageUrl: string;
    featuredPropertyIds: string[];
    displayOrder: number;
    active: boolean;
  }>({
    name: '',
    priceRange: '$300k - $800k',
    vibe: '',
    schoolRating: '9/10 Prep',
    commuteTime: '20 Mins',
    amenities: [],
    imageUrl: '',
    featuredPropertyIds: [],
    displayOrder: 1,
    active: true
  });
  const [newAmenityText, setNewAmenityText] = useState('');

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
      const [propSnap, serSnap, nhSnap, faqSnap] = await Promise.all([
        getDocs(collection(db, 'properties')),
        getDocs(collection(db, 'realEstateServices')),
        getDocs(collection(db, 'neighborhoods')),
        getDocs(collection(db, 'realEstateFaqs'))
      ]);

      setProperties(propSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.displayOrder - b.displayOrder));
      setServices(serSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.displayOrder - b.displayOrder));
      setNeighborhoods(nhSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.displayOrder - b.displayOrder));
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
    setPropForm({ address: '', price: 350000, bedrooms: 3, bathrooms: 2, sqft: 1800, propertyType: 'House', status: 'For Sale', mainImage: '', additionalImages: [], description: '', isFeatured: false, displayOrder: 1, active: true });
    setNewAddImageUrl('');
    setServiceForm({ name: '', description: '', iconName: 'Compass', benefits: [], displayOrder: 1, active: true });
    setNewBenefitText('');
    setNhForm({ name: '', priceRange: '$300k - $800k', vibe: '', schoolRating: '9/10 Prep', commuteTime: '20 Mins', amenities: [], imageUrl: '', featuredPropertyIds: [], displayOrder: 1, active: true });
    setNewAmenityText('');
    setFaqForm({ question: '', answer: '', displayOrder: 1, active: true });
  };

  // --- PROPERTIES CRUD ACTIONS ---
  const handleSaveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'properties', editingId), propForm);
        await logAdminActivity('UPDATE', 'properties', `Updated property listing: ${propForm.address}`);
      } else {
        await addDoc(collection(db, 'properties'), propForm);
        await logAdminActivity('CREATE', 'properties', `Listed new property: ${propForm.address}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("Error saving Property.");
    }
  };

  // Image Gallery helpers
  const appendAdditionalImage = () => {
    if (!newAddImageUrl.trim()) return;
    if (propForm.additionalImages.length >= 5) {
      alert("You can associate a maximum of 5 additional gallery images.");
      return;
    }
    setPropForm(prev => ({
      ...prev,
      additionalImages: [...prev.additionalImages, newAddImageUrl.trim()]
    }));
    setNewAddImageUrl('');
  };

  const removeAdditionalImage = (indexToRemove: number) => {
    setPropForm(prev => ({
      ...prev,
      additionalImages: prev.additionalImages.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const swapAdditionalToMain = (url: string, idx: number) => {
    const prevMain = propForm.mainImage;
    const newAdditional = [...propForm.additionalImages];
    newAdditional[idx] = prevMain; // put previous main image back into gallery
    setPropForm(prev => ({
      ...prev,
      mainImage: url,
      additionalImages: newAdditional
    }));
  };

  const handleDeleteProperty = async (id: string, addr: string) => {
    if (!confirm(`Are you sure you want to remove property "${addr}"?`)) return;
    try {
      await deleteDoc(doc(db, 'properties', id));
      await logAdminActivity('DELETE', 'properties', `Deleted property: ${addr}`);
      loadData();
    } catch (err) {
      alert("Removal failed.");
    }
  };

  // --- SERVICES CRUD ACTIONS ---
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'realEstateServices', editingId), serviceForm);
        await logAdminActivity('UPDATE', 'realEstateServices', `Updated listing services: ${serviceForm.name}`);
      } else {
        await addDoc(collection(db, 'realEstateServices'), serviceForm);
        await logAdminActivity('CREATE', 'realEstateServices', `Created listing services: ${serviceForm.name}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("Save failed, check permissions.");
    }
  };

  const addBenefitTag = () => {
    if (!newBenefitText.trim()) return;
    setServiceForm(prev => ({
      ...prev,
      benefits: [...prev.benefits, newBenefitText.trim()]
    }));
    setNewBenefitText('');
  };

  const removeBenefitTag = (idx: number) => {
    setServiceForm(prev => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== idx)
    }));
  };

  const handleDeleteService = async (id: string, name: string) => {
    if (!confirm(`Delete real estate service "${name}"?`)) return;
    try {
      await deleteDoc(doc(db, 'realEstateServices', id));
      await logAdminActivity('DELETE', 'realEstateServices', `Deleted service: ${name}`);
      loadData();
    } catch (err) {
      alert("Removal failed.");
    }
  };

  // --- NEIGHBORHOODS CRUD ACTIONS ---
  const handleSaveNeighborhood = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'neighborhoods', editingId), nhForm);
        await logAdminActivity('UPDATE', 'neighborhoods', `Updated neighborhood profile: ${nhForm.name}`);
      } else {
        await addDoc(collection(db, 'neighborhoods'), nhForm);
        await logAdminActivity('CREATE', 'neighborhoods', `Created neighborhood profile: ${nhForm.name}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("Saving failed, check configuration rules.");
    }
  };

  const addAmenityText = () => {
    if (!newAmenityText.trim()) return;
    setNhForm(prev => ({
      ...prev,
      amenities: [...prev.amenities, newAmenityText.trim()]
    }));
    setNewAmenityText('');
  };

  const removeAmenityText = (idx: number) => {
    setNhForm(prev => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== idx)
    }));
  };

  const handlePropertySelectorToggle = (propId: string) => {
    setNhForm(prev => {
      const isSelected = prev.featuredPropertyIds.includes(propId);
      const updatedIds = isSelected 
        ? prev.featuredPropertyIds.filter(id => id !== propId) 
        : [...prev.featuredPropertyIds, propId];
      return { ...prev, featuredPropertyIds: updatedIds };
    });
  };

  const handleDeleteNeighborhood = async (id: string, name: string) => {
    if (!confirm(`Delete neighborhood guide "${name}"?`)) return;
    try {
      await deleteDoc(doc(db, 'neighborhoods', id));
      await logAdminActivity('DELETE', 'neighborhoods', `Deleted neighborhood: ${name}`);
      loadData();
    } catch (err) {
      alert("Removal failed.");
    }
  };

  // --- FAQS CRUD ACTIONS ---
  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'realEstateFaqs', editingId), faqForm);
        await logAdminActivity('UPDATE', 'realEstateFaqs', `Updated Brokerage FAQ: ${faqForm.question}`);
      } else {
        await addDoc(collection(db, 'realEstateFaqs'), faqForm);
        await logAdminActivity('CREATE', 'realEstateFaqs', `Created Brokerage FAQ: ${faqForm.question}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("FAQ write failed.");
    }
  };

  const handleDeleteFaq = async (id: string, question: string) => {
    if (!confirm(`Delete FAQ: "${question}"?`)) return;
    try {
      await deleteDoc(doc(db, 'realEstateFaqs', id));
      await logAdminActivity('DELETE', 'realEstateFaqs', `Deleted FAQ: ${question}`);
      loadData();
    } catch (err) {
      alert("Deletion failed.");
    }
  };

  // List filtering
  const getFilteredProperties = () => {
    return properties.filter(p => {
      const matchSearch = p.address?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = statusFilter === 'all' ? true : p.status === statusFilter;
      const matchType = typeFilter === 'all' ? true : p.propertyType === typeFilter;
      const matchFeatured = featuredFilter === 'all' 
        ? true 
        : featuredFilter === 'featured' 
          ? p.isFeatured === true 
          : p.isFeatured !== true;
      return matchSearch && matchStatus && matchType && matchFeatured;
    });
  };

  const getFilteredListGeneric = (list: any[]) => {
    return list.filter(item => {
      const matchSearch = (item.name || item.title || item.question || '').toLowerCase().includes(searchTerm.toLowerCase());
      return matchSearch;
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 text-slate-500 animate-pulse space-y-4">
        <div className="w-10 h-10 border-4 border-t-amber-600 border-slate-200 rounded-full animate-spin" />
        <div className="text-xs">Loading Brokerage Listings Console...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display font-black text-2xl text-slate-800 tracking-tight">
            Real Estate Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-light">
            Organize home listings indices, professional brokerage services, neighborhood profiles, and FAQs.
          </p>
        </div>
        
        {!showForm && (
          <button
            onClick={() => { resetForms(); setShowForm(true); }}
            className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-3 rounded-xl flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
          >
            <LucideIcon name="X" size={14} className="rotate-45" />
            Create Property / Guide
          </button>
        )}
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-slate-200">
        {[
          { id: 'properties', label: 'Home Listings Registry', icon: 'Home' },
          { id: 'services', label: 'Brokerage Services', icon: 'TrendingUp' },
          { id: 'neighborhoods', label: 'Neighborhood Folders', icon: 'MapPin' },
          { id: 'faqs', label: 'FAQ Registry', icon: 'FileText' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveSubTab(tab.id as any); resetForms(); }}
            className={`px-5 py-3.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === tab.id 
                ? 'border-amber-640 text-amber-605 border-amber-600 text-amber-600 bg-amber-50/5' 
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <LucideIcon name={tab.icon} size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dynamic forms area */}
      {showForm && (
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm max-w-3xl">
          
          {/* 1. PROPERTY FORM */}
          {activeSubTab === 'properties' && (
            <form onSubmit={handleSaveProperty} className="space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingId ? "Edit Home Listing Coordinates" : "Launch Brand New Home Listing"}
              </h3>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Property Street Address</label>
                <input
                  type="text" required placeholder="e.g. 104 Crestview Lane, Oakridge Heights"
                  value={propForm.address} onChange={(e) => setPropForm({ ...propForm, address: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-205 border-slate-200 rounded-xl p-3 h-10 mt-1"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">List Price ($ Number)</label>
                  <input
                    type="number" required value={propForm.price}
                    onChange={(e) => setPropForm({ ...propForm, price: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Bedrooms (Number)</label>
                  <input
                    type="number" required value={propForm.bedrooms}
                    onChange={(e) => setPropForm({ ...propForm, bedrooms: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Bathrooms (Number)</label>
                  <input
                    type="number" required step="0.5" value={propForm.bathrooms}
                    onChange={(e) => setPropForm({ ...propForm, bathrooms: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Total Area (Sq Ft)</label>
                  <input
                    type="number" required value={propForm.sqft}
                    onChange={(e) => setPropForm({ ...propForm, sqft: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Property Category Type</label>
                  <select
                    value={propForm.propertyType}
                    onChange={(e) => setPropForm({ ...propForm, propertyType: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 h-10 text-slate-800"
                  >
                    {PROPERTY_TYPES.map(pt => <option key={pt} value={pt}>{pt}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Contract Status</label>
                  <select
                    value={propForm.status}
                    onChange={(e) => setPropForm({ ...propForm, status: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 h-10 text-slate-800"
                  >
                    {PROPERTY_STATUSES.map(ps => <option key={ps} value={ps}>{ps}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Listing Description Narrative</label>
                <textarea
                  rows={3} required placeholder="Narrative describing architectural details..."
                  value={propForm.description} onChange={(e) => setPropForm({ ...propForm, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              {/* Main Image Upload */}
              <CloudinaryUploadButton
                value={propForm.mainImage}
                onChange={(url) => setPropForm({ ...propForm, mainImage: url })}
                label="Primary Listing Header Image"
              />

              {/* SECONDARY GALLERY MULTI-IMAGES MANAGEMENT */}
              <div className="space-y-3 border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <label className="font-extrabold text-slate-800 block">Image Gallery Management (Max 5)</label>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-none">Assemble up to 5 secondary view images. Set any image as primary by hitting 'Set Primary Header' links.</p>

                <div className="flex gap-2">
                  <input
                    type="text" placeholder="Paste Cloudinary/external secondary URL..."
                    value={newAddImageUrl} onChange={(e) => setNewAddImageUrl(e.target.value)}
                    className="flex-grow bg-white border border-slate-250 border-slate-200 rounded-xl px-3 h-10 focus:outline-none"
                  />
                  <button
                    type="button" onClick={appendAdditionalImage}
                    className="bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs px-4 rounded-xl cursor-pointer"
                  >
                    Add Image URL
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
                  {propForm.additionalImages.map((url, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-xl p-2 text-center text-[10px] space-y-1 relative">
                      <div className="h-14 rounded overflow-hidden">
                        <img src={url} alt="Gallery thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="space-y-1">
                        <button
                          type="button" onClick={() => swapAdditionalToMain(url, idx)}
                          className="text-[#319795] hover:text-[#287d7b] font-bold block w-full"
                        >
                          Set Primary Header
                        </button>
                        <button
                          type="button" onClick={() => removeAdditionalImage(idx)}
                          className="text-red-500 hover:text-red-700 font-bold block w-full"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  {propForm.additionalImages.length === 0 && (
                    <div className="col-span-full text-center py-4 text-[10px] text-slate-400">No additional images added to gallery index.</div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Sequence Sorting Order</label>
                  <input
                    type="number" value={propForm.displayOrder}
                    onChange={(e) => setPropForm({ ...propForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="flex flex-col justify-end gap-2 text-[10px]">
                  <div className="flex gap-2">
                    <input
                      type="checkbox" id="proFeat" checked={propForm.isFeatured}
                      onChange={(e) => setPropForm({ ...propForm, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-amber-500 rounded cursor-pointer"
                    />
                    <label htmlFor="proFeat" className="font-semibold text-slate-700 cursor-pointer">Mark as Featured Listing</label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="checkbox" id="proAct" checked={propForm.active}
                      onChange={(e) => setPropForm({ ...propForm, active: e.target.checked })}
                      className="w-4 h-4 text-amber-500 rounded cursor-pointer"
                    />
                    <label htmlFor="proAct" className="font-semibold text-slate-700 cursor-pointer">Published Active on Catalog</label>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-2.5 rounded-xl cursor-pointer">Commit Property</button>
                <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
              </div>
            </form>
          )}

          {/* 2. SERVICES FORM */}
          {activeSubTab === 'services' && (
            <form onSubmit={handleSaveService} className="space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingId ? "Edit Brokerage Agency Service" : "Write Brokerage Corporate Service"}
              </h3>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Service Name</label>
                <input
                  type="text" required placeholder="e.g. White-glove Listing representation"
                  value={serviceForm.name} onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Icon Representative representation</label>
                <select
                  value={serviceForm.iconName}
                  onChange={(e) => setServiceForm({ ...serviceForm, iconName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 h-10 text-slate-800"
                >
                  {PRE_ICONS_RE.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Service Wording / Outline</label>
                <textarea
                  rows={3} required value={serviceForm.description}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                />
              </div>

              {/* Benefits lists */}
              <div className="space-y-3 border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <label className="font-bold text-slate-805 text-slate-800 block">Deliverables / Client Benefits</label>
                
                <div className="flex gap-2">
                  <input
                    type="text" placeholder="e.g. Free dynamic CMA review"
                    value={newBenefitText} onChange={(e) => setNewBenefitText(e.target.value)}
                    className="flex-grow bg-white border border-slate-250 border-slate-200 rounded-xl px-3 h-10 focus:outline-none"
                  />
                  <button
                    type="button" onClick={addBenefitTag}
                    className="bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs px-4 rounded-xl cursor-pointer"
                  >
                    Add Bullet
                  </button>
                </div>

                <div className="space-y-1.5 pt-1.5">
                  {serviceForm.benefits.map((bt, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 text-slate-700 rounded-xl p-2 flex items-center justify-between text-[11px]">
                      <span>{bt}</span>
                      <button
                        type="button" onClick={() => removeBenefitTag(idx)}
                        className="text-red-500 hover:text-red-700 font-bold"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                  {serviceForm.benefits.length === 0 && (
                    <span className="text-[10px] text-slate-400">No list benefits cataloged yet.</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Display Rank Sequence</label>
                  <input
                    type="number" value={serviceForm.displayOrder}
                    onChange={(e) => setServiceForm({ ...serviceForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox" id="seAct" checked={serviceForm.active}
                    onChange={(e) => setServiceForm({ ...serviceForm, active: e.target.checked })}
                    className="w-4 h-4 text-amber-500 rounded cursor-pointer"
                  />
                  <label htmlFor="seAct" className="font-semibold text-slate-700 cursor-pointer">Published Active on Page</label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-2.5 rounded-xl cursor-pointer">Commit Service</button>
                <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
              </div>
            </form>
          )}

          {/* 3. NEIGHBORHOOD FORM */}
          {activeSubTab === 'neighborhoods' && (
            <form onSubmit={handleSaveNeighborhood} className="space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingId ? "Edit Suburban Guide Folder" : "Publish Suburban Neighborhood Folder"}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Subdivision / Neighborhood Name</label>
                  <input
                    type="text" required placeholder="e.g. Pinecrest Estates"
                    value={nhForm.name} onChange={(e) => setNhForm({ ...nhForm, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Benchmarking Price Range</label>
                  <input
                    type="text" required placeholder="e.g. $400k - $900k"
                    value={nhForm.priceRange} onChange={(e) => setNhForm({ ...nhForm, priceRange: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">School Rating Index</label>
                  <input
                    type="text" required placeholder="e.g. 9.5/10 Prep"
                    value={nhForm.schoolRating} onChange={(e) => setNhForm({ ...nhForm, schoolRating: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Commute Time Wording</label>
                  <input
                    type="text" required placeholder="e.g. 20 Mins"
                    value={nhForm.commuteTime} onChange={(e) => setNhForm({ ...nhForm, commuteTime: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Vibe Wording description</label>
                  <input
                    type="text" required placeholder="Scenic, family-friendly, secure etc."
                    value={nhForm.vibe} onChange={(e) => setNhForm({ ...nhForm, vibe: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
              </div>

              {/* Amenities tags management */}
              <div className="space-y-3 border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <label className="font-bold text-slate-800 block">Neighborhood Amenities (e.g. Golf course, hiking trail)</label>
                
                <div className="flex gap-2">
                  <input
                    type="text" placeholder="e.g. 2 Major cul-de-sac parks"
                    value={newAmenityText} onChange={(e) => setNewAmenityText(e.target.value)}
                    className="flex-grow bg-white border border-slate-250 border-slate-200 rounded-xl px-3 h-10 focus:outline-none"
                  />
                  <button
                    type="button" onClick={addAmenityText}
                    className="bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs px-4 rounded-xl cursor-pointer"
                  >
                    Add tag
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-1.5">
                  {nhForm.amenities.map((am, idx) => (
                    <span key={idx} className="bg-white border border-slate-200 text-slate-700 rounded-full px-3 py-1 font-mono text-[10px] flex items-center gap-1">
                      {am}
                      <button type="button" onClick={() => removeAmenityText(idx)} className="text-red-500 hover:text-red-700 font-bold">×</button>
                    </span>
                  ))}
                  {nhForm.amenities.length === 0 && <span className="text-[10px] text-slate-400">No amenities listed yet.</span>}
                </div>
              </div>

              {/* NEIGHBORHOOD PROPERTY SELECTOR (checkbox list from database houses query) */}
              <div className="space-y-3 border border-slate-200 rounded-2xl p-4 bg-slate-50">
                <label className="font-bold text-slate-805 text-slate-800 block">Map featured Listings to this Suburban suburb</label>
                <p className="text-[10px] text-slate-400 mt-0.5 whitespace-pre-wrap">Checked homes below will be cross-referenced as regional listings inside this suburban profile.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1.5 max-h-40 overflow-y-auto pr-2">
                  {properties.map(p => {
                    const isChecked = nhForm.featuredPropertyIds.includes(p.id);
                    return (
                      <div key={p.id} className="bg-white p-2 rounded-xl border flex items-center justify-between gap-3 text-[11px]">
                        <div className="flex items-center gap-2 select-none truncate">
                          <input
                            type="checkbox" id={`nh-sel-${p.id}`}
                            checked={isChecked} onChange={() => handlePropertySelectorToggle(p.id)}
                            className="w-4 h-4 text-[#ed8936] rounded cursor-pointer shrink-0"
                          />
                          <label htmlFor={`nh-sel-${p.id}`} className="font-semibold block truncate cursor-pointer">{p.address}</label>
                        </div>
                        <span className="font-mono text-[9px] bg-slate-50 text-slate-500 px-1 rounded shrink-0">${p.price?.toLocaleString()}</span>
                      </div>
                    );
                  })}
                  {properties.length === 0 && (
                    <div className="col-span-full py-4 text-center text-slate-400 font-light italic">Create listing properties first to link here.</div>
                  )}
                </div>
              </div>

              <CloudinaryUploadButton
                value={nhForm.imageUrl}
                onChange={(url) => setNhForm({ ...nhForm, imageUrl: url })}
                label="Featured Suburb Header graphic"
              />

              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Sequence Sorting Order</label>
                  <input
                    type="number" value={nhForm.displayOrder}
                    onChange={(e) => setNhForm({ ...nhForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox" id="nhAct" checked={nhForm.active}
                    onChange={(e) => setNhForm({ ...nhForm, active: e.target.checked })}
                    className="w-4 h-4 text-amber-500 rounded cursor-pointer"
                  />
                  <label htmlFor="nhAct" className="font-semibold text-slate-700 cursor-pointer font-bold">Published Guide Active</label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-2.5 rounded-xl cursor-pointer">Save Subdivision Folder</button>
                <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
              </div>
            </form>
          )}

          {/* 4. FAQ FORM */}
          {activeSubTab === 'faqs' && (
            <form onSubmit={handleSaveFaq} className="space-y-4 text-xs">
              <h3 className="font-display font-bold text-sm text-slate-800">
                {editingId ? "Edit Brokerage FAQ" : "Publish Brokerage FAQ"}
              </h3>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Brokerage FAQ Question</label>
                <input
                  type="text" required placeholder="e.g. What is a CMA?"
                  value={faqForm.question} onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 block">Detailed FAQ Answer</label>
                <textarea
                  rows={4} required placeholder="Detailed replies regarding commissions or agency fees..."
                  value={faqForm.answer} onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Sequence Sort Order</label>
                  <input
                    type="number" value={faqForm.displayOrder}
                    onChange={(e) => setFaqForm({ ...faqForm, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox" id="reFaqAct" checked={faqForm.active}
                    onChange={(e) => setFaqForm({ ...faqForm, active: e.target.checked })}
                    className="w-4 h-4 text-amber-500 rounded cursor-pointer"
                  />
                  <label htmlFor="reFaqAct" className="font-semibold text-slate-700 cursor-pointer font-bold">Published FAQ Active</label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-2.5 rounded-xl cursor-pointer">Save Broker FAQ</button>
                <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
              </div>
            </form>
          )}

        </div>
      )}

      {/* FILTER SEARCH LISTINGS PANEL */}
      <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
        
        {/* Search grids */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
          <div className="relative col-span-1 sm:col-span-2">
            <span className="absolute left-3.5 top-3.5 text-slate-404 text-slate-400">
              <LucideIcon name="Compass" size={14} className="rotate-45" />
            </span>
            <input
              type="text" placeholder="Search address/title guides..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl py-3 pl-10 pr-4 focus:outline-none h-[42px]"
            />
          </div>

          {activeSubTab === 'properties' && (
            <>
              <select
                value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs rounded-xl px-3 h-[42px]"
              >
                <option value="all">Statuses: All</option>
                {PROPERTY_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <select
                value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-xs rounded-xl px-3 h-[42px]"
              >
                <option value="all">Category: All</option>
                {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </>
          )}
        </div>

        {/* COMPILING OUT LISTING VIEWS */}
        <div className="overflow-x-auto">
          
          {/* 1. PROPERTIES GRID VIEW */}
          {activeSubTab === 'properties' && (
            <table className="w-full text-left border-collapse text-xs divide-y divide-slate-100">
              <thead>
                <tr className="bg-slate-50/40 text-slate-500 font-bold">
                  <th className="p-4">Rank</th>
                  <th className="p-4">Preview</th>
                  <th className="p-4">Listing Coordinates</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Specs</th>
                  <th className="p-4">Pricing</th>
                  <th className="p-4">Featured</th>
                  <th className="p-4">Contract</th>
                  <th className="p-4 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {getFilteredProperties().map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/10">
                    <td className="p-4 font-mono font-medium">{item.displayOrder}</td>
                    <td className="p-4">
                      <div className="w-10 h-7 rounded overflow-hidden bg-slate-200">
                        <img src={item.mainImage} alt="Property main icon" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-808 text-slate-800 font-display">{item.address}</div>
                      {item.additionalImages?.length > 0 && <span className="text-[9px] text-[#319795] font-mono font-black mt-0.5 block">{item.additionalImages.length} gallery views associated</span>}
                    </td>
                    <td className="p-4 font-medium text-slate-500">{item.propertyType}</td>
                    <td className="p-4 text-slate-550 text-slate-500 font-mono font-bold">
                      {item.bedrooms}b / {item.bathrooms}ba / {item.sqft} sqft
                    </td>
                    <td className="p-4 font-mono font-black text-[#ed8936]">${item.price?.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        item.isFeatured ? 'bg-amber-50 border border-amber-200 text-amber-700' : 'bg-slate-50 text-slate-400'
                      }`}>{item.isFeatured ? 'FEATURED' : 'STANDARD'}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-black ${
                        item.status === 'For Sale' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-650'
                      }`}>{item.status}</span>
                    </td>
                    <td className="p-4 text-right space-x-2 font-bold select-none shrink-0 border-collapse">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setPropForm({
                            address: item.address || '',
                            price: item.price || 350000,
                            bedrooms: item.bedrooms || 3,
                            bathrooms: item.bathrooms || 2,
                            sqft: item.sqft || 1800,
                            propertyType: item.propertyType || 'House',
                            status: item.status || 'For Sale',
                            mainImage: item.mainImage || '',
                            additionalImages: item.additionalImages || [],
                            description: item.description || '',
                            isFeatured: item.isFeatured === true,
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
                        onClick={() => handleDeleteProperty(item.id, item.address)}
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

          {/* 2. REAL ESTATE SERVICES LIST */}
          {activeSubTab === 'services' && (
            <table className="w-full text-left border-collapse text-xs divide-y divide-slate-100">
              <thead>
                <tr className="bg-slate-50/40 text-slate-505 text-slate-500 font-bold col-span-3">
                  <th className="p-4">Rank No</th>
                  <th className="p-4">Icon</th>
                  <th className="p-4">Brokerage Service Title</th>
                  <th className="p-4">Outlines deliverable</th>
                  <th className="p-4">Publish Active</th>
                  <th className="p-4 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {getFilteredListGeneric(services).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/10">
                    <td className="p-4 font-mono">{item.displayOrder}</td>
                    <td className="p-4 text-[#ed8936]"><LucideIcon name={item.iconName || 'Compass'} size={15} /></td>
                    <td className="p-4 text-slate-800 font-bold font-display">
                      {item.name}
                      <span className="text-[10px] text-slate-400 font-mono font-light block mt-0.5">{item.benefits?.length || 0} benefits bullets mapped</span>
                    </td>
                    <td className="p-4 text-slate-500 truncate max-w-sm">{item.description}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        item.active !== false ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-650'
                      }`}>{item.active !== false ? 'ACTIVE' : 'DRAFT'}</span>
                    </td>
                    <td className="p-4 text-right space-x-2 font-bold select-none text-[11px]">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setServiceForm({
                            name: item.name || '',
                            description: item.description || '',
                            iconName: item.iconName || 'Compass',
                            benefits: item.benefits || [],
                            displayOrder: item.displayOrder || 1,
                            active: item.active !== false
                          });
                          setShowForm(true);
                        }}
                        className="text-teal-605 text-teal-600 hover:text-teal-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteService(item.id, item.name)}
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

          {/* 3. NEIGHBORHOOD GUIDES LIST */}
          {activeSubTab === 'neighborhoods' && (
            <table className="w-full text-left border-collapse text-xs divide-y divide-slate-100">
              <thead>
                <tr className="bg-slate-50/40 text-slate-505 text-slate-500 font-bold col-span-3">
                  <th className="p-4">Rank No</th>
                  <th className="p-4">Preview</th>
                  <th className="p-4">Neighborhood Suburb</th>
                  <th className="p-4">Vibe Outline</th>
                  <th className="p-4">Commute</th>
                  <th className="p-4">Schools</th>
                  <th className="p-4">Mapped Houses</th>
                  <th className="p-4">Active</th>
                  <th className="p-4 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {getFilteredListGeneric(neighborhoods).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/10">
                    <td className="p-4 font-mono">{item.displayOrder}</td>
                    <td className="p-4">
                      <div className="w-10 h-7 rounded overflow-hidden bg-slate-200">
                        <img src={item.imageUrl} alt="Suburban Thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800 font-display">{item.name}</div>
                      <div className="text-[10px] text-[#ed8936] font-bold font-mono">{item.priceRange}</div>
                    </td>
                    <td className="p-4 text-slate-500 truncate max-w-xs">{item.vibe}</td>
                    <td className="p-4 text-slate-500 font-mono leading-none">{item.commuteTime}</td>
                    <td className="p-4 text-slate-600 font-bold font-sans">{item.schoolRating}</td>
                    <td className="p-4 text-slate-650 text-slate-600 font-bold font-mono">
                      {item.featuredPropertyIds?.length || 0} active mapped
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        item.active !== false ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-650'
                      }`}>{item.active !== false ? 'PUBLISHED' : 'DRAFT'}</span>
                    </td>
                    <td className="p-4 text-right space-x-2 font-bold select-none text-[11px]">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setNhForm({
                            name: item.name || '',
                            priceRange: item.priceRange || '',
                            vibe: item.vibe || '',
                            schoolRating: item.schoolRating || '',
                            commuteTime: item.commuteTime || '',
                            amenities: item.amenities || [],
                            imageUrl: item.imageUrl || '',
                            featuredPropertyIds: item.featuredPropertyIds || [],
                            displayOrder: item.displayOrder || 1,
                            active: item.active !== false
                          });
                          setShowForm(true);
                        }}
                        className="text-teal-60% text-teal-605 text-teal-600 hover:text-teal-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteNeighborhood(item.id, item.name)}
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

          {/* 4. RE FAQS LIST */}
          {activeSubTab === 'faqs' && (
            <table className="w-full text-left border-collapse text-xs divide-y divide-slate-100">
              <thead>
                <tr className="bg-slate-50/40 text-slate-505 text-slate-500 font-bold col-span-3">
                  <th className="p-4">Sequence</th>
                  <th className="p-4">FAQ Question</th>
                  <th className="p-4">Answer outlines</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {getFilteredListGeneric(faqs).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/10">
                    <td className="p-4 font-mono">{item.displayOrder}</td>
                    <td className="p-4 font-semibold text-slate-800 font-sans">{item.question}</td>
                    <td className="p-4 text-slate-500 truncate max-w-sm">{item.answer}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        item.active !== false ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-650'
                      }`}>{item.active !== false ? 'ACTIVE' : 'DRAFT'}</span>
                    </td>
                    <td className="p-4 text-right space-x-2 font-bold text-[11px]">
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
                        className="text-teal-655 text-teal-600 hover:text-teal-805"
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
