
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { portfolioItems } from '../data';

export const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = filter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.type === filter);

  const handleImageClick = (src: string, index: number) => {
    setSelectedImage(src);
    setCurrentIndex(index);
  };

  const navigate = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
    } else {
      setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
    }
    setSelectedImage(filteredItems[direction === 'prev' ? (currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1) : (currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1)].src);
  };

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-[#5D4037] mb-4">Our Portfolio</h2>
          <p className="text-[#8D6E63] text-lg">A showcase of our finest artistry and student work.</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Mehndi', 'Nails', 'Studio'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${filter === tab ? 'bg-[#5D4037] text-white shadow-lg' : 'bg-[#FFFBF5] text-[#8D6E63] border border-[#EEDCC6] hover:border-[#D4A373]'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-lg border border-[#EEDCC6] cursor-zoom-in"
                onClick={() => handleImageClick(item.src, idx)}
              >
                <img 
                  src={item.src} 
                  alt={item.label} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5D4037]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <span className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2">{item.type}</span>
                  <h4 className="text-white text-xl font-serif font-bold">{item.label}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox */}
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
                className="relative max-w-5xl max-h-full overflow-hidden rounded-2xl shadow-2xl group"
              >
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all border border-white/20"
                >
                  <X size={24} />
                </button>
                
                <button 
                  onClick={() => navigate('prev')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all border border-white/20 opacity-0 group-hover:opacity-100"
                >
                  <ChevronLeft size={24} />
                </button>
                
                <button 
                  onClick={() => navigate('next')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all border border-white/20 opacity-0 group-hover:opacity-100"
                >
                  <ChevronRight size={24} />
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
      </div>
    </div>
  );
};
