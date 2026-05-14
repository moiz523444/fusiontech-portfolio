import React from 'react';
import { motion } from 'framer-motion';
import { Search, Lightbulb, Code2, Rocket, ShieldCheck, RefreshCw } from 'lucide-react';

const WorkflowStep = ({ step, index, isLast }) => {
  return (
    <div className="relative flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 flex items-center justify-center text-primary mb-6 relative z-10 shadow-xl shadow-primary/5"
      >
        {step.icon}
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border border-white/10 flex items-center justify-center text-xs font-bold text-slate-400">
          0{index + 1}
        </div>
      </motion.div>
      <h3 className="text-xl font-bold mb-3">{step.title}</h3>
      <p className="text-slate-400 text-sm max-w-[240px] leading-relaxed">
        {step.description}
      </p>

      {!isLast && (
        <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary/30 to-transparent -z-0"></div>
      )}
    </div>
  );
};

const Workflow = () => {
  const steps = [
    {
      title: "Discovery",
      description: "Analyzing your business needs and identifying AI opportunities.",
      icon: <Search size={32} />
    },
    {
      title: "Strategy",
      description: "Designing the AI architecture and selecting the optimal models.",
      icon: <Lightbulb size={32} />
    },
    {
      title: "Development",
      description: "Building the core AI features and high-end user interface.",
      icon: <Code2 size={32} />
    },
    {
      title: "Testing",
      description: "Rigorous testing of AI outputs and system performance.",
      icon: <ShieldCheck size={32} />
    },
    {
      title: "Launch",
      description: "Deploying the solution with scale and security in mind.",
      icon: <Rocket size={32} />
    }
  ];

  return (
    <section id="workflow" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-6">Proven AI <span className="text-gradient">Workflow</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A systematic approach to building intelligent products that ensures quality, reliability, and business impact at every stage.
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <WorkflowStep 
              key={step.title} 
              step={step} 
              index={index} 
              isLast={index === steps.length - 1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
