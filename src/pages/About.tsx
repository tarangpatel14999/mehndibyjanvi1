
import React from 'react';
import { motion } from 'motion/react';
import { Star, Award, CheckCircle2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#5D4037] mb-8">Meet Janvi Patel</h2>
            <p className="text-[#8D6E63] text-lg leading-relaxed mb-6 text-justify">
              With over 5 years of experience in the beauty industry, Janvi Patel has established herself as a leading Mehndi and Nail Artist in Ankleshwar. Her journey started with a passion for traditional art, which she has now transformed into a professional studio that serves hundreds of happy clients and students.
            </p>
            <p className="text-[#8D6E63] text-lg leading-relaxed mb-8 text-justify">
              As an ISO 9001 certified professional, Janvi focuses on precision, hygiene, and creativity. Her mission is to empower other women by teaching them the skills needed to start their own successful beauty businesses.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-6 py-3 bg-[#D4A373]/10 text-[#D4A373] rounded-full font-bold text-sm">ISO Certified</div>
              <div className="px-6 py-3 bg-[#D4A373]/10 text-[#D4A373] rounded-full font-bold text-sm">5+ Years Experience</div>
              <div className="px-6 py-3 bg-[#D4A373]/10 text-[#D4A373] rounded-full font-bold text-sm">50+ Students Trained</div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="/3.webp" 
              alt="Janvi Patel" 
              className="rounded-[60px] shadow-2xl border-8 border-[#FFFBF5]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#D4A373] rounded-full flex items-center justify-center text-white shadow-xl border-4 border-white">
              <Award size={48} />
            </div>
          </motion.div>
        </div>

        {/* --- Why Choose Us Section --- */}
        <div className="bg-[#5D4037] rounded-[60px] p-12 lg:p-20 text-white">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6">Why Choose Janvi Mehndi & Nails Studio?</h2>
            <p className="text-white/80 text-lg leading-relaxed text-justify">
              Welcome to your one-stop destination for flawless beauty and professional training! Whether you are a bride looking for perfect designs or a beginner wanting to start a highly profitable career, we have everything you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: <Star size={24} />,
                title: "✨ Premium Services & Professional Studio",
                desc: "We don't just teach the art; we practice it daily! Book us for stunning Bridal Mehndi and Nail Art, or join our classes to learn our exact techniques."
              },
              {
                icon: <Award size={24} />,
                title: "👩🎨 Learn from a Certified Expert",
                desc: "Get trained directly by a certified professional. We focus on high-quality, neat, and detailed work that makes you stand out from the crowd."
              },
              {
                icon: <CheckCircle2 size={24} />,
                title: "💰 Affordable Fees & Free Starter Kits",
                desc: "Learn premium skills without breaking your budget. Plus, all our students get a free practice kit included with their course—no hidden costs!"
              },
              {
                icon: <Users size={24} />,
                title: "⏳ Fast-Track Learning (Minimum Days)",
                desc: "Short on time? Our courses are designed to teach you maximum skills in minimum days. Perfect for busy schedules, without compromising on quality."
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-[40px] border border-white/20 hover:bg-white/15 transition-all"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#D4A373] rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed text-justify">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-white/10 backdrop-blur-md p-10 sm:p-12 rounded-[60px] border border-white/20">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="lg:w-1/2">
                <h3 className="text-3xl font-serif font-bold mb-6 flex items-center">
                  <span className="mr-4">🎁</span> Free Bonus Business Classes
                </h3>
                <p className="text-white/70 mb-8 leading-relaxed text-justify">
                  We don't just teach you how to be an artist; we teach you how to be a successful business owner! Our studio includes extra bonus classes on:
                </p>
                <div className="space-y-4">
                  {[
                    { title: "Instagram Growth", desc: "How to post, market your work, and get daily clients online." },
                    { title: "Client Handling", desc: "How to talk to brides, set your pricing, and book big orders." },
                    { title: "Cone Making", desc: "Master our secret 100% organic, dark-staining paste and cone rolling." }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-2 h-2 bg-[#D4A373] rounded-full mt-2 mr-4 shrink-0" />
                      <div>
                        <span className="font-bold text-[#D4A373]">{item.title}:</span>
                        <span className="text-white/70 ml-2">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2 text-center">
                <div className="p-8 bg-white/5 rounded-[40px] border border-white/10">
                  <h4 className="text-2xl font-serif font-bold mb-4">Start Your Journey Today!</h4>
                  <p className="text-white/70 mb-8">
                    Get the best beauty services in Ankleshwar or become a certified artist yourself. Let's create success together.
                  </p>
                  <Link 
                    to="/contact"
                    className="px-8 py-3 bg-[#D4A373] text-white rounded-2xl font-bold text-base hover:bg-[#C39262] transition-all shadow-xl shadow-[#D4A373]/20 mx-auto block sm:inline-block"
                  >
                    Inquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
