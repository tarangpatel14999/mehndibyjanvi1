
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Mail, MessageCircle, ChevronDown, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    services: [] as string[],
    date: '',
    city: '',
    message: ''
  });
  const [isServiceDropdownOpen, setIsServiceDropdownOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.service-dropdown-container')) {
        setIsServiceDropdownOpen(false);
      }
    };
    if (isServiceDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isServiceDropdownOpen]);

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

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-[#5D4037] mb-4">Get In Touch</h2>
          <p className="text-[#8D6E63] text-lg">Book your session or join our studio classes today.</p>
        </div>

        <div className="bg-[#5D4037] rounded-[60px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Form Side */}
          <div className="lg:w-2/3 p-12 lg:p-16 bg-white">
            <h3 className="text-3xl font-serif font-bold text-[#5D4037] mb-8">Book / Join Us Now</h3>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Your Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your full name"
                    className="w-full px-6 py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2 relative service-dropdown-container">
                  <label className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Service Type (Multiple)</label>
                  <div 
                    className="w-full px-6 py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all cursor-pointer flex justify-between items-center"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Preferred Date</label>
                  <input 
                    required
                    type="date" 
                    className="w-full px-6 py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Your City</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Ankleshwar, Bharuch"
                    className="w-full px-6 py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[#8D6E63] uppercase tracking-widest">Your Message (Optional)</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us more about your requirements..."
                  className="w-full px-6 py-4 bg-[#FFFBF5] border border-[#EEDCC6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] transition-all resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-[#5D4037] text-white rounded-2xl font-bold text-lg hover:bg-[#4E342E] transition-all shadow-xl shadow-[#5D4037]/20 flex items-center justify-center group"
              >
                Send Request via WhatsApp
                <MessageCircle size={24} className="ml-3 group-hover:scale-110 transition-transform" />
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="lg:w-1/3 p-12 lg:p-16 bg-[#5D4037] text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-serif font-bold mb-8">Contact Info</h3>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mr-6 shrink-0">
                    <Phone size={24} className="text-[#D4A373]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#D4A373] uppercase tracking-widest mb-1">Call Us</p>
                    <a href="tel:+919327817583" className="text-xl font-bold hover:text-[#D4A373] transition-colors">+91 9327817583</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mr-6 shrink-0">
                    <MapPin size={24} className="text-[#D4A373]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#D4A373] uppercase tracking-widest mb-1">Visit Studio</p>
                    <a href="https://share.google/mB6UizyXQNOS964Ct" target="_blank" rel="noreferrer" className="text-lg font-bold hover:text-[#D4A373] transition-colors leading-tight block">
                      Chauta naka, Opp. SBI bank, Ankleshwar
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mr-6 shrink-0">
                    <Mail size={24} className="text-[#D4A373]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#D4A373] uppercase tracking-widest mb-1">Email Us</p>
                    <a href="mailto:janvipatel6965@gmail.com" className="text-sm sm:text-base font-bold hover:text-[#D4A373] transition-colors break-all">janvipatel6965@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-white/10">
              <h4 className="text-xl font-serif font-bold mb-6">Business Hours</h4>
              <div className="space-y-3 text-sm text-white/60">
                <div className="flex justify-between">
                  <span>Mon - Sat</span>
                  <span className="text-white font-bold">10:00 AM - 08:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-[#D4A373] font-bold uppercase tracking-widest">By Appointment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
