import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Calendar, MapPin, Send, ChevronDown } from 'lucide-react';

const CustomSelect = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex items-center justify-between cursor-pointer hover:border-primary/50 transition-colors"
      >
        <span className={value ? "text-white" : "text-slate-400"}>
          {value || "Select Project Type"}
        </span>
        <ChevronDown size={20} className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl"
          >
            {options.map((option) => (
              <div
                key={option}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className="px-5 py-3 text-slate-300 hover:bg-primary/20 hover:text-white cursor-pointer transition-colors"
              >
                {option}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact = () => {
  const [projectType, setProjectType] = useState("");
  const options = ["AI SaaS Development", "Mobile AI Application", "AI Automation System", "LLM Integration", "Other"];

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-accent/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-5xl font-bold mb-8 font-outfit">Ready to build the <span className="text-gradient">Future</span>?</h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              Have a project in mind? We're currently accepting new high-end AI projects. Let's discuss how we can build something extraordinary together.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/10 group-hover:border-primary/30 transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-slate-500 uppercase font-bold tracking-widest mb-1">Email Us</h4>
                  <p className="text-xl font-bold text-white">hello@furfusionstudio.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/10 group-hover:border-primary/30 transition-all">
                  <Calendar size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-slate-500 uppercase font-bold tracking-widest mb-1">Visit Website</h4>
                  <p className="text-xl font-bold text-white">furfusionstudio.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/10 group-hover:border-primary/30 transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm text-slate-500 uppercase font-bold tracking-widest mb-1">Location</h4>
                  <p className="text-xl font-bold text-white">Remote / Global</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-10 border-white/10"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary transition-colors text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary transition-colors text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Project Type</label>
                <CustomSelect 
                  options={options} 
                  value={projectType} 
                  onChange={setProjectType} 
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Your Message</label>
                <textarea 
                  rows="5"
                  placeholder="Tell us about your project..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary transition-colors text-white"
                ></textarea>
              </div>

              <button type="submit" className="btn-primary w-full py-5 text-lg group">
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
