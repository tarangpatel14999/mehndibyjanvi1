
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Instagram, 
  MessageCircle, 
  Menu, 
  X, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visitorCount, setVisitorCount] = useState(0);
  const [showUrgencyPopup, setShowUrgencyPopup] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Visitor count logic
    const storedCount = localStorage.getItem('janvi_visitor_count_v3');
    const currentCount = storedCount ? parseInt(storedCount, 10) : 0;
    const newCount = currentCount + 1;
    setVisitorCount(newCount);
    localStorage.setItem('janvi_visitor_count_v3', newCount.toString());

    // Urgency popup logic
    const urgencyTimer = setTimeout(() => {
      setShowUrgencyPopup(true);
    }, 4000);

    return () => clearTimeout(urgencyTimer);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Studio', path: '/studio' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#4A342E] font-sans selection:bg-[#D4A373] selection:text-white">
      {/* --- Sticky Header --- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#EEDCC6] shadow-sm">
        <div className="max-w-7xl mx-auto px-1.5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 items-center h-16 sm:h-20">
            {/* Left - Logo */}
            <Link to="/" className="flex items-center ml-4">
              <h1 className="text-[19px] xs:text-[20px] sm:text-xl lg:text-2xl font-serif font-bold tracking-tighter sm:tracking-tight text-[#5D4037] whitespace-nowrap">
                Janvi Mehndi & Nails Studio
              </h1>
            </Link>

            {/* Center - Desktop Nav (Optional, but user had a menu button) */}
            <div className="hidden lg:flex justify-center items-center space-x-8">
               {/* We can keep it empty as per original design or add links */}
            </div>

            {/* Right - Menu & Social Icons */}
            <div className="flex justify-end items-center space-x-1 sm:space-x-4">
              <button className="p-2 text-[#5D4037] hover:bg-[#FFFBF5] rounded-lg transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]" /> : <Menu className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]" />}
              </button>
              <a href="https://instagram.com/mehndibyjanvi" target="_blank" rel="noreferrer" className="text-[#E1306C] hover:scale-110 transition-transform p-1.5">
                <Instagram className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
              </a>
              <a href="https://wa.me/919327817583" target="_blank" rel="noreferrer" className="text-[#25D366] hover:scale-110 transition-transform p-1.5">
                <MessageCircle className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
              </a>
            </div>
          </div>
        </div>

        {/* Nav Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white border-b border-[#EEDCC6] overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navItems.map((item) => (
                  <Link 
                    key={item.name} 
                    to={item.path}
                    className={`block w-full text-left px-4 py-3 text-base font-medium rounded-lg transition-colors ${location.pathname === item.path ? 'bg-[#D4A373]/10 text-[#D4A373]' : 'hover:bg-[#FFFBF5]'}`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="flex items-center space-x-6 px-4 pt-4">
                  <a href="https://instagram.com/mehndibyjanvi" target="_blank" rel="noreferrer" className="flex items-center text-[#E1306C]">
                    <Instagram size={20} className="mr-2" /> Instagram
                  </a>
                  <a href="https://wa.me/919327817583" target="_blank" rel="noreferrer" className="flex items-center text-[#25D366]">
                    <MessageCircle size={20} className="mr-2" /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-16 sm:pt-20 min-h-[calc(100vh-80px)]">
        {children}
      </main>

      {/* --- Footer --- */}
      <footer className="bg-[#FFFBF5] pt-24 pb-12 border-t border-[#EEDCC6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <h2 className="text-[18px] sm:text-xl font-serif font-bold tracking-tighter sm:tracking-tight text-[#5D4037] whitespace-nowrap">Janvi Mehndi & Nails Studio</h2>
              </div>
              <p className="text-[#8D6E63] max-w-sm mb-8">
                Professional bridal mehndi and nail art services. ISO 9001 certified studio empowering artists since 2020.
              </p>
              <div className="flex space-x-4">
                <a href="https://instagram.com/mehndibyjanvi" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#E1306C] hover:bg-[#E1306C] hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
                <a href="https://wa.me/919327817583" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-[#5D4037] mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
              <ul className="space-y-4 text-sm text-[#8D6E63]">
                {navItems.map(item => (
                  <li key={item.name}><Link to={item.path} className="hover:text-[#D4A373]">{item.name}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-[#5D4037] mb-6 uppercase tracking-widest text-xs">Contact</h4>
              <ul className="space-y-4 text-sm text-[#8D6E63]">
                <li className="flex items-center">
                  <a href="tel:+919327817583" className="flex items-center hover:text-[#D4A373] transition-colors">
                    <Phone size={14} className="mr-2" /> +91 9327817583
                  </a>
                </li>
                <li className="flex items-center">
                  <a href="https://share.google/mB6UizyXQNOS964Ct" target="_blank" rel="noreferrer" className="flex items-center hover:text-[#D4A373] transition-colors">
                    <MapPin size={14} className="mr-2" /> Chauta naka, Ankleshwar
                  </a>
                </li>
                <li className="flex items-center">
                  <a href="mailto:janvipatel6965@gmail.com" className="flex items-center hover:text-[#D4A373] transition-colors">
                    <Mail size={14} className="mr-2" /> janvipatel6965@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#EEDCC6] flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-[#8D6E63] text-justify">
              © 2026 Janvi Mehndi & Nails Studio. All rights reserved.
            </p>
            
            {/* Visitor Counter Placeholder */}
            <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-[#EEDCC6] shadow-sm relative group">
              <div className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-[#5D4037]">
                {(visitorCount + 500).toLocaleString()} <span className="text-[#8D6E63] font-medium">Visitors</span>
              </span>
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#5D4037] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                Original Count: {visitorCount}
              </div>
            </div>

            <div className="flex space-x-6 text-xs font-bold text-[#8D6E63] uppercase tracking-widest">
              <a href="#" className="hover:text-[#D4A373]">Privacy Policy</a>
              <a href="#" className="hover:text-[#D4A373]">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919327817583" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 w-12 h-12 sm:w-16 sm:h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
      >
        <MessageCircle size={24} className="sm:hidden" />
        <MessageCircle size={32} className="hidden sm:block" />
        <span className="absolute right-full mr-4 bg-white text-[#5D4037] px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with Janvi
        </span>
      </a>

      {/* --- Urgency / Social Proof Popup --- */}
      <AnimatePresence>
        {showUrgencyPopup && (
          <motion.div
            initial={{ opacity: 0, x: -100, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed bottom-8 left-4 sm:left-8 z-[60] max-w-[280px] sm:max-w-xs"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-[#EEDCC6] p-4 flex items-start relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#D4A373]" />
              
              <button 
                onClick={() => setShowUrgencyPopup(false)}
                className="absolute top-2 right-2 text-[#8D6E63] hover:text-[#5D4037] p-1"
              >
                <X size={14} />
              </button>

              <div className="w-10 h-10 bg-[#D4A373]/10 rounded-full flex items-center justify-center shrink-0 mr-3">
                <Users className="text-[#D4A373]" size={20} />
              </div>

              <div>
                <p className="text-[10px] font-bold text-[#D4A373] uppercase tracking-widest mb-1">Live Activity</p>
                <p className="text-sm font-bold text-[#5D4037] leading-tight mb-2">
                  <span className="text-[#D4A373]">{visitorCount} students</span> visited recently!
                </p>
                <p className="text-sm text-[#8D6E63] mb-3 text-justify">Seats are filling fast for the 11th May batch. Don't wait!</p>
                
                <div className="flex items-center gap-3">
                  <a 
                    href={`https://wa.me/919327817583?text=${encodeURIComponent("Hello Janvi! I saw that seats are filling fast. I want to confirm my seat for the 11th May batch.")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-[#5D4037] hover:text-[#D4A373] flex items-center transition-colors"
                  >
                    Confirm My Seat <ChevronRight size={14} className="ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
