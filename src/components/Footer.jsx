import React from 'react';
import { Bot, MessageSquare, Code, Globe, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-12 px-6 lg:px-20 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                <Bot className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold font-outfit tracking-tight">Fusion<span className="text-primary">Tech</span></span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed mb-6">
              Engineering the next generation of intelligent digital experiences. Specializing in high-end AI SaaS, mobile applications, and automation systems.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 transition-all">
                <MessageSquare size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 transition-all">
                <Code size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 transition-all">
                <Globe size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Links</h4>
            <ul className="space-y-4">
              <li><a href="#projects" className="text-slate-400 hover:text-primary transition-colors text-sm">Projects</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-primary transition-colors text-sm">Services</a></li>
              <li><a href="#workflow" className="text-slate-400 hover:text-primary transition-colors text-sm">Workflow</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-primary transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} FusionTech. Built with React & Framer Motion.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">System Status: Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
