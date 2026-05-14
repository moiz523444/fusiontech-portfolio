import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const TestimonialCard = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-8 flex flex-col h-full"
    >
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
        ))}
      </div>
      <Quote size={32} className="text-primary/20 mb-4" />
      <p className="text-slate-300 text-lg italic leading-relaxed mb-8 flex-grow">
        "{testimonial.quote}"
      </p>
      <div className="flex items-center gap-4 border-t border-white/5 pt-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-white text-lg">
          {testimonial.author[0]}
        </div>
        <div>
          <h4 className="font-bold text-white">{testimonial.author}</h4>
          <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Working with this studio transformed how we handle customer support. The AI agent they built handles 70% of our queries perfectly.",
      author: "Sarah Chen",
      role: "CTO @ SwiftSaaS"
    },
    {
      quote: "The financial dashboard is a work of art. Not only does it look incredible, but the predictive insights have changed our strategy.",
      author: "Marcus Thorne",
      role: "Founder @ Nexus Finance"
    },
    {
      quote: "Rare to find a developer who understands both the deep technical aspects of AI and the nuances of high-end product design.",
      author: "Elena Rodriguez",
      role: "Product Director @ Innovate AI"
    }
  ];

  return (
    <section className="section-padding bg-background-light/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Client <span className="text-gradient">Success Stories</span></h2>
          <p className="text-slate-400">Trusted by modern startups and enterprises worldwide.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.author} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
