import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Wifi, Menu, X, Phone, ChevronRight, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'Plans', id: 'plans' },
  { name: 'Why Us', id: 'why-us' },

];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollY } = useScroll();

  // Optimized Scroll Handling using Framer Motion's hook
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  // Intersection Observer to highlight active section
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '-20% 0px -70% 0px', // Trigger when section is in upper-middle of viewport
      threshold: 0
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, options);

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: id === 'home' ? 0 : offsetPosition,
        behavior: 'smooth',
      });
    }
    setMobileOpen(false);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : 'unset';
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${isScrolled
          ? 'py-3 bg-white/70 backdrop-blur-md border-b border-gray-200/50 shadow-sm'
          : 'py-5 bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo Section */}
          <div
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="p-2 bg-blue-600 rounded-xl shadow-blue-200 shadow-lg group-hover:rotate-6 transition-transform duration-300">
              <Wifi className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-gray-900 leading-none">FiberNet</span>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">Ultra-Gigabit</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center bg-gray-100/50 p-1.5 rounded-2xl border border-gray-200/20">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative px-5 py-2 text-sm font-medium transition-colors duration-200 ${activeSection === link.id ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
                  }`}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white shadow-sm rounded-xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="tel:+919876543210" className="group flex items-center gap-2 text-sm font-semibold text-gray-700">
              <div className="p-1.5 bg-gray-100 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <span>Support</span>
            </a>

            {/* <button className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95">
              Check Plans
            </button> */}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-gray-900 bg-gray-100 rounded-xl"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-[70]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white z-[80] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex justify-end mb-8">
                <button onClick={() => setMobileOpen(false)} className="p-2 bg-gray-100 rounded-full">
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => scrollToSection(link.id)}
                    className={`flex items-center justify-between p-4 rounded-2xl text-left text-lg font-bold ${activeSection === link.id ? 'bg-blue-50 text-blue-600' : 'text-gray-800 hover:bg-gray-50'
                      }`}
                  >
                    {link.name}
                    <ArrowRight className={`w-5 h-5 ${activeSection === link.id ? 'opacity-100' : 'opacity-0'}`} />
                  </motion.button>
                ))}
              </div>

              <div className="mt-auto pt-10 border-t border-gray-100">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                    <Phone className="text-blue-600" />
                    <div>
                      <p className="text-xs text-gray-500 font-bold uppercase">Call for assistance</p>
                      <p className="font-bold text-gray-900">+91 98765 43210</p>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200">
                    Get Fiber Connection
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}