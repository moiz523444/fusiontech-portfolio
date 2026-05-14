import React from 'react';
import { motion } from 'framer-motion';

const TechStack = () => {
  const techs = [
    { name: "React Native", category: "Mobile" },
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Tailwind CSS", category: "Design" },
    { name: "Framer Motion", category: "Animation" },
    { name: "Node.js", category: "Backend" },
    { name: "Python", category: "AI/ML" },
    { name: "OpenAI", category: "LLM" },
    { name: "Gemini", category: "LLM" },
    { name: "LangChain", category: "AI Framework" },
    { name: "Pinecone", category: "Vector DB" },
    { name: "Supabase", category: "Backend" },
    { name: "PostgreSQL", category: "Database" },
    { name: "PyTorch", category: "ML Library" },
    { name: "Docker", category: "DevOps" },
    { name: "AWS", category: "Cloud" }
  ];

  return (
    <section className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl font-bold mb-4">The AI <span className="text-gradient">Tech Stack</span></h2>
          <p className="text-slate-400 text-center max-w-xl">
            Leveraging the most powerful tools in the industry to build robust and scalable intelligent applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {techs.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col items-center justify-center p-4 glass-card border-white/5 hover:border-primary/30 transition-all duration-300"
            >
              <span className="text-sm font-bold text-white mb-1">{tech.name}</span>
              <span className="text-[10px] text-slate-500 uppercase font-medium">{tech.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
