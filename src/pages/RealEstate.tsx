import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Container from '../components/Container';
import PageHero from '../components/PageHero';
import Button from '../components/Button';
import LucideIcon from '../components/LucideIcon';
import { properties, realEstateServices, neighborhoods } from '../data';
import { Property, Neighborhood } from '../types';

export default function RealEstate() {
  // Favorites toggle array state
  const [favorites, setFavorites] = useState<string[]>([]);
  // Expand details modal active state
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  // Expand neighborhood modal active state
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood | null>(null);
  // Guidelines tab active indicator
  const [activeTab, setActiveTab] = useState<'buyers' | 'sellers'>('buyers');

  // Toggle Favorite
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent modal opening
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const trendingStats = [
    { label: 'Avg Days on Market', value: '14 Days', desc: 'Regional benchmark: 31 days' },
    { label: 'Sale-to-List Ratio', value: '102.4%', desc: 'Sellers receive over asking' },
    { label: 'Properties Exchanged', value: '200+', desc: 'John Smith certified closures' },
  ];

  return (
    <div className="pt-20">
      
      {/* 1. HERO SECTION */}
      <PageHero
        title="Your Trusted Guide in Property Investment"
        subtitle="Meticulous representation, local high-integrity valuations, and strategic negotiation tools to unlock deep equity value in your real estate milestones."
        badge="Accredited Broker Team"
        iconName="Home"
        accentColor="orange"
        imageBg="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200"
      >
        <a href="#listings">
          <Button color="orange" variant="primary" className="py-3.5 px-6">
            Browse Featured Listings
            <LucideIcon name="ArrowRight" size={15} className="ml-2" />
          </Button>
        </a>
        <Link to="/contact?service=realestate">
          <Button color="navy" variant="outline" className="py-3.5 px-6 text-white border-white/20 hover:bg-white/10">
            Free Home Evaluation
          </Button>
        </Link>
      </PageHero>

      {/* 2. SERVICES OFFERED CARDS */}
      <section className="py-20 bg-white border-b border-slate-150">
        <Container>
          
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#ed8936] uppercase bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
              Integrity Solutions
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Real Estate Services Handled Sincerely
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              We leverage analytical Comparative Market metrics, modern media frameworks, and localized staging consultants to optimize buying or listing experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {realEstateServices.map((srv) => (
              <div 
                key={srv.id}
                className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center mb-5">
                    <LucideIcon name={srv.iconName} size={20} />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-slate-900 mb-3">{srv.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{srv.description}</p>
                </div>
                
                <Link to="/contact?service=realestate" className="text-xs font-semibold uppercase tracking-wider text-amber-650 hover:text-slate-950 flex items-center gap-1">
                  Enquire Here 
                  <LucideIcon name="ArrowRight" size={11} />
                </Link>
              </div>
            ))}
          </div>

        </Container>
      </section>

      {/* 3. FEATURED PROPERTIES GRID */}
      <section id="listings" className="py-20 bg-[#f7fafc]">
        <Container>
          
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-teal-650 uppercase bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100">
              Live Showcase
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Featured Local Listings
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              Click individual listing cards to launch deep 3D-overview parameters, floor listings, pricing specifications, and custom structural reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((prop) => {
              const isFav = favorites.includes(prop.id);
              return (
                <motion.div
                  key={prop.id}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedProperty(prop)}
                  className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="relative h-56 bg-slate-100 overflow-hidden">
                    {/* Main pic */}
                    <img 
                      src={prop.imageUrl} 
                      alt={prop.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

                    {/* Pending/Sale Badge */}
                    <span className={`absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white shadow-sm ${
                      prop.status === 'For Sale' ? 'bg-teal-600' : 'bg-slate-755 bg-amber-500'
                    }`}>
                      {prop.status}
                    </span>

                    {/* Heart Favorite Toggle Button */}
                    <button
                      onClick={(e) => toggleFavorite(prop.id, e)}
                      className={`absolute top-4 right-4 w-9 h-9 rounded-xl flex items-center justify-center transition-colors shadow-sm focus:outline-none bg-slate-900/40 text-white hover:bg-slate-900/60 cursor-pointer`}
                      aria-label={isFav ? "Remove from Favorites" : "Add to Favorites"}
                    >
                      <LucideIcon 
                        name="Heart" 
                        size={16} 
                        className={`transition-all ${isFav ? 'fill-red-500 text-red-500 scale-110' : 'text-white'}`} 
                      />
                    </button>

                    {/* Price banner on card bottom */}
                    <div className="absolute bottom-4 left-4">
                      <span className="font-display font-bold text-xl text-white drop-shadow-md">
                        {prop.price}
                      </span>
                    </div>
                  </div>

                  {/* Body Specs */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs text-[#ed8936] font-semibold font-mono tracking-wider uppercase">
                        {prop.type} • {prop.neighborhood}
                      </p>
                      <h4 className="font-display font-semibold text-slate-900 text-base group-hover:text-[#1a365d] transition-colors leading-snug">
                        {prop.title}
                      </h4>
                      <p className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                        <LucideIcon name="MapPin" size={12} className="text-slate-400" />
                        {prop.address}
                      </p>
                    </div>

                    {/* Amenities Checklist items */}
                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-50 text-slate-500 font-mono text-xs text-center">
                      <div className="flex flex-col items-center justify-center bg-slate-50 rounded-xl p-2.5">
                        <span className="font-bold text-slate-800 flex items-center gap-1">
                          <LucideIcon name="Bed" size={13} className="text-slate-400" />
                          {prop.beds}
                        </span>
                        <span className="text-[10px] mt-0.5">Beds</span>
                      </div>
                      <div className="flex flex-col items-center justify-center bg-slate-50 rounded-xl p-2.5">
                        <span className="font-bold text-slate-800 flex items-center gap-1">
                          <LucideIcon name="Bath" size={13} className="text-slate-400" />
                          {prop.baths}
                        </span>
                        <span className="text-[10px] mt-0.5">Baths</span>
                      </div>
                      <div className="flex flex-col items-center justify-center bg-slate-50 rounded-xl p-2.5">
                        <span className="font-bold text-slate-800 flex items-center gap-1">
                          <LucideIcon name="Square" size={11} className="text-slate-400" />
                          {prop.sqft}
                        </span>
                        <span className="text-[10px] mt-0.5">Sq Ft</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0">
                    <Button variant="secondary" color="orange" className="w-full text-xs font-bold py-2.5 rounded-xl">
                      View Details Card
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </Container>
      </section>

      {/* 4. MARKET STATISTICS SECTION WITH UNIQUE BLOCKS */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative border-t border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(237,137,54,0.1),transparent_40%)]" />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ed8936] uppercase bg-amber-500/10 text-amber-400 px-3 py-1.5 rounded-full border border-amber-500/20">
                Market Analytics
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl">
                The J&S Competitive Advantage Index
              </h2>
              <p className="text-slate-405 text-slate-400 text-sm sm:text-base leading-relaxed font-light">
                We track every closing metric across local suburbs so that our listing consultations reflect exact real pricing thresholds, saving clients money on buyer-side margins.
              </p>

              {/* Stats Grid */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                {trendingStats.map((st, i) => (
                  <div key={i} className="flex justify-between items-center bg-slate-950/40 border border-slate-850 p-4 rounded-xl">
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-mono">{st.label}</p>
                      <p className="text-[11px] text-amber-400 mt-1">{st.desc}</p>
                    </div>
                    <p className="font-display font-extrabold text-2xl text-[#ed8936]">{st.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Trend Chart Simulation using styled SVG */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full bg-slate-950/50 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-2xl relative">
              <div className="space-y-1 mb-6">
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">Pricing Trend Report</span>
                <h3 className="font-display font-semibold text-lg">Local Median Luxury House Values (2023 - 2026)</h3>
                <p className="text-xs text-slate-500">Average sales values in thousands of dollars ($k)</p>
              </div>

              {/* Chart Grid Blocks */}
              <div className="grid grid-cols-4 gap-4 items-end h-64 pt-6 border-b border-l border-slate-800 pl-4 pb-2">
                {[
                  { yr: '2023', val: 560, h: 'h-[40%]', label: '$560k' },
                  { yr: '2024', val: 680, h: 'h-[55%]', label: '$680k' },
                  { yr: '2025', val: 810, h: 'h-[75%]', label: '$810k' },
                  { yr: '2026 (Live)', val: 925, h: 'h-[95%]', label: '$925k' }
                ].map((col, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-end gap-3 h-full group cursor-default">
                    <span className="text-[11px] font-bold text-amber-400 opacity-60 group-hover:opacity-100 transition-opacity font-mono">{col.label}</span>
                    <div className={`w-full ${col.h} bg-gradient-to-t from-orange-600 to-amber-450 hover:to-amber-300 rounded-t-lg transition-all duration-300 shadow-lg shadow-[#ed8936]/10`} />
                    <span className="text-xs text-slate-400 font-mono">{col.yr}</span>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-slate-500 mt-4 leading-relaxed text-center font-mono">
                *Compiled quarterly through state MLS records of closed local sales. Past results are representative of high market velocity.
              </p>
            </div>

          </div>
        </Container>
      </section>

      {/* 5. NEIGHBORHOOD DIRECTORY GUIDE */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#1a365d] uppercase bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
              Subdivision Guides
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Explore Our Top Subdivisions
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              We focus on representing clients in specific high-demand municipal neighborhoods featuring elite schools, parks, and dining options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {neighborhoods.map((nh) => (
              <div 
                key={nh.id}
                onClick={() => setSelectedNeighborhood(nh)}
                className="bg--200 bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img 
                      src={nh.imageUrl} 
                      alt={nh.name} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-slate-900/60 backdrop-blur-ms text-white text-xs font-sans px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold">
                      {nh.priceRange}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-amber-500 transition-colors">
                      {nh.name}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {nh.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <LucideIcon name="GraduationCap" size={14} className="text-[#ed8936]" />
                    {nh.schools}
                  </span>
                  
                  <button className="mt-4 w-full text-center font-display font-bold text-xs text-amber-650 hover:text-slate-950 uppercase tracking-widest bg-slate-50 border border-slate-105 py-2.5 rounded-xl hover:bg-amber-50 cursor-pointer">
                    Explore Area Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. BUYING VS SELLING TAB SELECTIONS */}
      <section className="py-20 bg-[#f7fafc] border-t border-b border-slate-100 font-sans">
        <Container>
          <div className="max-w-2xl mx-auto bg-white border border-slate-100 rounded-3xl shadow-sm p-6 sm:p-10 space-y-8">
            
            <div className="text-center space-y-3">
              <h2 className="font-display font-bold text-2xl text-slate-900">Advice Directories & Roadmaps</h2>
              <p className="text-slate-500 text-sm max-w-md mx-auto">Toggle below to study required document checks, checklist templates, and advice indexes for transaction steps.</p>
            </div>

            {/* Tab switchers */}
            <div className="flex bg-slate-100 p-1.5 rounded-2xl">
              <button
                onClick={() => setActiveTab('buyers')}
                className={`w-1/2 py-3 rounded-xl font-display font-bold text-sm tracking-wide transition-all cursor-pointer ${
                  activeTab === 'buyers' 
                    ? 'bg-[#1a365d] text-white shadow' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                For Buying Clients
              </button>
              <button
                onClick={() => setActiveTab('sellers')}
                className={`w-1/2 py-3 rounded-xl font-display font-bold text-sm tracking-wide transition-all cursor-pointer ${
                  activeTab === 'sellers' 
                    ? 'bg-[#1a365d] text-white shadow' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                For Listing Sellers
              </button>
            </div>

            {/* Tab Details */}
            <AnimatePresence mode="wait">
              {activeTab === 'buyers' ? (
                <motion.div
                  key="buyers-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <h3 className="font-display font-semibold text-lg text-slate-900">The 4-Step Buyers Roadmap</h3>
                  
                  <div className="space-y-4">
                    {[
                      { num: '01', title: 'Pre-Approval Qualification', desc: 'Secure pre-approval from trusted local lenders to pin down your absolute financing bandwidth.' },
                      { num: '02', title: 'Targeted Scouting Maps', desc: 'We align listings, school directories, and neighborhood walks to isolate candidate units.' },
                      { num: '03', title: 'Strategic Negotiation Offers', desc: 'John structures protective contingencies, inspection timelines, and competitive pricing margins.' },
                      { num: '04', title: 'Title & Key Handover', desc: 'Coordinate with qualified examiners, sign documentation indexes, and collect your keys securely.' }
                    ].map((step, n) => (
                      <div key={n} className="flex gap-4 items-start">
                        <span className="font-mono font-extrabold text-lg text-[#ed8936] bg-amber-50 rounded-lg w-10 h-10 flex items-center justify-center shrink-0 border border-amber-100">
                          {step.num}
                        </span>
                        <div>
                          <h4 className="font-display font-semibold text-sm text-slate-900">{step.title}</h4>
                          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="sellers-panel"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <h3 className="font-display font-semibold text-lg text-slate-900">The 4-Step Listing Roadmap</h3>
                  
                  <div className="space-y-4">
                    {[
                      { num: '01', title: 'Comparative CMA Valuation', desc: 'John indexes live sold comps nearby to balance pricing and maximize offer metrics.' },
                      { num: '02', title: 'Premium Media Staging', desc: 'Complete HDR photography, 3D aerial drone views, and luxury staging setups.' },
                      { num: '03', title: 'Targeted Marketing Channels', desc: 'Syndicate listings to MLS indexes, luxury channels, and customized social media slots.' },
                      { num: '04', title: 'Competing Bid Mitigation', desc: 'We review multiple offer forms, negotiate escalation margins, and secure contracts.' }
                    ].map((step, n) => (
                      <div key={n} className="flex gap-4 items-start">
                        <span className="font-mono font-extrabold text-lg text-teal-600 bg-teal-50 rounded-lg w-10 h-10 flex items-center justify-center shrink-0 border border-teal-100">
                          {step.num}
                        </span>
                        <div>
                          <h4 className="font-display font-semibold text-sm text-slate-900">{step.title}</h4>
                          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </Container>
      </section>

      {/* 7. REAL ESTATE MODAL POPUP FOR DETAILS */}
      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProperty(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full relative z-50 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <LucideIcon name="X" size={16} />
              </button>

              <div className="h-64 bg-slate-100 relative">
                <img 
                  src={selectedProperty.imageUrl} 
                  alt={selectedProperty.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-teal-600 text-white text-xs font-mono font-bold px-2.5 py-1 rounded-full uppercase">
                  {selectedProperty.status}
                </div>
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl px-4 py-2">
                  <span className="font-display font-bold text-xl text-white">
                    {selectedProperty.price}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#ed8936] font-mono tracking-widest uppercase">
                    {selectedProperty.type} • {selectedProperty.neighborhood}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-slate-900 leading-tight">
                    {selectedProperty.title}
                  </h3>
                  <p className="text-sm text-slate-400 font-mono flex items-center gap-1">
                    <LucideIcon name="MapPin" size={13} className="text-slate-400 animate-none" />
                    {selectedProperty.address}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-y border-slate-100 py-4 text-center font-mono text-xs sm:text-sm">
                  <div>
                    <p className="font-extrabold text-slate-800">{selectedProperty.beds} Beds</p>
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-800">{selectedProperty.baths} Baths</p>
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-800">{selectedProperty.sqft} Sq Ft</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-semibold text-sm text-slate-900 uppercase tracking-widest font-mono">Overview Description</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {selectedProperty.description}
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <Link to={`/contact?service=realestate&property=${selectedProperty.id}`} className="w-full">
                    <Button color="orange" className="w-full py-3">
                      Enquire For Viewing Callout
                    </Button>
                  </Link>
                  <Button variant="outline" color="navy" onClick={() => setSelectedProperty(null)} className="w-full py-3">
                    Back to Listings
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 8. NEIGHBORHOOD MODAL DETAILS POPUP */}
      <AnimatePresence>
        {selectedNeighborhood && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNeighborhood(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm animate-none"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden max-w-lg w-full relative z-50 shadow-2xl border border-slate-100 p-6 sm:p-8 space-y-6"
            >
              <button 
                onClick={() => setSelectedNeighborhood(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <LucideIcon name="X" size={14} />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-bold text-[#ed8936] font-mono tracking-widest uppercase">Neighborhood Explorer</span>
                <h3 className="font-display font-bold text-xl text-slate-900">{selectedNeighborhood.name}</h3>
                <p className="text-xs text-slate-400 font-mono">Quarterly Range: {selectedNeighborhood.priceRange}</p>
              </div>

              <p className="text-slate-500 text-sm leading-relaxed">
                {selectedNeighborhood.description}
              </p>

              <div className="space-y-3 bg-slate-50 p-4 rounded-xl text-xs sm:text-sm">
                <p className="text-slate-700 font-medium flex items-center gap-2">
                  <LucideIcon name="GraduationCap" size={14} className="text-[#ed8936]" />
                  <span>Schools: {selectedNeighborhood.schools}</span>
                </p>
                <p className="text-slate-700 font-medium flex items-center gap-2">
                  <LucideIcon name="Compass" size={14} className="text-teal-600" />
                  <span>Vibe Profile: {selectedNeighborhood.vibe}</span>
                </p>
              </div>

              <div className="pt-2">
                <Link to={`/contact?service=realestate&neighborhood=${selectedNeighborhood.id}`} className="block">
                  <Button color="orange" className="w-full py-3 font-bold text-xs uppercase tracking-wider">
                    Schedule Tour Consultation
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
