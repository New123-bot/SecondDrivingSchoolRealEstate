import React, { useState, useEffect } from 'react';
import { 
  collection, 
  getDocs, 
  addDoc, 
  setDoc, 
  doc, 
  deleteDoc, 
  updateDoc,
  getDoc
} from 'firebase/firestore';
import { db, logAdminActivity } from '../../lib/firebase';
import LucideIcon from '../../components/LucideIcon';

export default function SharedContentManager() {
  const [activeSubTab, setActiveSubTab] = useState<'testimonials' | 'callbacks' | 'business'>('testimonials');
  const [loading, setLoading] = useState(true);

  // Lists
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [callbacks, setCallbacks] = useState<any[]>([]);
  const [businessInfo, setBusinessInfo] = useState<any>({});

  // Multi-Form Edit States
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Search/Filters for Callbacks
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Read' | 'Replied' | 'Unread'>('all');

  // Form structures
  // 1. Testimonial Form
  const [testForm, setTestForm] = useState({
    clientName: '',
    content: '',
    rating: 5,
    businessType: 'driving' as 'driving' | 'realestate',
    featuredOnHome: false
  });

  // 2. Business Info Form
  const [bizForm, setBizForm] = useState({
    phone: '1-800-555-ROAD',
    email: 'info@smithdrivingandrealeste.com',
    address: 'Smith Tower Suite 250, Oakridge Blvd',
    hours: 'Mon - Fri: 8 AM - 6 PM, Sat: 9 AM - 2 PM',
    facebook: 'https://facebook.com/smithdriving',
    instagram: 'https://instagram.com/smithrealestate',
    linkedin: 'https://linkedin.com/in/smith-real-estate'
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const [testSnap, cbSnap, bizSnap] = await Promise.all([
        getDocs(collection(db, 'testimonials')),
        getDocs(collection(db, 'callbackSubmissions')),
        getDoc(doc(db, 'businessInfo', 'main'))
      ]);

      setTestimonials(testSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      setCallbacks(cbSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => {
        const dateA = a.createdAt?.seconds || 0;
        const dateB = b.createdAt?.seconds || 0;
        return dateB - dateA; // newest first
      }));

      if (bizSnap.exists()) {
        setBusinessInfo(bizSnap.data());
        setBizForm(bizSnap.data() as any);
      }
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
    setTestForm({ clientName: '', content: '', rating: 5, businessType: 'driving', featuredOnHome: false });
  };

  // --- TESTIMONIALS ACTIONS ---
  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await setDoc(doc(db, 'testimonials', editingId), testForm);
        await logAdminActivity('UPDATE', 'testimonials', `Updated testimonial by ${testForm.clientName}`);
      } else {
        await addDoc(collection(db, 'testimonials'), testForm);
        await logAdminActivity('CREATE', 'testimonials', `Added testimonial from ${testForm.clientName}`);
      }
      resetForms();
      loadData();
    } catch (err) {
      alert("Testimonial write error.");
    }
  };

  const handleDeleteTestimonial = async (id: string, name: string) => {
    if (!confirm(`Delete testimonial from "${name}"?`)) return;
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      await logAdminActivity('DELETE', 'testimonials', `Deleted testimonial by ${name}`);
      loadData();
    } catch (err) {
      alert("Removal failed.");
    }
  };

  // --- CALLBACKS ACTIONS ---
  const handleUpdateCallbackStatus = async (id: string, status: 'Read' | 'Replied' | 'Unread') => {
    try {
      await updateDoc(doc(db, 'callbackSubmissions', id), { status });
      await logAdminActivity('UPDATE', 'callbackSubmissions', `Updated callback ${id} status to ${status}`);
      loadData();
    } catch (err) {
      alert("Error changing inbox status.");
    }
  };

  const handleUpdateAdminNotes = async (id: string, notes: string) => {
    try {
      await updateDoc(doc(db, 'callbackSubmissions', id), { adminNotes: notes });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteCallback = async (id: string) => {
    if (!confirm("Are you sure you want to delete this callback?")) return;
    try {
      await deleteDoc(doc(db, 'callbackSubmissions', id));
      await logAdminActivity('DELETE', 'callbackSubmissions', `Removed callback lead: ${id}`);
      loadData();
    } catch (err) {
      alert("Error deleting item.");
    }
  };

  // CSV Exporter for lead documents
  const exportCallbacksToCSV = () => {
    if (callbacks.length === 0) {
      alert("No callbacks logged to export.");
      return;
    }

    const headers = ["ID", "Name", "Phone", "Division", "Package/Interest", "Notes", "Status", "AdminNotes", "Submission Date"];
    const rows = callbacks.map(cb => {
      const date = cb.createdAt ? new Date(cb.createdAt.seconds * 1000).toLocaleString() : 'N/A';
      return [
        cb.id,
        `"${cb.fullName || ''}"`,
        `"${cb.phoneNumber || ''}"`,
        `"${cb.serviceType || ''}"`,
        `"${cb.serviceInterest || ''}"`,
        `"${(cb.message || '').replace(/"/g, '""')}"`,
        cb.status || 'Unread',
        `"${(cb.adminNotes || '').replace(/"/g, '""')}"`,
        `"${date}"`
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "JSSafetyGroup_Leads_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- BUSINESS INFO ACTIONS ---
  const handleSaveBusinessInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'businessInfo', 'main'), bizForm, { merge: true });
      await logAdminActivity('UPDATE', 'businessInfo', "Updated core corporate contact parameters");
      alert("Business Info updated successfully!");
      loadData();
    } catch (err) {
      alert("Saving failed, check permissions.");
    }
  };

  // Filtering callbacks
  const getFilteredCallbacks = () => {
    return callbacks.filter(cb => {
      const name = cb.fullName || '';
      const email = cb.email || '';
      const phrase = cb.phoneNumber || '';
      const searchLower = searchTerm.toLowerCase();
      const matchSearch = name.toLowerCase().includes(searchLower) 
        || email.toLowerCase().includes(searchLower) 
        || phrase.toLowerCase().includes(searchLower);

      if (statusFilter === 'all') return matchSearch;
      if (statusFilter === 'Unread') return matchSearch && (cb.status === 'Unread' || !cb.status);
      return matchSearch && cb.status === statusFilter;
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 text-slate-500 animate-pulse space-y-4">
        <div className="w-10 h-10 border-4 border-t-[#1a365d] border-slate-205 rounded-full animate-spin" />
        <div className="text-xs">Loading Secure Shared Configurations...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display font-black text-2xl text-slate-800 tracking-tight">
            Shared Content Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-light">
            Manage feedback reviews, leads inbox inbox files, and global contact parameters.
          </p>
        </div>
        
        {activeSubTab === 'testimonials' && !showForm && (
          <button
            onClick={() => { resetForms(); setShowForm(true); }}
            className="bg-slate-900 hover:bg-slate-850 text-white text-xs font-bold px-4 py-3 rounded-xl flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
          >
            <LucideIcon name="X" size={14} className="rotate-45" />
            Add Testimonial
          </button>
        )}
      </div>

      {/* Subtabs tabs */}
      <div className="flex border-b border-slate-200">
        {[
          { id: 'testimonials', label: 'Client Testimonials Database', icon: 'Users' },
          { id: 'callbacks', label: 'Incoming Leads Callbacks Inbox', icon: 'Mail' },
          { id: 'business', label: 'Global Business parameters', icon: 'Compass' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveSubTab(tab.id as any); resetForms(); }}
            className={`px-5 py-3.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
              activeSubTab === tab.id 
                ? 'border-[#1a365d] text-[#1a365d] bg-slate-50/10' 
                : 'border-transparent text-slate-500 hover:text-slate-850'
            }`}
          >
            <LucideIcon name={tab.icon} size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-101 border-slate-100 rounded-3xl p-6 shadow-xs">
        
        {/* 1. TESTIMONIALS TAB */}
        {activeSubTab === 'testimonials' && (
          <div className="space-y-6">
            {showForm && (
              <form onSubmit={handleSaveTestimonial} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 max-w-xl space-y-4 text-xs">
                <h3 className="font-display font-bold text-sm text-slate-800">
                  {editingId ? "Edit Client Feedback Review" : "Add Client Feedback Record"}
                </h3>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Client Full Name</label>
                  <input
                    type="text" required placeholder="e.g. Martha G. Roberts"
                    value={testForm.clientName} onChange={(e) => setTestForm({ ...testForm, clientName: e.target.value })}
                    className="w-full bg-white border border-slate-205 border-slate-200 rounded-xl p-3 h-10 mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Associated Business unit</label>
                    <select
                      value={testForm.businessType}
                      onChange={(e) => setTestForm({ ...testForm, businessType: e.target.value as any })}
                      className="w-full bg-white border border-slate-200 rounded-xl p-2.5 h-10 text-slate-805"
                    >
                      <option value="driving">Driving Academy</option>
                      <option value="realestate">Real Estate Brokerage</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700 block">Rating Score (1-5 Star icon)</label>
                    <select
                      value={testForm.rating}
                      onChange={(e) => setTestForm({ ...testForm, rating: parseInt(e.target.value) || 5 })}
                      className="w-full bg-white border border-slate-200 rounded-xl p-2.5 h-10 text-slate-800"
                    >
                      {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">Client feedback quote</label>
                  <textarea
                    rows={3} required placeholder="Paste client direct endorsement quotes..."
                    value={testForm.content} onChange={(e) => setTestForm({ ...testForm, content: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3"
                  />
                </div>

                <div className="flex gap-2 py-2">
                  <input
                    type="checkbox" id="testFeat" checked={testForm.featuredOnHome}
                    onChange={(e) => setTestForm({ ...testForm, featuredOnHome: e.target.checked })}
                    className="w-4 h-4 text-emerald-600 rounded cursor-pointer"
                  />
                  <label htmlFor="testFeat" className="font-semibold text-slate-700 cursor-pointer">Feature this instantly on Home page</label>
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-100">
                  <button type="submit" className="bg-slate-900 hover:bg-slate-850 text-white font-bold px-5 py-2.5 rounded-xl cursor-pointer">Commit Testimonial</button>
                  <button type="button" onClick={resetForms} className="border border-slate-200 text-slate-500 font-bold px-5 py-2.5 rounded-xl">Cancel</button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs divide-y divide-slate-100">
                <thead>
                  <tr className="bg-slate-50/40 text-slate-500 font-bold col-span-3">
                    <th className="p-4">Author Name</th>
                    <th className="p-4">Business unit</th>
                    <th className="p-4">Score Star</th>
                    <th className="p-4">Direct quote message</th>
                    <th className="p-4 font-mono">Featured Home</th>
                    <th className="p-4 text-right">Operations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {testimonials.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/10">
                      <td className="p-4 font-bold text-slate-800 font-display">{item.clientName}</td>
                      <td className="p-4 uppercase font-bold text-[9px] tracking-wide">
                        <span className={`px-2 py-0.5 rounded ${
                          item.businessType === 'driving' ? 'bg-teal-50 text-teal-700' : 'bg-amber-50 text-amber-800'
                        }`}>{item.businessType}</span>
                      </td>
                      <td className="p-4 text-amber-400 font-bold">
                        <div className="flex gap-0.5">
                          {Array.from({ length: item.rating || 5 }).map((_, i) => (
                            <LucideIcon key={i} name="Star" size={11} className="fill-amber-400 shrink-0" />
                          ))}
                        </div>
                      </td>
                      <td className="p-4 text-slate-500 max-w-sm truncate italic">"{item.content}"</td>
                      <td className="p-4 font-bold">
                        <span className={`px-2 py-0.5 rounded font-mono text-[9px] ${
                          item.featuredOnHome ? 'bg-emerald-50 text-emerald-600 font-black' : 'bg-slate-100 text-slate-400'
                        }`}>{item.featuredOnHome ? 'YES' : 'NO'}</span>
                      </td>
                      <td className="p-4 text-right space-x-2 font-bold">
                        <button
                          onClick={() => {
                            setEditingId(item.id);
                            setTestForm({
                              clientName: item.clientName || '',
                              content: item.content || '',
                              rating: item.rating || 5,
                              businessType: item.businessType || 'driving',
                              featuredOnHome: item.featuredOnHome === true
                            });
                            setShowForm(true);
                          }}
                          className="text-teal-600 hover:text-teal-850"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTestimonial(item.id, item.clientName)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 2. CALLBACKS TAB */}
        {activeSubTab === 'callbacks' && (
          <div className="space-y-6">
            
            {/* Inbox header, search controls and Excel report downloader */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              
              <div className="flex gap-4 flex-grow w-full max-w-xl">
                <input
                  type="text" placeholder="Search incoming leads (Phone, email, or name)..."
                  value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-205 border-slate-200 text-xs rounded-xl py-2 px-3.5 h-[40px] focus:outline-none"
                />
                
                <select
                  value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="bg-slate-50 border border-slate-200 text-xs rounded-xl px-3 h-[40px]"
                >
                  <option value="all">Inbox: All</option>
                  <option value="Unread">Unread Status Only</option>
                  <option value="Read">Read Status Only</option>
                  <option value="Replied">Replied Status Only</option>
                </select>
              </div>

              <button
                onClick={exportCallbacksToCSV}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer w-full sm:w-auto justify-center"
              >
                <LucideIcon name="Briefcase" size={14} />
                Export CSV Leads Report
              </button>
            </div>

            {/* List inbox panels */}
            <div className="space-y-4">
              {getFilteredCallbacks().map((item) => {
                const dateVal = item.createdAt 
                  ? new Date(item.createdAt.seconds * 1000).toLocaleString() 
                  : 'N/A';
                return (
                  <div 
                    key={item.id} 
                    className={`border rounded-2xl p-5 text-xs transition-all relative ${
                      item.status === 'Replied' 
                        ? 'bg-slate-50/40 border-slate-150' 
                        : item.status === 'Read' 
                          ? 'bg-white border-slate-150' 
                          : 'bg-indigo-50/5 border-slate-250 ring-1 ring-slate-100 shadow-xs'
                    }`}
                  >
                    {/* Floating unread dot */}
                    {(!item.status || item.status === 'Unread') && (
                      <span className="absolute top-4 left-4 w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start pl-3">
                      
                      {/* Left contact metadata */}
                      <div className="md:col-span-4 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800 font-display text-sm block">
                            {item.fullName}
                          </span>
                          <span className={`text-[9px] font-mono leading-none tracking-wide rounded px-1.5 py-0.5 font-bold uppercase ${
                            item.serviceType === 'driving' ? 'bg-teal-50 text-teal-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {item.serviceType}
                          </span>
                        </div>

                        <p className="text-slate-500 font-mono flex items-center gap-1">
                          <LucideIcon name="Phone" size={11} className="text-slate-400" />
                          {item.phoneNumber}
                        </p>
                        {item.email && (
                          <p className="text-slate-400 truncate flex items-center gap-1">
                            <LucideIcon name="Mail" size={11} className="text-slate-400" />
                            {item.email}
                          </p>
                        )}
                        <p className="text-[10px] text-slate-400 font-mono block">Received: {dateVal}</p>
                      </div>

                      {/* Msg description */}
                      <div className="md:col-span-4">
                        <p className="font-bold text-slate-600 text-[10px] uppercase font-mono tracking-wider">Interest context</p>
                        <p className="text-slate-805 text-slate-800 font-medium mt-1">
                          {item.serviceInterest || 'General Inquiry'}
                        </p>
                        {item.message && (
                          <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl mt-2 text-slate-500 font-light italic leading-relaxed">
                            "{item.message}"
                          </div>
                        )}
                      </div>

                      {/* Admin Notes & Status Toggles */}
                      <div className="md:col-span-4 space-y-3 bg-slate-50/50 p-4 rounded-xl border border-dashed border-slate-200">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-bold text-slate-500 uppercase font-mono">Operations Tracker</span>
                          
                          <div className="flex gap-1.5">
                            {(['Unread', 'Read', 'Replied'] as const).map(st => (
                              <button
                                key={st}
                                onClick={() => handleUpdateCallbackStatus(item.id, st)}
                                className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded cursor-pointer select-none border transition-all ${
                                  (item.status || 'Unread') === st 
                                    ? 'bg-slate-900 border-slate-900 text-white font-extrabold' 
                                    : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Note textarea */}
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-505 text-slate-500 uppercase font-mono block">Administrative Internal Notes</label>
                          <textarea
                            placeholder="Type progress info (call logged, scheduled, etc)..."
                            value={item.adminNotes || ''}
                            onChange={(e) => handleUpdateAdminNotes(item.id, e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl p-2 text-[10px] focus:outline-none"
                            rows={2}
                          />
                        </div>

                        <div className="text-right">
                          <button
                            onClick={() => handleDeleteCallback(item.id)}
                            className="text-red-500 hover:text-red-750 text-[10px] font-bold cursor-pointer"
                          >
                            Delete Lead
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                );
              })}
              {callbacks.length === 0 && (
                <div className="text-center py-16 border border-dashed border-slate-200 rounded-3xl bg-slate-50/50 text-slate-400 text-xs font-light italic">
                  Callbacks registry empty! Patient safety leads will queue here automatically.
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. CORE BUSINESS CONTACTS */}
        {activeSubTab === 'business' && (
          <form onSubmit={handleSaveBusinessInfo} className="max-w-2xl space-y-6 text-xs">
            <div className="space-y-2 border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-sm text-slate-800">
                Core Corporate Contacts Registry
              </h3>
              <p className="text-[11px] text-slate-500 text-slate-400 mt-0.5">Editing values on this page alters headers, scheduling, physical text parameters, and footers universally across all layouts.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Universal Helpline No</label>
                <input
                  type="text" required value={bizForm.phone}
                  onChange={(e) => setBizForm({ ...bizForm, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10 mt-1 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-70 block">Universal Enquiry Email</label>
                <input
                  type="email" required value={bizForm.email}
                  onChange={(e) => setBizForm({ ...bizForm, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10 mt-1 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">Primary Head Office Location</label>
              <input
                type="text" required value={bizForm.address}
                onChange={(e) => setBizForm({ ...bizForm, address: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10 mt-1 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 block">General Operational Scheduling Hours</label>
              <input
                type="text" required value={bizForm.hours}
                onChange={(e) => setBizForm({ ...bizForm, hours: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 h-10 mt-1 focus:outline-none"
              />
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4">
              <label className="font-black text-slate-800 block">Social Media Presence Links</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-550 block font-bold text-slate-500">Facebook URL</span>
                  <input
                    type="text" value={bizForm.facebook}
                    onChange={(e) => setBizForm({ ...bizForm, facebook: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-550 block font-bold text-slate-500">Instagram URL</span>
                  <input
                    type="text" value={bizForm.instagram}
                    onChange={(e) => setBizForm({ ...bizForm, instagram: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 h-10"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-550 block font-bold text-slate-500">Linkedin URL</span>
                  <input
                    type="text" value={bizForm.linkedin}
                    onChange={(e) => setBizForm({ ...bizForm, linkedin: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 h-10"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-left">
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-xl cursor-pointer shadow-sm transition-colors font-display"
              >
                Commit Business Configs Live
              </button>
            </div>
          </form>
        )}

      </div>

    </div>
  );
}
