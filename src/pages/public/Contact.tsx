import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';

export default function Contact() {
  // 1. Setup State for Form Fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  // Target contact details
  const contactEmail = "anuraj1943@gmail.com";
  const whatsappNumber = "8623938581"; // Country code without + sign

  // 2. Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 3. Generate Formatted Message
  const generateMessage = () => {
    let text = "Hello CivilPlatform Team, I would like to request a consultation. Here are my details:\n\n";
    
    if (formData.name) text += `*Name:* ${formData.name}\n`;
    if (formData.phone) text += `*Phone:* ${formData.phone}\n`;
    if (formData.email) text += `*Email:* ${formData.email}\n`;
    if (formData.service) text += `*Interested In:* ${formData.service}\n`;
    if (formData.message) text += `\n*Message:*\n${formData.message}\n`;
    
    return encodeURIComponent(text);
  };

  return (
    <PageWrapper>
      <section className="min-h-screen pt-32 pb-24 bg-slate-950 text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Touch</span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Ready to start your next structural masterpiece? Send us your project details and our engineers will get back to you immediately.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1 space-y-8"
            >
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
                <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Office Location</p>
                      <p className="text-sm text-slate-400 mt-1">Yavat<br/>Pune, India 412214</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Phone</p>
                      <p className="text-sm text-slate-400 mt-1">+91 8623938581</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Email</p>
                      <p className="text-sm text-slate-400 mt-1">{contactEmail}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-10"
            >
              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                {/* Service Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Service of Interest</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                  >
                    <option value="" disabled>Select a service...</option>
                    <option value="Architectural Design">Architectural & 3D Design</option>
                    <option value="Structural Engineering">Structural Engineering</option>
                    <option value="Project Management">Project Management</option>
                    <option value="Civil Works">Civil Works</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Project Details</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us a bit about your project requirements..."
                    rows={4}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  {/* WhatsApp */}
                  <a 
                    href={`https://wa.me/${whatsappNumber}?text=${generateMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 hover:bg-green-400 text-slate-950 font-bold rounded-xl px-4 py-4 flex items-center justify-center gap-2 transition-colors text-sm md:text-base cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    WhatsApp
                  </a>
                  
                 

                  {/* Web Gmail */}
                  <a 
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=${encodeURIComponent(`New Consultation Request from ${formData.name || 'Website'}`)}&body=${generateMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-red-500 hover:bg-red-400 text-white font-bold rounded-xl px-4 py-4 flex items-center justify-center gap-2 transition-colors text-sm md:text-base cursor-pointer"
                  >
                    <Mail className="w-5 h-5 shrink-0" />
                    Gmail Web
                  </a>
                </div>

              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </PageWrapper>
  );
}