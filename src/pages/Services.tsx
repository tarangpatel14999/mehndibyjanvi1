
import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  const services = [
    {
      title: "Bridal & Marriage Mehndi",
      desc: "Specializing in intricate Dulha-Dulhan figures and traditional patterns.",
      image: "/10.webp",
      features: ["Bridal Figure Mastery", "Traditional Patterns"]
    },
    {
      title: "Custom Nail Art",
      desc: "Professional extensions and artistic designs for every occasion.",
      image: "/nails3.jpeg",
      features: ["Acrylic Extensions", "Artistic Designs"]
    },
    {
      title: "Mehndi Classes",
      desc: "Learn the art of henna from basic to professional bridal level.",
      image: "/5.webp",
      features: ["Basic to Advanced", "Bridal Figure Mastery"]
    },
    {
      title: "Nail Art Classes",
      desc: "Professional training in nail extensions and creative nail artistry.",
      image: "/nails.jpeg",
      features: ["Extension Techniques", "Creative Art Designs"]
    }
  ];

  return (
    <div className="py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-[#5D4037] mb-4">Our Premium Services</h2>
          <p className="text-[#8D6E63] text-lg">Exquisite artistry tailored for your special moments.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-white rounded-[40px] overflow-hidden shadow-xl border border-[#EEDCC6] hover:shadow-2xl transition-all"
            >
              <div className="h-60 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="p-8 flex flex-col h-[calc(100%-240px)]">
                <h3 className="text-xl font-serif font-bold text-[#5D4037] mb-3">{service.title}</h3>
                <p className="text-[#8D6E63] text-sm mb-4 leading-relaxed text-justify flex-grow">
                  {service.desc}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((item) => (
                    <li key={item} className="flex items-center text-xs text-[#5D4037] font-medium">
                      <CheckCircle2 size={14} className="text-[#D4A373] mr-2" /> {item}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/contact"
                  className="w-fit mx-auto block sm:w-full py-3 px-8 sm:px-0 bg-[#FFFBF5] text-[#5D4037] border-2 border-[#EEDCC6] rounded-xl font-bold text-sm hover:bg-[#5D4037] hover:text-white transition-all text-center"
                >
                  Inquire Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 bg-white rounded-[60px] p-12 lg:p-20 border border-[#EEDCC6] shadow-xl">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h3 className="text-3xl font-serif font-bold text-[#5D4037] mb-6">Customized Packages</h3>
              <p className="text-[#8D6E63] text-lg leading-relaxed mb-8 text-justify">
                We offer special packages for bridal parties, sangeet events, and group bookings. Our team can travel to your location for your convenience.
              </p>
              <ul className="space-y-4">
                {['Bridal Mehndi Packages', 'Sangeet Group Bookings', 'Nail Art for Bridesmaids', 'Home Services Available'].map((item) => (
                  <li key={item} className="flex items-center text-[#5D4037] font-bold">
                    <CheckCircle2 size={20} className="text-[#D4A373] mr-3" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2">
              <img 
                src="/10.webp" 
                alt="Bridal Service" 
                className="rounded-[40px] shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
