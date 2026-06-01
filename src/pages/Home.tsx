import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Container from '../components/Container';
import Button from '../components/Button';
import LucideIcon from '../components/LucideIcon';
import TestimonialCard from '../components/TestimonialCard';
import { testimonials } from '../data';

export default function Home() {
  const heroTestimonial = testimonials.slice(0, 2);

  return (
    <div className="pt-20">
      
      {/* 1. HERO SECTION (SaaS Landing / Split Layout) */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh] md:min-h-[85vh] relative">
          
          {/* Left Column: Driving Academy Half */}
          <div className="bg-[#1a365d] p-8 sm:p-12 md:p-16 flex flex-col justify-center relative overflow-hidden text-left border-b lg:border-b-0 lg:border-r border-white/10 text-white">
            {/* Background ambient accent */}
            <div className="absolute inset-x-0 bottom-0 top-0 bg-[radial-gradient(ellipse_at_left,rgba(49,151,149,0.15),transparent_60%)] pointer-events-none" />
            
            <div className="relative z-10 space-y-6 max-w-xl">
              <motion.div 
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="text-[#319795] font-display font-bold text-xs sm:text-sm uppercase tracking-widest flex items-center gap-2"
              >
                <span className="w-8 h-[2px] bg-[#319795]" /> Licensed Safety Instruction
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight"
              >
                Master the Road with <span className="text-[#319795]">Confidence.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-300 text-base sm:text-lg leading-relaxed font-light"
              >
                Patient instructors, defensive hazard drills, flexible pickup service, and guaranteed certification success for students of all ages.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-4"
              >
                <Link to="/driving">
                  <Button 
                    color="teal" 
                    variant="primary" 
                    className="px-8 py-4 text-base font-bold rounded-xl shadow-lg border border-[#319795] flex items-center gap-2 group"
                  >
                    Book First Lesson 
                    <LucideIcon name="Car" size={18} className="transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Real Estate Advisory Half */}
          <div className="bg-[#2d3748] p-8 sm:p-12 md:p-16 flex flex-col justify-center relative overflow-hidden text-left text-white">
            {/* Background ambient accent */}
            <div className="absolute inset-x-0 bottom-0 top-0 bg-[radial-gradient(ellipse_at_right,rgba(214,158,46,0.12),transparent_60%)] pointer-events-none" />
            
            <div className="relative z-10 space-y-6 max-w-xl">
              <motion.div 
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="text-[#d69e2e] font-display font-bold text-xs sm:text-sm uppercase tracking-widest flex items-center gap-2"
              >
                <span className="w-8 h-[2px] bg-[#d69e2e]" /> Premium Real Estate
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight"
              >
                Find Your Home with <span className="text-[#d69e2e]">Trust.</span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-300 text-base sm:text-lg leading-relaxed font-light"
              >
                Expert guidance in buying, selling, custom home staging, and certified evaluations across regional suburbs with John Smith.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-4"
              >
                <Link to="/real-estate">
                  <Button 
                    color="gold" 
                    variant="primary" 
                    className="px-8 py-4 text-base font-bold rounded-xl shadow-lg border border-[#d69e2e]/20 flex items-center gap-2 group"
                  >
                    Browse Listings 
                    <LucideIcon name="Home" size={18} className="transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Central Overlap Branding Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-5 rounded-full shadow-2xl border-8 border-[#f7fafc] z-20 hidden lg:flex items-center justify-center w-44 h-44 select-none">
            <div className="text-[#1a365d] font-black text-center space-y-1">
              <div className="text-[10px] tracking-widest font-mono font-bold uppercase opacity-60">EST. 2008</div>
              <div className="text-lg leading-none font-extrabold tracking-tight">TWO EXCELLENT</div>
              <div className="text-xs font-mono font-bold tracking-widest text-[#ed8936] uppercase">SERVICES</div>
            </div>
          </div>

        </div>
      </section>

      {/* BOTTOM FEATURE BAR (Quick Stats) */}
      <section className="bg-white border-b border-gray-200 py-8 relative z-10 shadow-xs">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-gray-100">
            
            {/* Stat 1 */}
            <div className="flex items-center gap-4 py-4 sm:py-0 lg:pl-0">
              <div className="w-12 h-12 rounded-full bg-[#1a365d]/10 flex items-center justify-center text-[#1a365d] shrink-0">
                <LucideIcon name="CheckCircle" size={24} className="stroke-[2.5]" />
              </div>
              <div>
                <div className="text-2xl font-black text-[#1a365d] leading-none">95%</div>
                <div className="text-[10px] text-gray-500 font-mono tracking-wider font-bold uppercase mt-1">Pass Rate</div>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-4 py-4 sm:py-0 lg:pl-6">
              <div className="w-12 h-12 rounded-full bg-[#319795]/10 flex items-center justify-center text-[#319795] shrink-0">
                <LucideIcon name="Users" size={24} className="stroke-[2.5]" />
              </div>
              <div>
                <div className="text-2xl font-black text-[#1a365d] leading-none">500+</div>
                <div className="text-[10px] text-gray-500 font-mono tracking-wider font-bold uppercase mt-1">Students Trained</div>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-4 py-4 sm:py-0 lg:pl-6">
              <div className="w-12 h-12 rounded-full bg-[#d69e2e]/10 flex items-center justify-center text-[#d69e2e] shrink-0">
                <LucideIcon name="Home" size={24} className="stroke-[2.5]" />
              </div>
              <div>
                <div className="text-2xl font-black text-[#1a365d] leading-none">200+</div>
                <div className="text-[10px] text-gray-500 font-mono tracking-wider font-bold uppercase mt-1">Properties Sold</div>
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex items-center gap-4 py-4 sm:py-0 lg:pl-6">
              <div className="w-12 h-12 rounded-full bg-[#ed8936]/10 flex items-center justify-center text-[#ed8936] shrink-0">
                <LucideIcon name="Award" size={24} className="stroke-[2.5]" />
              </div>
              <div>
                <div className="text-2xl font-black text-[#1a365d] leading-none">15Y+</div>
                <div className="text-[10px] text-gray-500 font-mono tracking-wider font-bold uppercase mt-1">Combined Exp.</div>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 2. DUAL BUSINESS QUICK CARDS & STATISTICS */}
      <section className="py-20 bg-[#f7fafc]">
        <Container>
          
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              A Direct Gateway To Our Business Pillars
            </h2>
            <p className="text-slate-500 text-base font-light">
              We operate two specialized, highly-vetted divisions focused on providing defensive road handling and top-tier real estate advisory services. Click below to explore services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Driving Quick Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all group"
            >
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center">
                  <LucideIcon name="Car" size={22} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-slate-900">
                    Smith Safety Driving School
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Accredited personal trainer safety programs covering teens, adults, state mock examinations, and highway defensive maneuvers.
                  </p>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                  <div>
                    <p className="font-display font-extrabold text-3xl text-teal-600">500+</p>
                    <p className="text-xs text-slate-500 uppercase font-mono mt-1 tracking-wider">Students Trained</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-3xl text-teal-600">95%</p>
                    <p className="text-xs text-slate-500 uppercase font-mono mt-1 tracking-wider">First-Pass Rate</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link to="/driving">
                  <Button 
                    color="navy" 
                    variant="primary" 
                    className="w-full bg-[#1a365d] hover:bg-teal-700 text-white rounded-xl py-3 text-center flex items-center justify-center gap-2 group-hover:bg-slate-900"
                  >
                    Driving School Services 
                    <LucideIcon name="ArrowRight" size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Real Estate Quick Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all group"
            >
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center">
                  <LucideIcon name="Home" size={22} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-slate-900">
                    Trusted Real Estate Brokerage
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Custom property representation for listings, staging, investments, and home valuation models backed by deep regional expertise.
                  </p>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                  <div>
                    <p className="font-display font-extrabold text-3xl text-amber-600">200+</p>
                    <p className="text-xs text-slate-500 uppercase font-mono mt-1 tracking-wider">Properties Sold</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-3xl text-amber-600">4.9/5</p>
                    <p className="text-xs text-slate-500 uppercase font-mono mt-1 tracking-wider">Client Rating</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link to="/real-estate">
                  <Button 
                    color="orange" 
                    variant="primary" 
                    className="w-full rounded-xl py-3 text-center flex items-center justify-center gap-2 group-hover:bg-slate-900"
                  >
                    Browse Local Listings 
                    <LucideIcon name="ArrowRight" size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>

          </div>
        </Container>
      </section>

      {/* 3. WHY CHOOSE ME SECTION */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#ed8936] uppercase bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
              Unified Excellence
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              One Agent, Infinite Strategic Integration
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              John Smith utilizes identical high standards of safety checks, meticulous regulatory reviews, and community loyalty to power both operating businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Value card 1 */}
            <div className="bg-[#f0f4f8]/50 border border-slate-100 p-8 rounded-3xl space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#1a365d]/5 text-[#1a365d] border border-[#1a365d]/10 flex items-center justify-center mx-auto mb-4">
                <LucideIcon name="Award" size={24} />
              </div>
              <h3 className="font-display font-semibold text-lg text-slate-900">
                15+ Years Active Experience
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Fully seasoned in tracking county development patterns, managing dual safety vehicles, and negotiating legal titles with precision.
              </p>
            </div>

            {/* Value card 2 */}
            <div className="bg-[#f0f4f8]/50 border border-slate-100 p-8 rounded-3xl space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center mx-auto mb-4">
                <LucideIcon name="ShieldAlert" size={24} />
              </div>
              <h3 className="font-display font-semibold text-lg text-slate-900">
                Accredited State Licensing
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Double accredited as both an authorized State Safety Driving Instructor and a certified Broker agent with active state memberships.
              </p>
            </div>

            {/* Value card 3 */}
            <div className="bg-[#f0f4f8]/50 border border-slate-100 p-8 rounded-3xl space-y-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center mx-auto mb-4">
                <LucideIcon name="Users" size={24} />
              </div>
              <h3 className="font-display font-semibold text-lg text-slate-900">
                Deep Community Network
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We retain massive connection indexes with local banks, insurance discount offices, municipal boards, and regional contractors.
              </p>
            </div>

          </div>
        </Container>
      </section>

      {/* 4. LATEST FROM BOTH BUSINESS DIVISION HIGHLIGHTS */}
      <section className="py-20 bg-[#f7fafc] border-t border-b border-slate-100">
        <Container>
          
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Divisional Highlights & Offers
            </h2>
            <p className="text-slate-500 text-base font-light">
              Get the latest seasonal news, upcoming availability slots, or featured properties direct from our divisions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Driving School Highlight Banner */}
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="relative h-48 bg-teal-900 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=850" 
                    alt="Driving Class" 
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute top-4 left-4 bg-teal-600 text-white text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Offer Active
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    Defensive Safety Discount Program
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Book our Standard 10-Hour Academy program this month and claim free registration for our defensive hazard simulation module (normally valued at $95). Claim your auto-insurance discount code immediately.
                  </p>
                  
                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5 font-mono">
                      <LucideIcon name="Check" size={14} className="text-teal-600" />
                      Free 1-hour simulator training module setup
                    </li>
                    <li className="flex items-center gap-1.5 font-mono">
                      <LucideIcon name="Check" size={14} className="text-teal-600" />
                      Includes insurance certificate authorization
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-8 pt-0">
                <Link to="/driving">
                  <Button variant="outline" color="navy" className="w-full text-teal-650 hover:text-white hover:bg-teal-600">
                    Claim Driving Offer
                  </Button>
                </Link>
              </div>
            </div>

            {/* Real Estate Highlight Banner */}
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="relative h-48 bg-amber-900 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=850" 
                    alt="Real Estate Listing" 
                    className="w-full h-full object-cover opacity-60 animate-none"
                  />
                  <div className="absolute top-4 left-4 bg-[#ed8936] text-white text-xs font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    New Just Sold
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    The Local Market Value Update
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Average sales rates in Oakridge and Pinecrest grew by 8.4% last quarter. Curious what your property valuation is in the current climate? Request a custom, certified Comparative Market Analysis.
                  </p>

                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5 font-mono">
                      <LucideIcon name="Check" size={14} className="text-amber-500" />
                      Complimentary detailed property review map
                    </li>
                    <li className="flex items-center gap-1.5 font-mono">
                      <LucideIcon name="Check" size={14} className="text-amber-500" />
                      Expert pricing advice based on live sales indices
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-8 pt-0">
                <Link to="/real-estate">
                  <Button variant="outline" color="orange" className="w-full text-[#ed8936] hover:text-white hover:bg-[#ed8936]">
                    Request Market Valuation
                  </Button>
                </Link>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 5. TESTIMONIAL PREVIEW */}
      <section className="py-20 bg-white">
        <Container>
          
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-teal-650 uppercase bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100">
              Verified Reviews
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Loved By Road Learners & Homeowners Alike
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              Read real stories from single-family home buyers and beginner driving students who successfully secured safe travel on our local roads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {heroTestimonial.map((test) => (
              <TestimonialCard
                key={test.id}
                id={test.id}
                name={test.name}
                role={test.role}
                text={test.text}
                rating={test.rating}
                businessType={test.businessType}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/about">
              <Button color="navy" variant="secondary" className="px-8 cursor-pointer">
                View Entire About & Timeline History
              </Button>
            </Link>
          </div>

        </Container>
      </section>

      {/* 6. GLOBAL CTA BAR */}
      <section className="bg-slate-900 text-white py-14 border-t border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(237,137,54,0.08),transparent_40%)]" />
        <Container className="relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-slate-950/40 p-8 sm:p-12 rounded-3xl border border-slate-800/80">
            <div className="space-y-3 text-center lg:text-left">
              <h3 className="font-display font-bold text-2xl sm:text-3xl">Let's Discuss Your Strategic Direction</h3>
              <p className="text-slate-400 text-sm max-w-xl font-light">Get a tailored callback regarding our upcoming lesson schedule, defensive certifications, or customized real estate valuation listings.</p>
            </div>
            <Link to="/contact">
              <Button color="orange" className="px-8 py-4 text-base font-bold shadow-lg shadow-orange-500/10">
                Book Consultation Now
              </Button>
            </Link>
          </div>
        </Container>
      </section>

    </div>
  );
}
