/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  MessageCircle, 
  Menu, 
  X, 
  CheckCircle2, 
  Users, 
  Award, 
  MapPin, 
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Star,
  Phone,
  Mail,
  ExternalLink,
  ArrowLeft,
  LayoutGrid
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Testimonial {
  id: number;
  text: string;
  author: string;
  category: string;
}

// --- Data ---
const testimonials: Testimonial[] = [
  { id: 1, text: "Best bridal mehndi artist in Ankleshwar! Very neat and clean work.", author: "Priya S.", category: "Mehndi" },
  { id: 2, text: "The mehndi stain was so dark and beautiful. Everyone was asking about the artist!", author: "Anjali R.", category: "Mehndi" },
  { id: 3, text: "Janvi is very creative. Her bridal figure designs are just perfect.", author: "Megha P.", category: "Mehndi" },
  { id: 4, text: "Super fast work but very detailed. Highly recommended for weddings.", author: "Snehal B.", category: "Mehndi" },
  { id: 5, text: "Very professional and friendly. The designs are unique and trendy.", author: "Pooja K.", category: "Mehndi" },
  { id: 6, text: "Amazing experience! The mehndi looked exactly like the photo I showed.", author: "Ritu M.", category: "Mehndi" },
  { id: 7, text: "Beautiful work and very humble person. Best mehndi service in town.", author: "Kavita D.", category: "Mehndi" },
  { id: 8, text: "The finishing of her work is outstanding. Truly a 5-star artist.", author: "Aarti J.", category: "Mehndi" },
  { id: 9, text: "My nail extensions look so natural and pretty. I love them!", author: "Nidhi V.", category: "Nails" },
  { id: 10, text: "Best place in Ankleshwar for professional nail art. Very smooth finish.", author: "Hiral G.", category: "Nails" },
  { id: 11, text: "Janvi is very patient. She did exactly the design I wanted for my nails.", author: "Mansi S.", category: "Nails" },
  { id: 12, text: "My gel polish stayed perfect for more than 3 weeks. Great quality!", author: "Divya K.", category: "Nails" },
  { id: 13, text: "Very hygienic and comfortable studio. My favorite place for nails.", author: "Kajal P.", category: "Nails" },
  { id: 14, text: "The trending nail art designs here are just amazing. Highly recommend!", author: "Nikita R.", category: "Nails" },
  { id: 15, text: "Beautiful colors and perfect shaping. My hands look so elegant now.", author: "Shreya M.", category: "Nails" },
  { id: 16, text: "Professional nail service at very reasonable prices. Must visit!", author: "Tanvi B.", category: "Nails" },
  { id: 17, text: "Best studio to learn mehndi and nails. Janvi Mam is a great teacher.", author: "Riya C.", category: "Studio" },
  { id: 18, text: "I learned the basic to bridal journey so easily. Very helpful classes.", author: "Sneha G.", category: "Studio" },
  { id: 19, text: "The 2-day cone making workshop was excellent! I can now start my own business.", author: "Pooja T.", category: "Studio" },
  { id: 20, text: "Janvi Mam explains every small detail very clearly. Very easy to learn.", author: "Aarti N.", category: "Studio" },
  { id: 21, text: "Highly professional teaching style. I am now a certified artist because of her!", author: "Divya S.", category: "Studio" },
  { id: 22, text: "Best classes for beginners. She shares all her secret tips and tricks.", author: "Mansi J.", category: "Studio" },
  { id: 23, text: "Very friendly environment to learn. Worth every rupee of the fees.", author: "Kajal L.", category: "Studio" },
  { id: 24, text: "I completed my mehndi batch and I am so confident in my work now. Thank you!", author: "Nikita H.", category: "Studio" },
  { id: 25, text: "If you want to earn and learn, this is the best studio in Ankleshwar.", author: "Shreya P.", category: "Studio" },
];

const portfolioItems = [
  { id: 1, type: 'Mehndi', label: 'Bridal Mehndi', src: '/1.webp' },
  { id: 2, type: 'Mehndi', label: 'Traditional Patterns', src: '/10.webp' },
  { id: 3, type: 'Mehndi', label: 'Intricate Design', src: '/3.webp' },
  { id: 4, type: 'Nails', label: 'Acrylic Extensions', src: '/nails.jpeg' },
  { id: 5, type: 'Nails', label: 'Custom Nail Art', src: '/nails3.jpeg' },
  { id: 6, type: 'Nails', label: 'Elegant Finish', src: '/nail1.jpeg' },
  { id: 7, type: 'Studio', label: 'Studio Session', src: '/6.webp' },
  { id: 8, type: 'Studio', label: 'Mehndi Classes', src: '/7.webp' },
  { id: 9, type: 'Nails', label: 'Nail Artistry', src: '/10.webp' },
];

const ads = [
  {
    id: 'mehndi',
    title: 'Professional Mehndi Class',
    subtitle: 'Transform Passion into Profession',
    image: '/class.jpg',
    date: '11th May',
    details: [
      "30 Days Professional Training",
      "Daily 4 Hours Practice",
      "Henna Kit Included 🎁",
      "Certificate Provided 📜"
    ],
    location: 'Chauta Naka, Opp. SBI bank, Ankleshwar',
    mapsLink: 'https://share.google/mB6UizyXQNOS964Ct'
  },
  {
    id: 'nails',
    title: 'Nail Art Masterclass',
    subtitle: 'Master the Art of Extensions',
    image: '/nails_class.jpg',
    date: '11th May',
    details: [
      "Acrylic & Gel Extensions",
      "3D Nail Art Mastery",
      "Professional Kit Provided",
      "Certificate Provided 📜"
    ],
    location: 'Chauta Naka, Opp. SBI bank, Ankleshwar',
    mapsLink: 'https://share.google/mB6UizyXQNOS964Ct'
  },
  {
    id: 'workshop',
    title: 'Specialized Workshops',
    subtitle: 'Short Term Masterclasses',
    image: '/cone_class.jpg',
    date: 'Ongoing',
    details: [
      "Henna Mixology",
      "Cone Making Secrets",
      "Advanced Shading",
      "Fees: ₹299 onwards"
    ],
    location: 'Chauta Naka, Opp. SBI bank, Ankleshwar',
    mapsLink: 'https://share.google/mB6UizyXQNOS964Ct'
  }
];

