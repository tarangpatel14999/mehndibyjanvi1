
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, X, ArrowLeft, MessageCircle, MapPin } from 'lucide-react';
import { ads } from '../data';

export const Studio: React.FC = () => {
  const [showAd, setShowAd] = useState(false);
  const [adView, setAdView] = useState<'main' | 'details'>('main');
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAd(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="py-24 bg-[#5D4037] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <img 
              src="/3.webp" 
              alt="Studio Session" 
              className="rounded-[60px] shadow-2xl border-8 border-white/10"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="text-[#D4A373] font-bold tracking-widest uppercase text-sm mb-4 block">Professional Training</span>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-8 leading-tight">Join Our Studio & Master the Art.</h2>
            <p className="text-white/70 text-lg mb-12 leading-relaxed text-justify">
              Start your journey from a beginner to a professional artist. Our ISO-certified courses provide hands-on training, personal attention, and business guidance.
            </p>

            <div className="grid grid-cols-1 gap-6">
              {[
                {
                  title: "Professional Mehndi Course",
                  batch: "New Batch: 11th May",
                  desc: "Comprehensive training from basic lines to advanced bridal figures and cone making.",
                  feature: "Affordable Pricing"
                },
                {
                  title: "Nail Art Masterclass",
                  batch: "New Batch: 11th May",
                  desc: "Master acrylic extensions, gel polish, and 3D nail art techniques with professional tools.",
                  feature: "Certificate Provided"
                },
                {
                  title: "Specialized Workshops",
                  batch: "Ongoing",
                  desc: "Henna Mixology, Cone Making, and Advanced Shading techniques. 2-day masterclasses available.",
                  feature: "Fees: ₹299 onwards"
                }
              ].map((course, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all flex flex-col h-full"
                >
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <h4 className="text-xl font-bold text-[#D4A373]">{course.title}</h4>
                    <span className="bg-[#D4A373] text-white px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap">{course.batch}</span>
                  </div>
                  <p className="text-sm text-white/60 mb-6 flex-grow text-justify">{course.desc}</p>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center text-xs font-bold">
                      <Star size={14} className="text-[#D4A373] mr-1" /> {course.feature}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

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
                  <div className="relative h-[400px] sm:h-[500px] bg-[#FFFBF5] overflow-hidden">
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
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-col sm:flex-row gap-4 text-[#5D4037]">
                            <button 
                              onClick={() => setAdView('details')}
                              className="flex-1 py-4 bg-[#5D4037] text-white rounded-2xl font-bold hover:bg-[#4E342E] transition-all shadow-lg shadow-[#5D4037]/20"
                            >
                              View Details
                            </button>
                            <a 
                              href={`https://wa.me/919327817583?text=${encodeURIComponent(`Hello Janvi! I saw the notice for ${ads[currentAdIndex].title}. I'm interested. Please provide more details.`)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="flex-1 py-4 bg-[#D4A373] text-white rounded-2xl font-bold hover:bg-[#C39262] transition-all shadow-lg shadow-[#D4A373]/20 flex items-center justify-center"
                            >
                              <MessageCircle size={20} className="mr-2" />
                              Inquire Now
                            </a>
                          </div>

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
                          <a 
                            href={`https://wa.me/919327817583?text=${encodeURIComponent(`Hello Janvi! I'm interested in ${ads[currentAdIndex].title}. Please book my seat.`)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 py-4 bg-[#D4A373] text-white rounded-2xl font-bold hover:bg-[#C39262] transition-all shadow-lg shadow-[#D4A373]/20 flex items-center justify-center"
                          >
                            Book My Seat
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
