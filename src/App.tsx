import React, { useEffect, ReactNode, useState } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

// Common Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

// Page components
import Home from './pages/Home';
import DrivingSchool from './pages/DrivingSchool';
import RealEstate from './pages/RealEstate';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// Administrator Panel Views
import Login from './pages/admin/Login';
import AdminLayout from './pages/admin/AdminLayout';
import DashboardOverview from './pages/admin/DashboardOverview';
import HomeManager from './pages/admin/HomeManager';
import DrivingManager from './pages/admin/DrivingManager';
import RealEstateManager from './pages/admin/RealEstateManager';
import SharedContentManager from './pages/admin/SharedContentManager';
import { AuthProvider } from './context/AuthContext';

/**
 * ScrollToTop Resetter
 * Triggers smooth positioning reset to coordinates (0,0) upon NavLink transition
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * Route Transition Wrapper
 * Animates route entrance with subtle fade-up slide gestures using Motion v12
 */
function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1.0] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated route binder
 * Allows AnimatePresence to capture exiting route states relative to the location key
 */
function AnimatedRoutes() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route 
          path="/" 
          element={
            <PageTransition>
              <title>JS Business Group | Driving School & Real Estate Advisory</title>
              <meta 
                name="description" 
                content="JS Business Group combines accredited professional driving lessons and expert local real estate advisory run by John Smith in Oakridge Heights, Pinecrest, and Bayside Marina." 
              />
              <Home />
            </PageTransition>
          } 
        />
        <Route 
          path="/driving" 
          element={
            <PageTransition>
              <title>Smith Driver Academy | Professional Lessons & Defensive Drills</title>
              <meta 
                name="description" 
                content="Accredited driver safety training packages for teens and adults. Includes hazard mitigation, highway merging, and authorized certificate for auto insurance discount." 
              />
              <DrivingSchool />
            </PageTransition>
          } 
        />
        <Route 
          path="/real-estate" 
          element={
            <PageTransition>
              <title>Trusted Real Estate brokerage | Buy, Sell & Value Homes</title>
              <meta 
                name="description" 
                content="Premium real estate agent service representing buyers and listing sellers. Leverage detailed CMA valutions and explore Bayside, Pinecrest, and Oakridge Heights." 
              />
              <RealEstate />
            </PageTransition>
          } 
        />
        <Route 
          path="/about" 
          element={
            <PageTransition>
              <title>About John Smith | Timeline growth & Divisional Integrity</title>
              <meta 
                name="description" 
                content="Discover John Smith's dual history and core philosophy. Accreditations in safety control instruction and certified state broker advisory operations." 
              />
              <About />
            </PageTransition>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <PageTransition>
              <title>Contact JS Business Group | Free 1-to-1 Callback Session</title>
              <meta 
                name="description" 
                content="Schedule your free consultation call regarding real estate pricing indices or school slots. Our general suites are at Bayside Marina Yacht Club." 
              />
              <Contact />
            </PageTransition>
          } 
        />
        <Route 
          path="*" 
          element={
            <PageTransition>
              <title>Page Not Found | Lost Your Way?</title>
              <meta 
                name="description" 
                content="We couldn't locate this section. Navigate back to Home, Driving, or Listings." 
              />
              <NotFound />
            </PageTransition>
          } 
        />

        {/* Administrator Routes under Auth Context protection */}
        <Route path="/admin/login" element={<Login />} />
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<DashboardOverview />} />
          <Route path="home-manager" element={<HomeManager />} />
          <Route path="driving-manager" element={<DrivingManager />} />
          <Route path="real-estate-manager" element={<RealEstateManager />} />
          <Route path="shared-manager" element={<SharedContentManager />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = () => {
      const hash = window.location.hash || '';
      setIsAdmin(hash.startsWith('#/admin'));
    };
    checkAdmin();
    window.addEventListener('hashchange', checkAdmin);
    return () => window.removeEventListener('hashchange', checkAdmin);
  }, []);

  return (
    <HashRouter>
      <AuthProvider>
        <ScrollToTop />
        
        {/* Dynamic Layout Wrapper */}
        <div className="flex flex-col min-h-screen bg-[#f7fafc]">
          {/* Consistent Navbar */}
          {!isAdmin && <Navbar />}
          
          {/* Animated Main Content Region */}
          <main className="flex-grow">
            <AnimatedRoutes />
          </main>
          
          {/* Consistent Footer */}
          {!isAdmin && <Footer />}
          
          {/* On scroll Float Back To Top button */}
          {!isAdmin && <BackToTop />}
        </div>
      </AuthProvider>
    </HashRouter>
  );
}
