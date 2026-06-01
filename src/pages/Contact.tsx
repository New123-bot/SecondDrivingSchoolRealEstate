import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Container from '../components/Container';
import PageHero from '../components/PageHero';
import Button from '../components/Button';
import LucideIcon from '../components/LucideIcon';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  preferredContact: 'email' | 'phone';
  bestTime: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    service: 'both',
    preferredContact: 'email',
    bestTime: 'morning',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Set initial service value from URL search parameters (e.g. from Driving pack or Property details)
  useEffect(() => {
    const srvParam = searchParams.get('service');
    const propertyParam = searchParams.get('property');
    const pkgParam = searchParams.get('package');

    let initMsg = '';
    if (propertyParam) {
      initMsg += `Hello John, I am interested in inquiring about property listing ID: ${propertyParam}. Please coordinate a tour. `;
    }
    if (pkgParam) {
      initMsg += `Hello, I would like to register my slot for Driving School package: ${pkgParam}. Please callback to coordinate. `;
    }

    setForm(prev => ({
      ...prev,
      service: srvParam === 'driving' ? 'driving' : srvParam === 'realestate' ? 'realestate' : 'both',
      message: initMsg
    }));
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear error dynamically as user types
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!form.fullName.trim()) {
      tempErrors.fullName = 'First and Last name is required.';
      isValid = false;
    }

    if (!form.email.trim()) {
      tempErrors.email = 'Email address is required.';
      isValid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        tempErrors.email = 'Please apply a valid email layout.';
        isValid = false;
      }
    }

    if (!form.phone.trim()) {
      tempErrors.phone = 'Callable phone number is required.';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'callbackSubmissions'), {
        fullName: form.fullName,
        phoneNumber: form.phone,
        email: form.email,
        serviceType: form.service,
        serviceInterest: form.service === 'driving' 
          ? 'Driving Lessons Consultation' 
          : form.service === 'realestate' 
            ? 'Real Estate Strategy Consultation' 
            : 'Combined Strategy Consultation',
        message: form.message,
        status: 'Unread',
        adminNotes: '',
        createdAt: serverTimestamp()
      });

      setIsSubmitting(false);
      setSubmitSuccess(true);
      setForm({
        fullName: '',
        email: '',
        phone: '',
        service: 'both',
        preferredContact: 'email',
        bestTime: 'morning',
        message: ''
      });
      // Clear success banner after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (err) {
      console.error("Submit failed:", err);
      setIsSubmitting(false);
      alert("Consultation submit failed. Please check network connection.");
    }
  };

  const preContractFAQs = [
    { q: 'What is your typical callback response time?', a: 'Because John supervises driving courses, we respond within 2-4 business hours, generally via an initial phone call if preferred.' },
    { q: 'Where are lessons conducted?', a: 'Lessons start with pick-up straight from your home address or high school within our service boundaries (Oakridge Heights, Pinecrest, Bayside).' },
    { q: 'Is there a consultation fee for home listings?', a: 'Absolutely not. All listing valuations, Comparative Market Analysis (CMA) models, and initial briefings are complimentary.' }
  ];

  return (
    <div className="pt-20">
      
      {/* 1. HERO SECTION */}
      <PageHero
        title="Schedule Your Free Strategy Consultation"
        subtitle="Get direct callbacks regarding custom driving academy packages, mock evaluations, property listing campaigns, or complimentary comparative home checkouts."
        badge="Contact Terminal"
        iconName="Mail"
        accentColor="orange"
      />

      {/* 2. CONTACT COLUMNS SECTION */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Form Column (Left 7cols) */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-100 p-6 sm:p-10 rounded-3xl shadow-xs">
              <div className="space-y-2 mb-8">
                <h3 className="font-display font-bold text-2xl text-slate-900 leading-none">Inquiry Setup Form</h3>
                <p className="text-slate-500 text-sm">Please submit your primary coordination coordinates, and click your preferred divisional service.</p>
              </div>

              {/* Success Overlay Banner */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-teal-50 border border-teal-100 text-teal-800 text-sm font-medium flex items-center gap-2"
                  >
                    <LucideIcon name="CheckCircle" className="text-teal-650 shrink-0" size={18} />
                    <span>Inquiry logged successfully! John Smith will call you back within 2 business hours.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-sm">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="fullName" className="font-semibold text-slate-700">Full Name *</label>
                  <input 
                    type="text" 
                    id="fullName"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your first and last name..."
                    className={`bg-white border text-slate-800 rounded-xl px-4 py-3 focus:outline-none w-full transition-colors ${
                      errors.fullName ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400' : 'border-slate-205 border-slate-200 focus:border-slate-700'
                    }`}
                  />
                  {errors.fullName && <p className="text-xs text-red-500 font-medium">{errors.fullName}</p>}
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="font-semibold text-slate-700">Email Address *</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="e.g. user@domain.com"
                      className={`bg-white border text-slate-800 rounded-xl px-4 py-3 focus:outline-none w-full transition-colors ${
                        errors.email ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400' : 'border-slate-200 focus:border-slate-400'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="font-semibold text-slate-700">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. +1 (555) 000-0000"
                      className={`bg-white border text-slate-800 rounded-xl px-4 py-3 focus:outline-none w-full transition-colors ${
                        errors.phone ? 'border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400' : 'border-slate-200 focus:border-slate-400'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
                  </div>
                </div>

                {/* Service type Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service" className="font-semibold text-slate-700">Division/Service Interested In</label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-3 focus:outline-none w-full font-sans cursor-pointer focus:border-slate-400"
                  >
                    <option value="both">Both Divisions (General Consulting)</option>
                    <option value="driving">Smith Safety Driving School</option>
                    <option value="realestate">Trusted Broker Real Estate</option>
                  </select>
                </div>

                {/* Preferred Method (Radio) & Best Time (Dropdown) Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border border-slate-100 p-4 rounded-xl">
                  
                  <div className="space-y-2">
                    <p className="font-semibold text-slate-700">Preferred Contact Method</p>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-1.5 text-slate-600 font-medium cursor-pointer">
                        <input 
                          type="radio" 
                          name="preferredContact" 
                          value="email" 
                          checked={form.preferredContact === 'email'}
                          onChange={() => setForm(p => ({ ...p, preferredContact: 'email' }))}
                          className="accent-[#ed8936]"
                        />
                        Email
                      </label>
                      <label className="flex items-center gap-1.5 text-slate-600 font-medium cursor-pointer">
                        <input 
                          type="radio" 
                          name="preferredContact" 
                          value="phone" 
                          checked={form.preferredContact === 'phone'}
                          onChange={() => setForm(p => ({ ...p, preferredContact: 'phone' }))}
                          className="accent-[#ed8936]"
                        />
                        Phone Call
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="bestTime" className="font-semibold text-slate-700">Best Time To Connect</label>
                    <select
                      id="bestTime"
                      name="bestTime"
                      value={form.bestTime}
                      onChange={handleChange}
                      className="bg-slate-50 border border-slate-200 text-slate-700 rounded-xl px-3 py-2 focus:outline-none w-full font-sans cursor-pointer focus:border-slate-400"
                    >
                      <option value="morning">Morning (9:00 AM - 12:00 PM)</option>
                      <option value="afternoon">Afternoon (12:00 PM - 5:00 PM)</option>
                      <option value="evening">Evening (5:00 PM - 7:00 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="font-semibold text-slate-700">Special Notes or Description of Needs</label>
                  <textarea 
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Enter details of your target suburb, schedule hours, or custom constraints..."
                    className="bg-white border border-slate-200 text-slate-800 rounded-xl px-4 py-3 focus:outline-none w-full font-sans focus:border-slate-400 resize-none"
                  />
                </div>

                {/* Submit button with Loading state */}
                <Button 
                  type="submit" 
                  color="orange" 
                  disabled={isSubmitting}
                  className="w-full py-4 text-sm font-bold uppercase tracking-wider relative"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Checking Specifications...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-1.5">
                      Submit Consultation Request
                      <LucideIcon name="CheckCircle" size={14} className="text-white shrink-0" />
                    </span>
                  )}
                </Button>

              </form>
            </div>

            {/* Information Sidebar Column (Right 5cols) */}
            <div className="lg:col-span-5 space-y-8 font-sans">
              
              {/* Card 1: Driving division */}
              <div className="border border-slate-100 rounded-2xl p-6 bg-slate-50 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center">
                    <LucideIcon name="Car" size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-slate-900 leading-none">Safety Driving Academy</h4>
                    <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase mt-1">Instructor Division</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <LucideIcon name="Phone" size={14} className="text-teal-600" />
                    +1 (555) 755-9001
                  </p>
                  <p className="flex items-center gap-2">
                    <LucideIcon name="Mail" size={14} className="text-teal-600" />
                    safety@jsbusinessgroup.com
                  </p>
                </div>
              </div>

              {/* Card 2: Real Estate division */}
              <div className="border border-slate-100 rounded-2xl p-6 bg-slate-50 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center">
                    <LucideIcon name="Home" size={20} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-slate-900 leading-none">Broker Real Estate Office</h4>
                    <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase mt-1">Advisory Division</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <p className="flex items-center gap-2">
                    <LucideIcon name="Phone" size={14} className="text-amber-500" />
                    +1 (555) 755-9002
                  </p>
                  <p className="flex items-center gap-2">
                    <LucideIcon name="Mail" size={14} className="text-amber-500" />
                    broker@jsbusinessgroup.com
                  </p>
                </div>
              </div>

              {/* Card 3: Emergency contact block */}
              <div className="border border-amber-200 border-dashed rounded-2xl p-6 bg-amber-50/50 space-y-4 text-center">
                <p className="text-xs text-amber-900 font-medium">Have an emergency schedule cancellation or critical contract question?</p>
                <a 
                  href="https://wa.me/15557559000" 
                  target="_blank" 
                  rel="noreferrer"
                  className="font-display font-semibold text-xs tracking-wider uppercase text-amber-900 hover:text-[#ed8936] flex items-center justify-center gap-1.5 bg-white border border-amber-200 py-3 rounded-xl hover:bg-amber-50/20 shadow-xs cursor-pointer group"
                >
                  <LucideIcon name="Phone" size={13} className="text-amber-600 group-hover:scale-110" />
                  Direct WhatsApp Hotline Mockup
                </a>
              </div>

              {/* Office Hours Table */}
              <div className="border border-slate-100 rounded-2xl p-6 bg-slate-50 space-y-4">
                <h4 className="font-display font-bold text-sm text-slate-900 border-b border-slate-150 pb-2">HQ Working Hours</h4>
                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <div className="flex justify-between border-b border-slate-100 pb-1">
                    <span>Monday - Friday</span>
                    <span className="font-semibold text-slate-800">8:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1">
                    <span>Saturday</span>
                    <span className="font-semibold text-slate-800">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-slate-400 italic">Closed (Emergency Only)</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </Container>
      </section>

      {/* 3. LOCATION OFFICE MAP SIMULATION */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Our Central Headquarters Office
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              Visit our central suite located directly at Bayside Marina Yacht Way. Accessible layout with ample client parking bays.
            </p>
          </div>

          {/* Elegant Map Mockup */}
          <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl overflow-hidden h-[450px] relative flex flex-col justify-between">
            <div className="absolute inset-0 bg-[#16213e] opacity-40 mix-blend-overlay" />
            
            {/* Visual Vector Grid Map Simulation */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px]" />
            <div className="absolute inset-0 z-0 flex items-center justify-center">
              
              {/* Radial heat glow representing pinned region */}
              <div className="w-80 h-80 rounded-full bg-orange-600/10 blur-3xl" />
              
              <div className="text-center relative space-y-4 max-w-sm px-6">
                {/* Pin Circle */}
                <div className="w-16 h-16 rounded-full bg-[#1a365d] border-4 border-white/90 flex items-center justify-center text-white mx-auto shadow-2xl relative animate-bounce">
                  <div className="absolute -bottom-2 w-3 h-3 bg-[#1a365d] rotate-45" />
                  <LucideIcon name="MapPin" size={26} className="fill-orange-500 text-orange-500" />
                </div>
                
                <div className="space-y-1 bg-slate-950/80 p-5 rounded-2xl border border-slate-850 backdrop-blur-md shadow-2xl">
                  <h4 className="font-display font-bold text-sm text-white leading-none">JS Group General Office</h4>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed font-sans">320 Yacht Club Way, Suite 404, Bayside Marina</p>
                  <p className="text-xs text-amber-500 font-mono mt-1.5">Free Valet & Customer Parking Area</p>
                </div>
              </div>
            </div>

            {/* Bottom Info bar */}
            <div className="relative z-10 w-full bg-slate-950/80 border-t border-slate-850 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-xs text-xs sm:text-sm">
              <p className="text-slate-400">Conveniently situated adjacent to Pinecrest Estates, and a 6-minute drive from Oakridge Heights.</p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="font-display font-semibold text-xs tracking-wider uppercase text-amber-500 hover:text-white flex items-center gap-1 inline-block py-2 px-4 bg-slate-900 border border-slate-800 rounded-xl"
              >
                Launch Google Maps 
                <LucideIcon name="ArrowRight" size={12} />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. PRE-CONTACT FAQ ACCORDION SECTION */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-2xl mx-auto space-y-10">
            <h3 className="font-display font-bold text-2xl text-slate-900 text-center leading-none">Common Inquiries Before Contacting</h3>
            
            <div className="space-y-6">
              {preContractFAQs.map((faq, idx) => (
                <div key={idx} className="space-y-2 border-b border-slate-50 pb-5">
                  <h4 className="font-display font-semibold text-slate-900 text-base">{faq.q}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

    </div>
  );
}
