import { motion } from 'motion/react';
import Container from '../components/Container';
import PageHero from '../components/PageHero';
import LucideIcon from '../components/LucideIcon';
import { aboutTimeline } from '../data';

export default function About() {
  
  const statsOverview = [
    { label: 'Students Trained', value: '500+', desc: 'Accredited safety passes', icon: 'Car', color: 'text-teal-600 font-bold' },
    { label: 'Homes Sold', value: '200+', desc: 'Certified local transitions', icon: 'Home', color: 'text-amber-500 font-bold' },
    { label: 'Years Experience', value: '15+', desc: 'In business since 2011', icon: 'Award', color: 'text-[#1a365d] font-bold' },
    { label: 'Happy Clients', value: '700+', desc: 'Satisfied regional neighbors', icon: 'Users', color: 'text-emerald-600 font-bold' },
  ];

  const coreValues = [
    {
      title: 'Meticulous Integrity',
      icon: 'ShieldAlert',
      desc: 'Whether assessing a dual-brake training vehicle or auditing a legal home title, we handle every detail with pure transparency and structural honesty.'
    },
    {
      title: 'Practical Excellence',
      icon: 'Award',
      desc: 'We never compromise. Our courses leverage stateapproved safety guidelines, and our property consulting integrates predictive comps indices.'
    },
    {
      title: 'Loyal Community Connection',
      icon: 'Heart',
      desc: 'We are lifelong local residents. John continuously sponsors city cleanups, non-profit community drives, and high-school driving safety workshops.'
    }
  ];

  const credentials = [
    { title: 'Authorized State Safety driving Instructor', sub: 'Cert #8945-DS', icon: 'CheckCircle' },
    { title: 'Licensed Broker Associate Agent', sub: 'License #90-RE-114', icon: 'CheckCircle' },
    { title: 'Defensive Hazard counseling Specialist', sub: 'NHTSA Accredited', icon: 'CheckCircle' },
    { title: 'Chamber of Commerce active Lead Member', sub: 'ID #78455', icon: 'CheckCircle' }
  ];

  return (
    <div className="pt-20 font-sans">
      
      {/* 1. HERO SECTION */}
      <PageHero
        title="Two Enterprises, One Standard of Trust"
        subtitle="Learn how John Smith engineered a unified business group combining expert driver defensive coaching with local real estate representation."
        badge="JS Business Group Story"
        iconName="Briefcase"
        accentColor="navy"
        imageBg="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200"
      />

      {/* 2. PROFILE SECTION */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Biography narrative (Left Column) */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ed8936] uppercase bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                The Founder
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                Meet John Smith
              </h2>
              
              <div className="space-y-4 text-slate-500 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  John Smith started his career more than fifteen years ago in traffic safety engineering. Witnessing frequent preventable road accidents caused by hasty planning and driving anxiety, he made it his personal mission to teach high-integrity defensive maneuvers. This led to the founding of <strong>Smith Safety Driving Academy</strong> in 2011.
                </p>
                <p>
                  As an active local resident, John’s continuous alignment with families looking to relocate inspired him to pursue professional real estate licensure. By combining his rigorous attention to detail, strict regulatory standards, and deep neighborhood networks, he entered the property advisory sector in 2017.
                </p>
                <p>
                  Today, through the unified <strong>JS Business Group</strong>, John manages both operating divisions. He believes that navigating the legal complexities of purchasing a home demands the same level of safety, calmness, and structural preparation as sitting behind the steering wheel.
                </p>
              </div>

              {/* Grid of Values */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-50">
                {coreValues.map((val, i) => (
                  <div key={i} className="space-y-2">
                    <div className="w-10 h-10 rounded-xl bg-[#1a365d]/5 text-[#1a365d] flex items-center justify-center">
                      <LucideIcon name={val.icon} size={18} />
                    </div>
                    <h4 className="font-display font-bold text-sm text-slate-900">{val.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Credentials Sidebar (Right Column) */}
            <div className="lg:col-span-5 bg-slate-905 bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-3xl text-white space-y-6 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(49,151,149,0.1),transparent_50%)] pointer-events-none" />
              
              <div className="space-y-4 relative z-10 text-center lg:text-left">
                <div className="w-24 h-24 rounded-2xl overflow-hidden mx-auto lg:mx-0 bg-slate-800 border-2 border-slate-700">
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300" 
                    alt="John Smith headshot" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl">John Smith</h3>
                  <p className="text-xs text-[#ed8936] font-mono tracking-wider uppercase mt-1">Managing Director & Broker</p>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-6 space-y-4 relative z-10 font-sans text-xs">
                <h4 className="font-display font-semibold text-xs uppercase tracking-widest text-slate-400 font-mono">Quick Facts</h4>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex justify-between border-b border-slate-800 pb-2">
                    <span>Industry Tenures</span>
                    <span className="font-bold text-white font-mono">15+ Active Years</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-800 pb-2">
                    <span>Safety Standard Cert</span>
                    <span className="font-bold text-green-400 font-mono">Accredited State Lead</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-800 pb-2">
                    <span>Property Brokerage No</span>
                    <span className="font-bold text-teal-400 font-mono">Broker Assoc. #90RE</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Headquarters Office</span>
                    <span className="font-bold text-white font-mono">Bayside Marina Central</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl text-center space-y-1">
                <p className="text-xs text-slate-400">Consultation Hotline</p>
                <p className="text-sm font-bold text-amber-400 font-mono">+1 (555) 755-9000</p>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 3. TIMELINE GROWTH STORY */}
      <section className="py-20 bg-[#f7fafc] border-t border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#319795] uppercase bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100">
              Our Milestones
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Company Growth Timeline
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              See how our safety instructions and local real estate advisory programs scaled since 2011.
            </p>
          </div>

          <div className="max-w-3xl mx-auto relative border-l-2 border-slate-200 pl-6 sm:pl-8 space-y-12 pb-6">
            {aboutTimeline.map((item, idx) => {
              const theme = {
                driving: 'bg-teal-500 text-white select-none',
                realestate: 'bg-amber-500 text-white select-none',
                both: 'bg-gradient-to-tr from-[#1a365d] to-[#ed8936] text-white'
              }[item.business];

              return (
                <div key={idx} className="relative group">
                  {/* Dot */}
                  <div className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full border-4 border-[#f7fafc] flex items-center justify-center shadow ${theme}`} />
                  
                  <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:shadow-md transition space-y-2">
                    <span className="text-xs font-mono font-bold text-[#ed8936] bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-full inline-block">
                      {item.year}
                    </span>
                    <h3 className="font-display font-bold text-base text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. STATS COUNTER GRID BAR */}
      <section className="py-16 bg-white border-b border-slate-150">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {statsOverview.map((st, i) => (
              <div key={i} className="bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-2xl space-y-3 relative group overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs text-slate-500 group-hover:text-[#ed8936] transition-colors mb-2">
                  <LucideIcon name={st.icon} size={18} />
                </div>
                <div className="space-y-1.5">
                  <p className={`font-display text-3xl sm:text-4xl ${st.color}`}>{st.value}</p>
                  <h4 className="font-display font-bold text-sm text-slate-800">{st.label}</h4>
                  <p className="text-slate-400 text-xs">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. CERTIFICATIONS GRID LIST */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              State Licensing & Badges
            </h2>
            <p className="text-slate-500 text-sm sm:text-base font-light">
              We maintain full legal compliance, authorized insurance certifications, and localized business boards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {credentials.map((cred, i) => (
              <div key={i} className="border border-slate-100 p-6 rounded-2xl bg-[#f7fafc]/40 text-center space-y-3">
                <div className="text-green-550 text-emerald-500 mx-auto w-10 h-10 flex items-center justify-center bg-green-50 rounded-full border border-green-100">
                  <LucideIcon name={cred.icon} size={20} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 leading-snug">{cred.title}</h4>
                  <p className="text-slate-400 text-[11px] font-mono mt-1 font-bold">{cred.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. COMMUNITY ACTION SECTION */}
      <section className="py-20 bg-[#f7fafc] border-t border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ed8936] uppercase bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                Community Focused
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Giving Back, Sponsoring Locally
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-light">
                JS Business Group is dedicated to fueling local community prosperity. Every single quarter, John donates 5% of all driving school training fee yields to high schools to fund defensive driver simulator clinics for lower-income youth.
              </p>

              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <LucideIcon name="Check" className="text-teal-600 mt-1 shrink-0" size={16} />
                  <p className="text-slate-600 text-xs sm:text-sm">High School Driving Simulator sponsorship clinics</p>
                </div>
                <div className="flex gap-3 items-start">
                  <LucideIcon name="Check" className="text-teal-600 mt-1 shrink-0" size={16} />
                  <p className="text-slate-600 text-xs sm:text-sm">Annual Pinecrest Parks clean-up campaign sponsorship</p>
                </div>
                <div className="flex gap-3 items-start">
                  <LucideIcon name="Check" className="text-teal-600 mt-1 shrink-0" size={16} />
                  <p className="text-slate-600 text-xs sm:text-sm">Sponsorship programs for youth sports leagues</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="h-48 rounded-2xl bg-slate-100 overflow-hidden shadow">
                <img 
                  src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=400" 
                  alt="In Car Driving Class safety" 
                  className="w-full h-full object-cover animate-none"
                />
              </div>
              <div className="h-48 rounded-2xl bg-slate-100 overflow-hidden shadow mt-8">
                <img 
                  src="https://images.unsplash.com/photo-1510497999148-52b31603e35c?auto=format&fit=crop&q=80&w=400" 
                  alt="Subdivision park" 
                  className="w-full h-full object-cover animate-none"
                />
              </div>
            </div>

          </div>
        </Container>
      </section>

    </div>
  );
}
