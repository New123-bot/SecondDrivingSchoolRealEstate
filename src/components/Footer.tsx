import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LucideIcon from './LucideIcon';
import Container from './Container';
import Button from './Button';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Please provide your email address.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }

    setSubscribed(true);
    setEmail('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0e1b2e] text-slate-300 border-t border-[#1a365d]/25 pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-900">
          
          {/* Logo Name & Slogan Grid Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#1a365d] to-[#ed8936] p-0.5 flex items-center justify-center">
                <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center">
                  <span className="font-display font-extrabold text-sm text-white tracking-tighter">JS</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm text-white tracking-wide leading-none">
                  JS Business Group
                </span>
                <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase mt-0.5 leading-none">
                  Driving & Real Estate
                </span>
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Delivering professional state-accredited driver instruction safety fleets and premium, client-first real estate brokerage consultation under one standard of premium integrity.
            </p>

            {/* Social Grids */}
            <div className="flex items-center gap-3">
              {['Facebook', 'Instagram', 'Linkedin', 'Youtube'].map((p) => (
                <a 
                  key={p}
                  href={`https://${p.toLowerCase()}.com`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-850 hover:border-slate-700 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-300 pointer-events-auto"
                  aria-label={`Follow JS Business Group on ${p}`}
                >
                  <LucideIcon name={p} size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigations Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-display font-bold text-xs tracking-wider text-white uppercase font-mono">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Home Landing', path: '/' },
                { name: 'Driving School', path: '/driving' },
                { name: 'Real Estate', path: '/real-estate' },
                { name: 'About John', path: '/about' },
                { name: 'Contact Group', path: '/contact' }
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="text-slate-400 hover:text-[#ed8936] transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Divisions Specific Links */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-display font-bold text-xs tracking-wider text-white uppercase font-mono">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/driving" className="hover:text-teal-400 transition-colors">
                  Teens & Adults License Starting
                </Link>
              </li>
              <li>
                <Link to="/driving" className="hover:text-teal-400 transition-colors">
                  Defensive Hazardous Controls
                </Link>
              </li>
              <li>
                <Link to="/real-estate" className="hover:text-amber-500 transition-colors">
                  Luxury Home Representation
                </Link>
              </li>
              <li>
                <Link to="/real-estate" className="hover:text-amber-500 transition-colors">
                  Investment Equity Valuations
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-slate-200 transition-colors">
                  Free 1-on-1 Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription signup form */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-display font-bold text-xs tracking-wider text-white uppercase font-mono">
              Weekly News Digest
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              Subscribe to fetch local property updates, market valuations, and defensive driving safety hacks.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..." 
                  className="bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 w-full"
                />
                <Button 
                  type="submit" 
                  color="orange" 
                  variant="primary"
                  className="py-2.5 px-4 shrink-0"
                >
                  Join
                </Button>
              </div>
              {error && <p className="text-xs text-red-400">{error}</p>}
              {subscribed && (
                <p className="text-xs text-teal-400 font-medium">
                  Success! Thank you for subscribing.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Footer Bottom Credentials and Disclaimers */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} JS Business Group. All Rights Reserved. Licensed State driving training academy & registered real estate agent group.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300">Terms of Use</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
