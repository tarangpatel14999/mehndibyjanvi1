
import React from 'react';
import { motion } from 'motion/react';
import { Users, Award, CheckCircle2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <>
      {/* --- Hero Section --- */}
      <section id="hero" className="relative min-h-[80vh] flex items-center overflow-hidden bg-[#FFFBF5] py-12 lg:py-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center mb-6 lg:mb-8 -mt-8 sm:-mt-12 w-full"
          >
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif italic tracking-[0.2em] lg:tracking-[0.3em] text-[#D4A373] whitespace-normal text-center px-4 mb-2 uppercase">
              JANVI PATEL
            </h2>
            <h3 className="text-[16px] xs:text-lg sm:text-2xl lg:text-3xl font-serif font-bold tracking-[0.05em] lg:tracking-[0.1em] text-[#5D4037] whitespace-normal text-center px-4 leading-tight opacity-80 uppercase">
              MEHNDI & NAIL ARTIST
            </h3>
          </motion.div>
          
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center">
            {/* Right Side Image Collage */}
            <div className="order-1 lg:order-2 relative h-[350px] sm:h-[450px] lg:h-[600px] w-full max-w-[500px] lg:max-w-none mx-auto">
              <motion.div 
                initial={{ opacity: 0, x: 50, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute top-0 right-0 w-[160px] sm:w-[280px] h-[200px] sm:h-[350px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-20 group"
              >
                <img src="/nails.jpeg" alt="Nail Art" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold text-[#5D4037]">Nail Artistry</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -50, rotate: -5 }}
                animate={{ opacity: 1, x: 0, rotate: -3 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute top-10 sm:top-20 left-0 w-[140px] sm:w-[260px] h-[180px] sm:h-[320px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10 group"
              >
                <img src="/3.webp" alt="Mehndi Art" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold text-[#5D4037]">Mehndi Art</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0, rotate: 2 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute bottom-0 right-10 sm:right-20 w-[180px] sm:w-[300px] h-[140px] sm:h-[220px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-30 group"
              >
                <img src="/5.webp" alt="Studio" className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute bottom-4 sm:top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[12px] sm:text-sm font-bold text-[#5D4037]">Studio Training</div>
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
                Your Destination for <span className="text-[#D4A373] italic">Perfect</span> Mehndi & Nails!
              </motion.h2>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link to="/contact" className="px-8 py-4 bg-[#5D4037] text-white rounded-2xl font-bold text-lg hover:bg-[#4E342E] transition-all shadow-xl shadow-[#5D4037]/20 text-center">
                  Book Your Session
                </Link>
                <Link to="/studio" className="px-8 py-4 bg-white text-[#5D4037] border-2 border-[#EEDCC6] rounded-2xl font-bold text-lg hover:bg-[#FFFBF5] transition-all text-center">
                  Join the Studio
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Success Metrics --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#5D4037] mb-6">
                Beautiful Art. Successful Artists.
              </h3>
              <p className="text-[#8D6E63] text-lg mb-8 leading-relaxed text-justify">
                At Janvi Mehndi & Nails Studio, we do more than just make you look good—we teach you how to succeed!<br /><br />
                ✨ For Our Clients: Get flawless Bridal Mehndi and trending Nail Extensions from experienced artists.<br /><br />
                ✨ For Our Students: Join our certified studio, learn our professional techniques, and become a highly-paid artist yourself!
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

      {/* --- Why Choose Us Summary --- */}
      <section className="py-20 bg-[#FFFBF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#5D4037] mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-[#EEDCC6] shadow-sm">
              <div className="w-12 h-12 bg-[#D4A373] rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                <Award size={24} />
              </div>
              <h4 className="text-xl font-bold text-[#5D4037] mb-4">Certified Expert</h4>
              <p className="text-[#8D6E63] text-sm leading-relaxed">Learn from an ISO certified professional with years of experience.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-[#EEDCC6] shadow-sm">
              <div className="w-12 h-12 bg-[#D4A373] rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                <Users size={24} />
              </div>
              <h4 className="text-xl font-bold text-[#5D4037] mb-4">Business Training</h4>
              <p className="text-[#8D6E63] text-sm leading-relaxed">We teach you how to market yourself and get real clients on Instagram.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-[#EEDCC6] shadow-sm">
              <div className="w-12 h-12 bg-[#D4A373] rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                <CheckCircle2 size={24} />
              </div>
              <h4 className="text-xl font-bold text-[#5D4037] mb-4">Fast-Track Learning</h4>
              <p className="text-[#8D6E63] text-sm leading-relaxed">Master the art in minimum days with our intensive practice sessions.</p>
            </div>
          </div>
          <div className="mt-12">
            <Link to="/about" className="text-[#D4A373] font-bold hover:underline">Learn more about our studio &rarr;</Link>
          </div>
        </div>
      </section>
    </>
  );
};
