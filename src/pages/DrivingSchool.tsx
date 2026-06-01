import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Container from '../components/Container';
import PageHero from '../components/PageHero';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import LucideIcon from '../components/LucideIcon';
import { drivingServices, drivingPackages, instructors, packageFeatures, drivingFAQs } from '../data';

export default function DrivingSchool() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(prev => prev === index ? null : index);
  };

  return (
    <div className="pt-20">
      
      {/* SECTION 1: DRIVING HERO */}
      <PageHero 
        title="Professional Driving Lessons for All Ages"
        subtitle="Meticulous in-car defensive safety instruction, patient licensed guidance, and flexible scheduling frameworks to build lifelong road driving confidence."
        badge="Accredited Safety Academy"
        iconName="Car"
        accentColor="navy"
        imageBg="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200"
      >
        <Link to="/contact?service=driving">
          <Button color="orange" variant="primary" className="py-3.5 px-6">
            Book Your First Lesson
            <LucideIcon name="ArrowRight" size={15} className="ml-2" />
          </Button>
        </Link>
        <a href="#comparison" className="scroll-smooth">
          <Button color="navy" variant="outline" className="py-3.5 px-6 text-white border-white/20 hover:bg-white/10">
            Compare Packages
          </Button>
        </a>
      </PageHero>

      {/* SECTION 2: SERVICES GRID */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#319795] uppercase bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100">
              Core Modules
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Safety Courses Tailored To You
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              From absolute beginners sitting behind the wheel for the first time to experienced drivers demanding high-speed highway drills or senior licensing refreshes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {drivingServices.map((service) => (
              <ServiceCard
                key={service.id}
                id={service.id}
                title={service.title}
                description={service.description}
                iconName={service.iconName}
                duration={service.duration}
                price={service.price}
                badge={service.badge}
                linkUrl="/contact?service=driving"
                accentColor="teal"
              />
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 3: PACKAGE COMPARISON TABLE */}
      <section id="comparison" className="py-20 bg-[#f7fafc] border-t border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Flexible Package Comparison
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              Choose the exact hour volume and support configuration fitting your schedule, test requirements, and budget constraints.
            </p>
          </div>

          {/* Responsive Layout for Comparison. Desktop Table / Mobile Cards */}
          <div className="hidden md:block overflow-hidden bg-white border border-slate-100 rounded-3xl shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-900 text-white">
                  <th className="p-6 font-display font-semibold text-sm">Course Curriculum Milestone</th>
                  {drivingPackages.map(pkg => (
                    <th key={pkg.id} className="p-6 text-center w-1/4">
                      <p className="font-display font-bold text-base">{pkg.name}</p>
                      <p className="font-display text-2xl font-extrabold text-[#ed8936] mt-2">{pkg.price}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {packageFeatures.map((feature, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="p-6 text-sm font-semibold text-slate-700 font-sans">{feature.name}</td>
                    
                    {/* Basic */}
                    <td className="p-6 text-center text-sm font-sans text-slate-500">
                      {typeof feature.basic === 'boolean' ? (
                        feature.basic ? (
                          <LucideIcon name="CheckCircle" className="text-teal-500 mx-auto" size={18} />
                        ) : (
                          <span className="text-slate-300">—</span>
                        )
                      ) : (
                        <span className="font-medium text-slate-700">{feature.basic}</span>
                      )}
                    </td>
                    
                    {/* Standard */}
                    <td className="p-6 text-center text-sm font-sans text-slate-500">
                      {typeof feature.standard === 'boolean' ? (
                        feature.standard ? (
                          <LucideIcon name="CheckCircle" className="text-teal-500 mx-auto" size={18} />
                        ) : (
                          <span className="text-slate-300">—</span>
                        )
                      ) : (
                        <span className="font-medium text-teal-650">{feature.standard}</span>
                      )}
                    </td>
                    
                    {/* Premium */}
                    <td className="p-6 text-center text-sm font-sans text-slate-500">
                      {typeof feature.premium === 'boolean' ? (
                        feature.premium ? (
                          <LucideIcon name="CheckCircle" className="text-[#ed8936] mx-auto" size={18} strokeWidth={2.5} />
                        ) : (
                          <span className="text-slate-300">—</span>
                        )
                      ) : (
                        <span className="font-bold text-[#ed8936]">{feature.premium}</span>
                      )}
                    </td>
                  </tr>
                ))}
                
                {/* Submit Row */}
                <tr className="bg-slate-50/50">
                  <td className="p-6"></td>
                  {drivingPackages.map(pkg => (
                    <td key={pkg.id} className="p-6 text-center">
                      <Link to={`/contact?service=driving&package=${pkg.id}`}>
                        <Button 
                          color={pkg.id === 'pkg-premium' ? 'orange' : 'navy'}
                          variant={pkg.id === 'pkg-premium' ? 'primary' : 'outline'}
                          className="w-full max-w-[180px] py-2.5 text-xs font-bold"
                        >
                          Book {pkg.name.split(' ')[0]}
                        </Button>
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Cards Mobile Comparison Block */}
          <div className="grid grid-cols-1 gap-6 md:hidden">
            {drivingPackages.map(pkg => (
              <div key={pkg.id} className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4 shadow-sm relative">
                {pkg.id === 'pkg-premium' && (
                  <span className="absolute top-4 right-4 bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    Best Value Selection
                  </span>
                )}
                
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-lg text-slate-900">{pkg.name}</h4>
                  <p className="text-slate-400 text-xs font-mono">{pkg.description}</p>
                </div>

                <p className="font-display text-3xl font-extrabold text-[#ed8936]">{pkg.price}</p>
                
                <ul className="space-y-2 pt-2 border-t border-slate-50 text-sm text-slate-600">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <LucideIcon name="Check" size={14} className="text-teal-600" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <Link to={`/contact?service=driving&package=${pkg.id}`} className="block w-full pt-4">
                  <Button 
                    color="navy" 
                    className="w-full py-3"
                  >
                    Select {pkg.name.split(' ')[0]}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 4: INSTRUCTORS SECTION */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#ed8936] uppercase bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
              Expert Guides
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Patient Certified Instructors
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              Our safety coaches carry certified dual-control brake instructions, local traffic certificates, and structured coaching approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {instructors.map((ins) => (
              <motion.div 
                key={ins.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-lg transition flex flex-col items-center text-center relative group overflow-hidden"
              >
                {/* Photo Placeholder Panel */}
                <div className="w-32 h-32 rounded-full overflow-hidden mb-6 bg-slate-100 border-4 border-slate-55 flex items-center justify-center relative">
                  <img 
                    src={ins.imageUrl} 
                    alt={ins.name} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-teal-600 transition-colors">
                    {ins.name}
                  </h3>
                  <p className="text-xs text-teal-650 font-semibold font-mono tracking-wider uppercase">
                    {ins.experience} Custom Experience
                  </p>
                  <p className="text-slate-500 text-xs">
                    Speciality: {ins.speciality}
                  </p>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 mt-4">
                  {Array.from({ length: 5 }).map((_, n) => (
                    <LucideIcon 
                      key={n} 
                      name="Star" 
                      size={13} 
                      className={n < Math.floor(ins.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} 
                    />
                  ))}
                  <span className="text-xs text-slate-400 font-mono font-bold ml-1">{ins.rating}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 5: FAQ ACCORDION */}
      <section className="py-20 bg-[#f7fafc] border-t border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#1a365d] uppercase bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
              Got Questions?
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              Clear, upfront safety driving information regarding state permissions, schedule changes, and license guarantees.
            </p>
          </div>

          {/* Accordion List */}
          <div className="max-w-2xl mx-auto space-y-4">
            {drivingFAQs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index} 
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-display font-semibold text-slate-900 hover:text-teal-650 transition cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <LucideIcon 
                      name="ChevronDown" 
                      className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-teal-650' : ''}`}
                      size={18}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 pt-0 text-slate-500 text-sm leading-relaxed border-t border-slate-50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 6: SERVICE CTA BANNER */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(49,151,149,0.15),transparent_55%)]" />
        <Container className="relative z-10 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight">
              Ready to Get Behind the Wheel?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base font-light max-w-lg mx-auto">
              Schedule your introductory mock-learning baseline drives with John Smith or his vetted safety instructors today. Passes guaranteed.
            </p>
            <div className="pt-2">
              <Link to="/contact?service=driving">
                <Button color="orange" className="px-8 py-3.5 shadow-lg shadow-orange-500/15 text-sm font-bold uppercase tracking-wider">
                  Book Your Lesson Location
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

    </div>
  );
}
