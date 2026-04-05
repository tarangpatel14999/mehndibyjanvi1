
import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data';

export const Testimonials: React.FC = () => {
  return (
    <div className="py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-[#5D4037] mb-4">Client Reviews</h2>
          <p className="text-[#8D6E63] text-lg">What our wonderful clients and students have to say.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-8 rounded-[40px] border border-[#EEDCC6] shadow-sm hover:shadow-md transition-shadow flex flex-col h-full relative overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 text-[#D4A373]/10">
                <Quote size={80} />
              </div>
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#D4A373] text-[#D4A373]" />
                ))}
              </div>
              <p className="text-[#5D4037] font-serif italic mb-8 leading-relaxed text-justify flex-grow">
                "{t.text}"
              </p>
              <div className="flex items-center space-x-4 pt-6 border-t border-[#FFFBF5]">
                <div className="w-12 h-12 bg-[#EEDCC6] rounded-full flex items-center justify-center text-[#5D4037] font-bold">
                  {t.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-[#5D4037]">{t.author}</h4>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D4A373]">{t.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <div className="inline-block bg-white px-8 py-4 rounded-full border border-[#EEDCC6] shadow-sm">
            <p className="text-[#5D4037] font-bold">
              Join our <span className="text-[#D4A373]">100+</span> happy clients and students!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
