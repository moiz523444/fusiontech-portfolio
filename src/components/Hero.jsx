import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code, Brain } from 'lucide-react';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="AI Background" 
          className="w-full h-full object-cover opacity-40 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-8"
          >
            <div className="w-12 h-[1px] bg-primary"></div>
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">FusionTech Engineering</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold leading-[0.9] mb-8 font-outfit tracking-tight"
          >
            Engineering <br />
            <span className="text-gradient">Intelligent</span> <br />
            Experiences.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
          >
            We build world-class AI-powered SaaS, high-end mobile applications, and enterprise automation systems. Elevating brands with next-gen technology.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn-secondary">
              Book a Consultation
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 flex items-center gap-8 border-t border-white/5 pt-8"
          >
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">50+</span>
              <span className="text-sm text-slate-500 uppercase tracking-wider">Projects Completed</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">12+</span>
              <span className="text-sm text-slate-500 uppercase tracking-wider">AI Integrations</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">99%</span>
              <span className="text-sm text-slate-500 uppercase tracking-wider">Client Satisfaction</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Floating UI Elements */}
          <div className="relative z-10 perspective-1000">
            <div className="glass-card p-4 animate-float border-white/20 rotate-y-12">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono">fusion-agent.tsx</div>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-3/4 bg-white/10 rounded"></div>
                <div className="h-2 w-1/2 bg-white/5 rounded"></div>
                <div className="h-2 w-2/3 bg-primary/20 rounded"></div>
                <div className="h-2 w-full bg-white/5 rounded"></div>
              </div>
            </div>
          </div>

          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10"></div>
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-accent/20 rounded-full blur-[100px] -z-10"></div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