const servicesData = [
  {
    id: 1,
    title: "Bridal & Marriage Mehndi",
    desc: "Specializing in intricate Dulha-Dulhan figures and traditional patterns.",
    image: "/10.webp",
    features: ['Full Bridal Packages', 'Custom Figure Work']
  },
  {
    id: 2,
    title: "Custom Nail Art",
    desc: "Professional extensions and artistic designs for every occasion.",
    image: "/nail1.jpeg",
    features: ['Acrylic & Gel Extensions', '3D Nail Art Designs']
  },
  {
    id: 3,
    title: "Mehndi Classes",
    desc: "Learn the art of henna from basic to professional bridal level.",
    image: "/5.webp",
    features: ['Basic to Advanced', 'Bridal Figure Mastery']
  },
  {
    id: 4,
    title: "Nail Art Classes",
    desc: "Professional training in nail extensions and creative nail artistry.",
    image: "/nails.jpeg",
    features: ['Extension Techniques', 'Creative Art Designs']
  }
];

const trainingCoursesData = [
  {
    id: 1,
    title: "Professional Mehndi Course",
    desc: "Comprehensive training from basic lines to advanced bridal figures and cone making.",
    image: "/3.webp",
    badge: "New Batch: 11th May",
    feature: "Affordable Pricing"
  },
  {
    id: 2,
    title: "Nail Art Masterclass",
    desc: "Master acrylic extensions, gel polish, and 3D nail art techniques with professional tools.",
    image: "/nails.jpeg",
    badge: "New Batch: 11th May",
    feature: "Certificate Provided"
  },
  {
    id: 3,
    title: "Specialized Workshops",
    desc: "Henna Mixology, Cone Making, and Advanced Shading techniques. 2-day masterclasses available.",
    image: "/5.webp",
    badge: "New Batch: 11th May",
    feature: "Fees: ₹299 onwards"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visitorCount, setVisitorCount] = useState(0);
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  const [showAd, setShowAd] = useState(false);
  const [adView, setAdView] = useState<'main' | 'details'>('main');
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [currentPortfolioIndex, setCurrentPortfolioIndex] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [currentWhyChooseIndex, setCurrentWhyChooseIndex] = useState(0);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [currentTrainingIndex, setCurrentTrainingIndex] = useState(0);
  const [showUrgencyPopup, setShowUrgencyPopup] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    services: [] as string[],
    date: '',
    city: '',
    message: ''
  });
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);
  const [isGoToMenuOpen, setIsGoToMenuOpen] = useState(false);

  // Close Go To menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.goto-menu-container')) {
        setIsGoToMenuOpen(false);
      }
    };

    if (isGoToMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isGoToMenuOpen]);

  const [currentBonusIndex, setCurrentBonusIndex] = useState(0);

  const bonusClasses = [
    { title: "Instagram Growth", desc: "How to post, market your work, and get daily clients online." },
    { title: "Client Handling", desc: "How to talk to brides, set your pricing, and book big orders." },
    { title: "Cone Making", desc: "Master our secret 100% organic, dark-staining paste and cone rolling." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentWhyChooseIndex((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentServiceIndex((prev) => (prev + 1) % servicesData.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTrainingIndex((prev) => (prev + 1) % trainingCoursesData.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBonusIndex((prev) => (prev + 1) % bonusClasses.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const filteredLen = portfolioItems.filter(item => portfolioFilter === 'All' || item.type === portfolioFilter).length;
      if (filteredLen > 0) {
        setCurrentPortfolioIndex((prev) => (prev + 1) % filteredLen);
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [portfolioFilter]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.service-dropdown-container')) {
        setIsServiceDropdownOpen(false);
      }
      if (!target.closest('.goto-menu-container')) {
        setIsGoToMenuOpen(false);
      }
    };

    if (isServiceDropdownOpen || isGoToMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isServiceDropdownOpen, isGoToMenuOpen]);

  useEffect(() => {
    // Get current count from localStorage or start at 0
    // Resetting to v3 to start fresh as requested
    const storedCount = localStorage.getItem('janvi_visitor_count_v3');
    const currentCount = storedCount ? parseInt(storedCount, 10) : 0;
    
    // Increment for this visit
    const newCount = currentCount + 1;
    setVisitorCount(newCount);
    
    // Save back to localStorage
    localStorage.setItem('janvi_visitor_count_v3', newCount.toString());

    // Show advertisement modal after a short delay
    const timer = setTimeout(() => {
      setShowAd(true);
    }, 1500);

    // Show urgency popup after a bit more delay
    const urgencyTimer = setTimeout(() => {
      setShowUrgencyPopup(true);
    }, 4000);

    return () => {
      clearTimeout(timer);
      clearTimeout(urgencyTimer);
    };
  }, []);

  // Lock body scroll when menu or modals are open
  useEffect(() => {
    if (isMenuOpen || showAd || selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen, showAd, selectedImage]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, services, date, city, message } = formData;
    
    if (services.length === 0) {
      alert("Please select at least one service.");
      return;
    }

    const serviceList = services.join(', ');
    const whatsappMessage = `Hello Janvi! I'd like to book/join a service.\n\n*Name:* ${name}\n*Services:* ${serviceList}\n*Date:* ${date}\n*City:* ${city}\n*Message:* ${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/919327817583?text=${encodedMessage}`, '_blank');
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    // Small delay to allow menu to close and layout to stabilize
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = window.innerWidth < 640 ? 64 : 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#4A342E] font-sans selection:bg-[#D4A373] selection:text-white">
      
      {/* --- Lightbox / Full Photo View --- */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-md cursor-zoom-out"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl max-h-full overflow-hidden rounded-2xl shadow-2xl"
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all border border-white/20"
              >
                <X size={24} />
              </button>
              <img 
                src={selectedImage} 
                alt="Full View" 
                className="max-w-full max-h-[85vh] object-contain"
                referrerPolicy="no-referrer"
              />

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- Sticky Header --- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#EEDCC6] shadow-sm">
        <div className="max-w-7xl mx-auto px-1.5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 items-center h-16 sm:h-20">
            {/* Left - Logo */}
            <div className="flex items-center cursor-pointer ml-4" onClick={() => scrollToSection('hero')}>
              <h1 className="text-[19px] xs:text-[20px] sm:text-xl lg:text-2xl font-serif font-bold tracking-tighter sm:tracking-tight text-[#5D4037] whitespace-nowrap">
                Janvi Mehndi & Nails Studio
              </h1>
            </div>

            {/* Center - Empty */}
            <div className="flex justify-center items-center">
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
                {['Home', 'About Me', 'Services', 'Studio', 'Our Mehndi Design', 'Testimonials', 'Contact'].map((item) => (
                  <button 
                    key={item} 
                    onClick={() => {
                      scrollToSection(item === 'Home' ? 'hero' : item === 'About Me' ? 'about' : item === 'Our Mehndi Design' ? 'portfolio' : item.toLowerCase());
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-base font-medium hover:bg-[#FFFBF5] rounded-lg"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-20">
        
        {/* --- Advertisement Modal (Notice Board Carousel) --- */}
        <AnimatePresence>
          {showAd && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setShowAd(false);
                  setAdView('main');
                }}
                className="absolute inset-0 bg-[#5D4037]/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-lg bg-white rounded-[40px] overflow-hidden shadow-2xl border border-[#EEDCC6]"
              >
                {/* Navigation/Close Buttons */}
                {adView === 'main' ? (
                  <button 
                    onClick={() => {
                      setShowAd(false);
                      setAdView('main');
                    }}
                    className="absolute top-4 right-4 z-50 w-10 h-10 bg-[#5D4037] text-white rounded-full flex items-center justify-center hover:bg-[#4E342E] transition-colors shadow-lg"
                  >
                    <X size={20} />
                  </button>
                ) : (
                  <button 
                    onClick={() => setAdView('main')}
                    className="absolute top-1/2 right-4 -translate-y-1/2 z-50 w-12 h-12 bg-[#D4A373] text-white rounded-full flex items-center justify-center hover:bg-[#C39262] transition-colors shadow-xl border-2 border-white"
                    title="Back"
                  >
                    <ArrowLeft size={24} />
                  </button>
                )}

                {adView === 'main' ? (
                  <div className="relative h-[400px] sm:h-[500px] bg-[#FFFBF5] overflow-hidden cursor-zoom-in" onClick={() => setSelectedImage(ads[currentAdIndex].image)}>
                    <AnimatePresence mode="wait">
                      <motion.img 
                        key={ads[currentAdIndex].id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        src={ads[currentAdIndex].image} 
                        alt={ads[currentAdIndex].title} 
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                    </AnimatePresence>
                    
                    {/* Title Overlay - Only Title */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#5D4037] via-[#5D4037]/40 to-transparent p-8 pt-20">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="inline-block px-3 py-1 bg-[#D4A373] text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                          {ads[currentAdIndex].date === 'Ongoing' ? 'Notice' : 'Limited Seats'}
                        </span>
                        <div className="flex space-x-1">
                          {ads.map((_, i) => (
                            <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === currentAdIndex ? 'bg-white' : 'bg-white/40'}`} />
                          ))}
                        </div>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight drop-shadow-lg">
                        {ads[currentAdIndex].title}
                      </h3>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#5D4037] p-12 pt-20 text-center">
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                      {ads[currentAdIndex].title}
                    </h3>
                    <p className="text-[#FFE0B2] mt-2 italic">{ads[currentAdIndex].subtitle}</p>
                  </div>
                )}
                
                <div className="p-8 sm:p-10">
                  <AnimatePresence mode="wait">
                    {adView === 'main' ? (
                      <motion.div
                        key={`main-${currentAdIndex}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="flex flex-col sm:flex-row gap-4">
                          <button 
                            onClick={() => setAdView('details')}
                            className="flex-1 py-4 bg-[#5D4037] text-white rounded-2xl font-bold hover:bg-[#4E342E] transition-all shadow-lg shadow-[#5D4037]/20"
                          >
                            View Details
                          </button>
                        </div>

                        {/* Navigation Arrows */}
                        <div className="flex justify-center items-center space-x-6 pt-2">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentAdIndex((prev) => (prev === 0 ? ads.length - 1 : prev - 1));
                              }}
                              className="w-12 h-12 bg-[#FFFBF5] border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-all shadow-sm"
                            >
                              <ChevronLeft size={24} />
                            </button>
                            <span className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest">
                              {currentAdIndex + 1} / {ads.length}
                            </span>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentAdIndex((prev) => (prev === ads.length - 1 ? 0 : prev + 1));
                              }}
                              className="w-12 h-12 bg-[#FFFBF5] border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-all shadow-sm"
                            >
                              <ChevronRight size={24} />
                            </button>
                          </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`details-${currentAdIndex}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ul className="space-y-3 mb-8">
                          {ads[currentAdIndex].details.map((detail, idx) => (
                            <li key={idx} className="flex items-center text-[#8D6E63] text-sm">
                              <span className="mr-3 text-lg text-[#D4A373]">•</span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                        
                        <a 
                          href={ads[currentAdIndex].mapsLink}
                          target="_blank"
                          rel="noreferrer"
                          className="block bg-[#FFFBF5] p-4 rounded-2xl border border-[#EEDCC6] mb-8 hover:border-[#D4A373] transition-colors group"
                        >
                          <div className="flex items-start">
                            <MapPin className="text-[#D4A373] mt-1 mr-3 shrink-0 group-hover:scale-110 transition-transform" size={18} />
                            <div>
                              <p className="text-xs font-bold text-[#5D4037] uppercase tracking-wider mb-1">Location</p>
                              <p className="text-sm text-[#8D6E63] group-hover:text-[#D4A373] transition-colors">{ads[currentAdIndex].location}</p>
                            </div>
                          </div>
                        </a>

                        <div className="flex flex-col sm:flex-row gap-4">
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* --- Hero Section --- */}
        <section id="hero" className="relative min-h-[80vh] flex items-center overflow-hidden bg-[#FFFBF5] py-8 lg:py-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center mb-6 lg:mb-8 -mt-8 sm:-mt-12 w-full"
            >
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif italic tracking-[0.2em] lg:tracking-[0.3em] text-[#D4A373] whitespace-normal text-center px-4 mb-2">
                JANVI PATEL
              </h2>
              <h3 className="text-[16px] xs:text-lg sm:text-2xl lg:text-3xl font-serif font-bold tracking-[0.05em] lg:tracking-[0.1em] text-[#5D4037] whitespace-normal text-center px-4 leading-tight opacity-80 uppercase">
                MEHNDI & NAIL ARTIST
              </h3>
            </motion.div>
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center">
              {/* Right Side Image Collage - Moved up for mobile */}
              <div className="order-1 lg:order-2 relative h-[350px] sm:h-[450px] lg:h-[600px] w-full max-w-[500px] lg:max-w-none mx-auto">
                {/* Nail Art Image */}
                <motion.div 
                  initial={{ opacity: 0, x: 50, rotate: 5 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="absolute top-0 right-0 w-[160px] sm:w-[280px] h-[200px] sm:h-[350px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-20 group cursor-pointer"
                  onClick={() => setSelectedImage('/nails.jpeg')}
                >
                  <img src="/nails.jpeg" alt="Nail Art" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold text-[#5D4037] group-hover:bg-[#5D4037] group-hover:text-white transition-colors">Nail Artistry</div>
                </motion.div>

                {/* Mehndi Image */}
                <motion.div 
                  initial={{ opacity: 0, x: -50, rotate: -5 }}
                  animate={{ opacity: 1, x: 0, rotate: -3 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute top-10 sm:top-20 left-0 w-[140px] sm:w-[260px] h-[180px] sm:h-[320px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10 group cursor-pointer"
                  onClick={() => setSelectedImage('/3.webp')}
                >
                  <img src="/3.webp" alt="Mehndi Art" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold text-[#5D4037] group-hover:bg-[#5D4037] group-hover:text-white transition-colors">Mehndi Art</div>
                </motion.div>

                {/* Studio Image */}
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0, rotate: 2 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="absolute bottom-0 right-10 sm:right-20 w-[180px] sm:w-[300px] h-[140px] sm:h-[220px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-30 group cursor-pointer"
                  onClick={() => setSelectedImage('/5.webp')}
                >
                  <img src="/5.webp" alt="Studio" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute bottom-4 sm:top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[12px] sm:text-sm font-bold text-[#5D4037] group-hover:bg-[#5D4037] group-hover:text-white transition-colors shadow-md">Studio Training</div>
                </motion.div>
              </div>

              <div className="order-2 lg:order-1 max-w-2xl text-center lg:text-left">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-block px-4 py-1.5 bg-[#D4A373]/10 text-[#D4A373] rounded-full text-sm font-semibold mb-6 border border-[#D4A373]/20"
                >
                  Premium Mehndi & Nail Artistry
                </motion.span>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl sm:text-7xl font-serif font-bold text-[#5D4037] leading-[1.1] mb-6 relative"
                >
                  <span className="relative z-10">Your Destination for <span className="text-[#D4A373] italic">Perfect</span> Mehndi & Nails!</span>
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg sm:text-xl text-[#5D4037] font-bold mb-4 leading-relaxed text-justify"
                >
                  Making you look beautiful, every single time.
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="text-lg sm:text-xl text-[#8D6E63] mb-6 leading-relaxed text-justify"
                >
                  Whether you want flawless Bridal Mehndi, stylish Nail Extensions, or want to learn the art yourself at our Studio, we are Ankleshwar's top choice.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start mb-6"
                >
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-[#5D4037] text-sm sm:text-base font-bold italic mt-4"
                >
                  Beautiful Art for our clients. Successful Artists for our students.
                </motion.p>
              </div>
            </div>
          </div>
        </section>

        {/* --- About & Success Metrics --- */}
        <section className="pt-20 pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-4xl sm:text-6xl font-serif font-bold text-[#5D4037] mb-6">
                  Beautiful Art. <span className="text-[#D4A373]">Successful Artists.</span>
                </h3>
                <p className="text-[#8D6E63] text-lg mb-8 leading-relaxed text-justify">
                  At Janvi Mehndi & Nails Studio, we do more than just make you look good—we teach you how to succeed!<br /><br />
                  ✨ <span className="font-bold text-[#5D4037]">For Our Clients:</span> Get flawless Bridal Mehndi and trending Nail Extensions from experienced artists.<br /><br />
                  ✨ <span className="font-bold text-[#5D4037]">For Our Students:</span> Join our certified studio, learn our professional techniques, and become a highly-paid artist yourself!
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-[#D4A373]/10 rounded-lg text-[#D4A373]">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#5D4037]">Certified Excellence</h4>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-[#D4A373]/10 rounded-lg text-[#D4A373]">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#5D4037]">Wide Service Area</h4>
                      <p className="text-sm text-[#8D6E63]">Serving Ankleshwar, Bharuch, Vadodara, Surat & beyond.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-8">
                <div className="bg-[#FFFBF5] p-8 rounded-3xl border border-[#EEDCC6] text-center transform hover:-translate-y-2 transition-transform">
                  <div className="w-12 h-12 bg-[#D4A373] rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg">
                    <Users size={24} />
                  </div>
                  <div className="text-3xl font-bold text-[#5D4037] mb-1">50+</div>
                  <div className="text-sm font-medium text-[#8D6E63] uppercase tracking-wider">Student Success Stories</div>
                </div>
                <div className="bg-[#FFFBF5] p-8 rounded-3xl border border-[#EEDCC6] text-center transform hover:-translate-y-2 transition-transform">
                  <div className="w-12 h-12 bg-[#8B4513] rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg">
                    <Award size={24} />
                  </div>
                  <div className="text-3xl font-bold text-[#5D4037] mb-1">100+</div>
                  <div className="text-sm font-medium text-[#8D6E63] uppercase tracking-wider">Mehndi Orders Completed</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Why Choose Us Section --- */}
        <section id="about" className="relative py-16 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="/3.webp" 
              alt="Janvi Patel" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#5D4037]/85 backdrop-blur-[2px]" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl sm:text-5xl font-serif font-bold mb-6"
              >
                Why Choose Janvi Mehndi & Nails Studio?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-white/80 text-lg leading-relaxed text-justify"
              >
                Welcome to your one-stop destination for flawless beauty and professional training! Whether you are a bride looking for perfect designs or a beginner wanting to start a highly profitable career, we have everything you need.
              </motion.p>
            </div>

            <div className="mb-16">
              <div className="relative h-[240px] sm:h-[200px] mb-8">
                <AnimatePresence mode="wait">
                  {[
                    {
                      icon: <Star size={20} className="sm:w-6 sm:h-6" />,
                      title: "✨ Premium Services",
                      desc: "We don't just teach the art; we practice it daily! Book us for stunning Bridal Mehndi and Nail Art."
                    },
                    {
                      icon: <Award size={20} className="sm:w-6 sm:h-6" />,
                      title: "👩🎨 Certified Expert",
                      desc: "Get trained directly by a certified professional. We focus on high-quality, neat, and detailed work."
                    },
                    {
                      icon: <CheckCircle2 size={20} className="sm:w-6 sm:h-6" />,
                      title: "💰 Affordable Fees",
                      desc: "Learn premium skills without breaking your budget. Plus, all our students get a free practice kit."
                    },
                    {
                      icon: <Users size={20} className="sm:w-6 sm:h-6" />,
                      title: "⏳ Fast-Track Learning",
                      desc: "Short on time? Our courses are designed to teach you maximum skills in minimum days."
                    }
                  ].map((item, idx) => idx === currentWhyChooseIndex && (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-[30px] sm:rounded-[40px] border border-white/20 shadow-xl"
                    >
                      <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center text-center sm:text-left gap-4 sm:gap-6 h-full">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#D4A373] rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                          {item.icon}
                        </div>
                        <div className="flex-grow">
                          <h3 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-3">{item.title}</h3>
                          <p className="text-white/70 text-sm sm:text-base leading-relaxed text-justify">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Progress Indicators */}
              <div className="flex justify-center gap-2 mb-12">
                {[0, 1, 2, 3].map((i) => (
                  <div 
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === currentWhyChooseIndex ? 'w-8 bg-[#D4A373]' : 'w-2 bg-white/20'}`}
                  />
                ))}
              </div>

              {/* Free Bonus Business Class - Full Width Grid Item */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-md p-6 sm:p-12 rounded-[40px] sm:rounded-[60px] border border-white/20"
              >
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                  <div className="lg:w-1/2">
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-6 flex items-center justify-center lg:justify-start">
                      <span className="mr-4">🎁</span> Free Bonus Business Classes
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base mb-8 leading-relaxed text-justify">
                      We don't just teach you how to be an artist; we teach you how to be a successful business owner! Our studio includes extra bonus classes on:
                    </p>
                    <div className="relative h-32 sm:h-28 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div 
                          key={currentBonusIndex}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.5 }}
                          className="flex items-start absolute inset-0"
                        >
                          <div className="w-2 h-2 bg-[#D4A373] rounded-full mt-2.5 mr-4 shrink-0" />
                          <div>
                            <h4 className="font-bold text-[#D4A373] text-lg sm:text-xl mb-1">{bonusClasses[currentBonusIndex].title}</h4>
                            <p className="text-white/70 text-sm sm:text-base leading-relaxed">{bonusClasses[currentBonusIndex].desc}</p>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    {/* Bonus Indicators */}
                    <div className="flex space-x-2 mt-4">
                      {bonusClasses.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentBonusIndex(idx)}
                          className={`h-1 rounded-full transition-all duration-300 ${currentBonusIndex === idx ? 'w-6 bg-[#D4A373]' : 'w-2 bg-white/20'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="lg:w-1/2 text-center w-full">
                    <div className="p-6 sm:p-12 bg-white/5 rounded-[30px] sm:rounded-[40px] border border-white/10">
                      <h4 className="text-4xl sm:text-6xl font-serif font-bold">Start Your Journey Today!</h4>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- Services & Orders --- */}
        <section id="services" className="pt-16 pb-12 bg-[#FFFBF5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-3xl font-serif font-bold text-[#5D4037] mb-4">Our Premium Services</h2>
              <p className="text-[#8D6E63] text-lg">Exquisite artistry tailored for your special moments.</p>
            </div>

            <div className="max-w-3xl mx-auto relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentServiceIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-[40px] overflow-hidden shadow-2xl border border-[#EEDCC6] flex flex-col md:flex-row"
                >
                  <div className="md:w-1/2 h-56 md:h-auto relative group">
                    <img 
                      src={servicesData[currentServiceIndex].image} 
                      alt={servicesData[currentServiceIndex].title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    {/* Navigation Arrows on Image */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentServiceIndex((prev) => (prev - 1 + servicesData.length) % servicesData.length);
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-all shadow-lg z-10"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentServiceIndex((prev) => (prev + 1) % servicesData.length);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-all shadow-lg z-10"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                  <div className="md:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#5D4037] mb-4">{servicesData[currentServiceIndex].title}</h3>
                    <p className="text-[#8D6E63] text-base sm:text-lg mb-6 leading-relaxed text-justify">
                      {servicesData[currentServiceIndex].desc}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {servicesData[currentServiceIndex].features.map((item) => (
                        <li key={item} className="flex items-center text-sm sm:text-base text-[#5D4037] font-medium">
                          <CheckCircle2 size={18} className="text-[#D4A373] mr-3" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress Indicators */}
              <div className="flex justify-center mt-8 space-x-2">
                {servicesData.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentServiceIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${currentServiceIndex === idx ? 'w-8 bg-[#D4A373]' : 'w-2 bg-[#EEDCC6]'}`}
                  />
                ))}
              </div>
            </div>

            {/* Common Button Below */}
            <div className="mt-8 text-center">
            </div>
          </div>
        </section>

        {/* --- Studio & Workshops --- */}
        <section id="studio" className="py-24 bg-[#5D4037] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#D4A373] font-bold tracking-widest uppercase text-sm mb-4 block">Professional Training</span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6 leading-tight">Join Our Studio & Master the Art.</h2>
              <p className="text-white/70 text-lg">Start your journey from a beginner to a professional artist. Our ISO-certified courses provide hands-on training and business guidance.</p>
            </div>

            <div className="max-w-4xl mx-auto relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTrainingIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white/5 rounded-[40px] overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row items-stretch"
                >
                  <div className="md:w-1/2 h-64 md:h-auto relative group">
                    <img 
                      src={trainingCoursesData[currentTrainingIndex].image} 
                      alt={trainingCoursesData[currentTrainingIndex].title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    {/* Navigation Arrows on Image */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentTrainingIndex((prev) => (prev - 1 + trainingCoursesData.length) % trainingCoursesData.length);
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-[#D4A373] transition-all border border-white/20 z-10"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentTrainingIndex((prev) => (prev + 1) % trainingCoursesData.length);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-[#D4A373] transition-all border border-white/20 z-10"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                  <div className="md:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-4 gap-4">
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#D4A373]">{trainingCoursesData[currentTrainingIndex].title}</h3>
                      <span className="bg-[#D4A373] text-white px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap">{trainingCoursesData[currentTrainingIndex].badge}</span>
                    </div>
                    <p className="text-white/70 text-base sm:text-lg mb-8 leading-relaxed text-justify">
                      {trainingCoursesData[currentTrainingIndex].desc}
                    </p>
                    <div className="flex items-center text-sm font-bold text-[#D4A373]">
                      <Star size={18} className="mr-2" /> {trainingCoursesData[currentTrainingIndex].feature}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress Indicators */}
              <div className="flex justify-center mt-8 space-x-2">
                {trainingCoursesData.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTrainingIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${currentTrainingIndex === idx ? 'w-8 bg-[#D4A373]' : 'w-2 bg-white/20'}`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-12 text-center">
            </div>
          </div>
        </section>

        {/* --- Portfolio Gallery --- */}
        <section id="portfolio" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
              <div className="max-w-xl">
                <h2 className="text-4xl font-serif font-bold text-[#5D4037] mb-4">Our Mehndi Design</h2>
                <p className="text-[#8D6E63] text-lg text-justify">A glimpse into our world of intricate designs and student achievements.</p>
              </div>
              <div className="flex overflow-x-auto w-full lg:w-auto pb-4 lg:pb-0 no-scrollbar scroll-smooth">
                <div className="flex space-x-1 sm:space-x-4 px-2 lg:px-0 mx-auto justify-center">
                  {['All', 'Mehndi', 'Nails', 'Studio'].map((filter) => (
                    <button 
                      key={filter} 
                      onClick={() => {
                        setPortfolioFilter(filter);
                        setCurrentPortfolioIndex(0);
                      }}
                      className={`px-3 sm:px-8 py-2 sm:py-3 rounded-full border-2 border-[#EEDCC6] text-xs sm:text-base font-bold transition-all whitespace-nowrap ${
                        portfolioFilter === filter 
                          ? 'bg-[#5D4037] text-white border-[#5D4037] shadow-lg shadow-[#5D4037]/20' 
                          : 'bg-white text-[#5D4037] hover:bg-[#5D4037] hover:text-white'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative max-w-4xl mx-auto">
              <div className="relative flex items-center justify-center group/portfolio">
                <AnimatePresence mode="wait">
                  {portfolioItems
                    .filter(item => portfolioFilter === 'All' || item.type === portfolioFilter)
                    .map((item, index, filteredArr) => (
                      index === currentPortfolioIndex % filteredArr.length && (
                        <motion.div 
                          key={item.id}
                          initial={{ opacity: 0, x: 100 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          transition={{ duration: 0.5 }}
                          onClick={() => setSelectedImage(item.src)}
                          className="group relative w-full max-w-xl h-[400px] sm:h-[550px] rounded-[40px] overflow-hidden shadow-2xl border-4 sm:border-8 border-white cursor-zoom-in"
                        >
                          <img 
                            src={item.src} 
                            alt={item.label} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#5D4037]/90 via-transparent to-transparent flex flex-col justify-end p-6 sm:p-10">
                            <span className="text-[#D4A373] text-xs sm:text-sm font-bold uppercase tracking-widest mb-2">{item.type}</span>
                            <h4 className="text-white text-xl sm:text-3xl font-serif font-bold">{item.label}</h4>
                          </div>
                        </motion.div>
                      )
                    ))}
                </AnimatePresence>

                {/* Carousel Controls - On Image */}
                {portfolioItems.filter(item => portfolioFilter === 'All' || item.type === portfolioFilter).length > 1 && (
                  <>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const filteredLen = portfolioItems.filter(item => portfolioFilter === 'All' || item.type === portfolioFilter).length;
                        setCurrentPortfolioIndex((prev) => (prev === 0 ? filteredLen - 1 : prev - 1));
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-all shadow-lg"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const filteredLen = portfolioItems.filter(item => portfolioFilter === 'All' || item.type === portfolioFilter).length;
                        setCurrentPortfolioIndex((prev) => (prev + 1) % filteredLen);
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-all shadow-lg"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Dots - Below Image */}
              {portfolioItems.filter(item => portfolioFilter === 'All' || item.type === portfolioFilter).length > 1 && (
                <div className="flex justify-center items-center space-x-1.5 sm:space-x-2 mt-8">
                  {portfolioItems
                    .filter(item => portfolioFilter === 'All' || item.type === portfolioFilter)
                    .map((_, i, arr) => (
                      <button 
                        key={i}
                        onClick={() => setCurrentPortfolioIndex(i)}
                        className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${i === currentPortfolioIndex % arr.length ? 'bg-[#5D4037] w-6 sm:w-8' : 'bg-[#EEDCC6]'}`}
                      />
                    ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* --- Testimonials --- */}
        <section id="testimonials" className="py-24 bg-[#FFFBF5] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-[#5D4037] mb-4">What Our Clients Say</h2>
              <div className="flex justify-center space-x-1 text-[#D4A373]">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
            </div>

            <div className="relative max-w-4xl mx-auto group/testimonials">
              <div className="flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {testimonials.map((t, index) => (
                    index === currentTestimonialIndex && (
                      <motion.div 
                        key={t.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white p-10 sm:p-16 rounded-[60px] shadow-2xl border border-[#EEDCC6] text-center relative w-full"
                      >
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                          <div className="w-12 h-12 bg-[#D4A373] rounded-2xl flex items-center justify-center text-white shadow-lg">
                            <Star fill="currentColor" size={24} />
                          </div>
                        </div>
                        <div className="mb-8">
                          <span className="text-xs font-bold uppercase tracking-widest px-4 py-1.5 bg-[#D4A373]/10 text-[#D4A373] rounded-full">{t.category}</span>
                        </div>
                        <p className="text-xl sm:text-2xl text-[#5D4037] font-serif italic mb-10 leading-relaxed text-justify">"{t.text}"</p>
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-[#EEDCC6] rounded-full flex items-center justify-center text-[#5D4037] text-2xl font-bold mb-4">
                            {t.author[0]}
                          </div>
                          <span className="text-lg font-bold text-[#5D4037]">{t.author}</span>
                          <span className="text-sm text-[#8D6E63]">Happy Client</span>
                        </div>
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>
              </div>

              {/* Testimonial Controls - On Card */}
              <button 
                onClick={() => setCurrentTestimonialIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-all shadow-md"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#5D4037] hover:bg-[#5D4037] hover:text-white transition-all shadow-md"
              >
                <ChevronRight size={20} />
              </button>

              {/* Dots - Below Card */}
              <div className="flex justify-center items-center space-x-1.5 mt-12">
                {testimonials.slice(0, 8).map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => setCurrentTestimonialIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === currentTestimonialIndex ? 'bg-[#5D4037] w-6' : 'bg-[#EEDCC6]'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- Booking Form & Contact --- */}
        <section id="contact" className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#5D4037] rounded-[40px] sm:rounded-[60px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
              {/* Form Side */}
              <div className="lg:w-2/3 p-6 sm:p-12 lg:p-16 bg-white">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#5D4037] mb-6">Get In Touch</h3>
                <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] sm:text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Your Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all text-sm sm:text-base"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1.5 relative service-dropdown-container">
                      <label className="text-[10px] sm:text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Service Type (Multiple)</label>
                      <div 
                        className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all cursor-pointer flex justify-between items-center text-sm sm:text-base"
                        onClick={() => setIsServiceDropdownOpen(!isServiceDropdownOpen)}
                      >
                        <span className={`truncate ${formData.services.length === 0 ? 'text-gray-400' : 'text-[#5D4037]'}`}>
                          {formData.services.length === 0 ? 'Select services...' : formData.services.join(', ')}
                        </span>
                        <ChevronDown size={18} className={`text-[#8D6E63] transition-transform ${isServiceDropdownOpen ? 'rotate-180' : ''}`} />
                      </div>
                      
                      {isServiceDropdownOpen && (
                        <div className="absolute z-30 top-full left-0 right-0 mt-2 bg-white border border-[#EEDCC6] rounded-xl shadow-xl max-h-60 overflow-y-auto p-2">
                          {[
                            'Bridal Mehndi', 
                            'Sangeet/Party Mehndi', 
                            'Nail Extensions', 
                            'Mehndi Classes', 
                            'Nail Art Classes', 
                            'Workshops'
                          ].map((service) => (
                            <label 
                              key={service} 
                              className="flex items-center p-3 hover:bg-[#FFFBF5] rounded-lg cursor-pointer transition-colors"
                            >
                              <input 
                                type="checkbox"
                                className="w-4 h-4 rounded border-[#EEDCC6] text-[#D4A373] focus:ring-[#D4A373] mr-3"
                                checked={formData.services.includes(service)}
                                onChange={(e) => {
                                  const newServices = e.target.checked 
                                    ? [...formData.services, service]
                                    : formData.services.filter(s => s !== service);
                                  setFormData({...formData, services: newServices});
                                }}
                              />
                              <span className="text-sm text-[#5D4037] font-medium">{service}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] sm:text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Preferred Date</label>
                      <input 
                        required
                        type="date" 
                        className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all text-sm sm:text-base"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] sm:text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Your City</label>
                      <input 
                        required
                        type="text" 
                        placeholder="e.g. Ankleshwar, Bharuch"
                        className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all text-sm sm:text-base"
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] sm:text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Message / Special Requests</label>
                    <textarea 
                      rows={3}
                      placeholder="Tell us more about your requirements..."
                      className="w-full px-4 py-3 sm:px-6 sm:py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all resize-none text-sm sm:text-base"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 sm:py-5 bg-[#5D4037] text-white rounded-2xl font-bold text-base sm:text-lg shadow-xl shadow-[#5D4037]/20 hover:bg-[#4E342E] transition-all flex items-center justify-center"
                  >
                    Send Request
                  </button>
                </form>
              </div>

              {/* Contact Info Side */}
              <div className="lg:w-1/3 p-8 sm:p-12 lg:p-16 text-white bg-[#4E342E]">
                <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6 sm:mb-8">Connect With Us</h2>
                <p className="text-white/60 mb-8 sm:mb-12 text-sm sm:text-base">Fill out the form below and we'll get back to you on WhatsApp!</p>
                
                <div className="space-y-4 sm:space-y-6">
                  <a 
                    href="tel:+919327817583"
                    className="flex items-center space-x-4 group hover:translate-x-2 transition-transform"
                  >
                    <div className="w-12 h-12 flex-shrink-0 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-[#D4A373] transition-colors">
                      <Phone size={20} className="text-[#D4A373] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Call Us</p>
                      <p className="font-bold text-sm sm:text-base">+91 9327817583</p>
                    </div>
                  </a>
                  <a 
                    href="https://share.google/mB6UizyXQNOS964Ct"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-4 group hover:translate-x-2 transition-transform"
                  >
                    <div className="w-12 h-12 flex-shrink-0 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-[#D4A373] transition-colors">
                      <MapPin size={20} className="text-[#D4A373] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Location</p>
                      <p className="font-bold text-sm sm:text-base">Chauta Naka, Opp. SBI bank, Ankleshwar</p>
                    </div>
                  </a>
                  <a 
                    href="mailto:janvipatel6965@gmail.com"
                    className="flex items-center space-x-4 group hover:translate-x-2 transition-transform"
                  >
                    <div className="w-12 h-12 flex-shrink-0 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-[#D4A373] transition-colors">
                      <Mail size={20} className="text-[#D4A373] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Email</p>
                      <p className="font-bold text-[13px] sm:text-base break-all">janvipatel6965@gmail.com</p>
                    </div>
                  </a>
                  <a 
                    href="https://www.instagram.com/mehndibyjanvi?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-4 group hover:translate-x-2 transition-transform"
                  >
                    <div className="w-12 h-12 flex-shrink-0 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-[#D4A373] transition-colors">
                      <Instagram size={20} className="text-[#D4A373] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Instagram</p>
                      <p className="font-bold text-sm sm:text-base">@mehndibyjanvi</p>
                    </div>
                  </a>
                </div>

                <div className="mt-16 pt-16 border-t border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-[#4E342E] bg-[#D4A373] flex items-center justify-center text-[10px] font-bold">
                          {i}
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-white/60">Join 500+ happy clients & students</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-[#FFFBF5] pt-24 pb-12 border-t border-[#EEDCC6]">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <h2 className="text-[18px] sm:text-xl font-serif font-bold tracking-tighter sm:tracking-tight text-[#5D4037] whitespace-nowrap">Janvi Mehndi & Nails Studio</h2>
              </div>
              <p className="text-[#8D6E63] max-w-sm mb-8">
                Professional bridal mehndi and nail art services. ISO 9001 certified studio empowering artists since 2020.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#E1306C] hover:bg-[#E1306C] hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-white border border-[#EEDCC6] rounded-full flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all">
                  <MessageCircle size={18} />
                </a>
              </div>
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
              {/* Owner View - Original Count (Visible on hover for owner) */}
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

      {/* Inquiry Now - Centered Small Button */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <button 
          onClick={() => scrollToSection('contact')}
          className="bg-[#D4A373] text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full flex items-center space-x-2 shadow-lg hover:scale-105 active:scale-95 transition-all group border border-white/20 relative overflow-hidden"
        >
          <span className="absolute inset-0 bg-white/20 animate-pulse pointer-events-none"></span>
          <div className="w-2 h-2 bg-red-500 rounded-full animate-ping absolute top-1 right-1"></div>
          <Mail size={16} className="sm:w-4 sm:h-4 relative z-10" />
          <span className="font-bold text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap relative z-10">Inquiry Now</span>
        </button>
      </div>

      {/* Go To & WhatsApp - Bottom Right (Stacked) */}
      <div className="fixed bottom-8 right-4 sm:right-8 z-50 flex flex-col items-center space-y-3">
        <div className="goto-menu-container relative">
          {/* Go To Menu */}
          <AnimatePresence>
            {isGoToMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.8 }}
                className="absolute bottom-full right-0 mb-4 bg-white rounded-2xl shadow-2xl border border-[#EEDCC6] p-2 flex flex-col space-y-1 min-w-[160px]"
              >
                {[
                  { name: 'Home', id: 'hero' },
                  { name: 'About', id: 'about' },
                  { name: 'Premium Services', id: 'services' },
                  { name: 'Studio', id: 'studio' },
                  { name: 'Our Mehndi Design', id: 'portfolio' },
                  { name: 'Contact', id: 'contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      scrollToSection(item.id);
                      setIsGoToMenuOpen(false);
                    }}
                    className="px-4 py-2 text-left text-sm font-bold text-[#5D4037] hover:bg-[#FFFBF5] rounded-xl transition-colors"
                  >
                    {item.name}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Go To Button */}
          <button 
            onClick={() => setIsGoToMenuOpen(!isGoToMenuOpen)}
            className="w-8 h-8 sm:w-9 sm:h-9 bg-[#5D4037] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group relative"
          >
            <LayoutGrid className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
            <span className="absolute bottom-full mb-4 right-0 bg-white text-[#5D4037] px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Go To...
            </span>
          </button>
        </div>

        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/919327817583" 
          target="_blank" 
          rel="noreferrer"
          className="w-8 h-8 sm:w-9 sm:h-9 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group relative"
        >
          <MessageCircle className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]" />
          <span className="absolute bottom-full mb-4 right-0 bg-white text-[#5D4037] px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Chat with Janvi
          </span>
        </a>
      </div>

      {/* --- Urgency / Social Proof Popup --- */}
      <AnimatePresence>
        {showUrgencyPopup && (
          <motion.div
            initial={{ opacity: 0, x: -100, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed bottom-8 left-4 sm:left-8 z-[60] max-w-[180px] sm:max-w-[200px]"
          >
            <div className="bg-white rounded-xl shadow-2xl border border-[#EEDCC6] p-2 flex items-start relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#D4A373]" />
              
              <button 
                onClick={() => setShowUrgencyPopup(false)}
                className="absolute top-1 right-1 text-[#8D6E63] hover:text-[#5D4037] p-0.5"
              >
                <X size={10} />
              </button>

              <div className="w-7 h-7 bg-[#D4A373]/10 rounded-full flex items-center justify-center shrink-0 mr-1.5">
                <Users className="text-[#D4A373]" size={14} />
              </div>

              <div>
                <p className="text-[8px] font-bold text-[#D4A373] uppercase tracking-widest mb-0.5">Live Activity</p>
                <p className="text-[10px] font-bold text-[#5D4037] leading-tight mb-0.5">
                  <span className="text-[#D4A373]">{visitorCount} students</span> visited recently!
                </p>
                <p className="text-[9px] text-[#8D6E63] mb-1.5 text-justify leading-tight">Seats are filling fast for the 11th May batch. Don't wait!</p>
                
                <div className="flex items-center gap-2">
                  <a 
                    href={`https://wa.me/919327817583?text=${encodeURIComponent("Hello Janvi! I saw that seats are filling fast. I want to confirm my seat for the 11th May batch.")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[9px] font-bold text-[#5D4037] hover:text-[#D4A373] flex items-center transition-colors"
                  >
                    Confirm My Seat <ChevronRight size={10} className="ml-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
