import React from 'react';
import { motion } from 'framer-motion';
import { Users, BarChart3, ShoppingCart, Activity } from 'lucide-react';
import financeImg from '../assets/finance-dashboard.png';
import restaurantImg from '../assets/restaurant-app.png';
import recruitmentImg from '../assets/recruitment-dashboard.png';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="glass-card overflow-hidden h-full flex flex-col border-white/5 group-hover:border-primary/30 transition-all duration-500">
        <div className="relative overflow-hidden aspect-video">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
          
          <div className="absolute top-4 left-4 flex gap-2">
            {project.tags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-background/60 backdrop-blur-md border border-white/10 rounded-md text-[10px] font-semibold text-primary uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 flex-grow">
          <div className="flex items-center gap-3 mb-4 text-slate-500">
            {project.icon}
            <span className="text-xs font-medium uppercase tracking-widest">{project.category}</span>
          </div>
          <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Problem</div>
              <p className="text-[11px] text-slate-300 line-clamp-2">{project.problem}</p>
            </div>
            <div className="p-3 rounded-xl bg-primary/5 border border-primary/10">
              <div className="text-[10px] text-primary uppercase font-bold mb-1">Outcome</div>
              <p className="text-[11px] text-primary/80 line-clamp-2 font-medium">{project.outcome}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="text-[10px] text-slate-400 font-mono bg-white/5 px-2 py-0.5 rounded">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "HireStream AI",
      category: "Recruitment Dashboard",
      description: "Next-gen applicant tracking system that uses AI to score and rank candidates based on skill-match and sentiment analysis.",
      problem: "HR teams spending 15+ hours weekly manual screening resumes.",
      outcome: "75% reduction in time-to-hire and 40% better candidate matching.",
      image: recruitmentImg,
      icon: <Users size={20} />,
      tags: ["AI Enterprise", "HR-Tech"],
      tech: ["React", "Python", "OpenAI", "Supabase"],
      link: "#"
    },
    {
      title: "FinAI: Intelligent Analytics",
      category: "Fintech Dashboard",
      description: "A premium AI-powered financial dashboard for high-growth startups to predict burn rates and optimize runway.",
      problem: "Manual financial forecasting was inaccurate and time-consuming for CFOs.",
      outcome: "35% reduction in forecasting errors and saved 20+ hours weekly.",
      image: financeImg,
      icon: <BarChart3 size={20} />,
      tags: ["AI SaaS", "Dashboard"],
      tech: ["React", "Python", "Prophet AI", "Tailwind"],
      link: "#"
    },
    {
      title: "GourmetAI Guide",
      category: "Mobile Application",
      description: "Hyper-personalized restaurant recommendation engine using computer vision and LLMs to match users with their next meal.",
      problem: "Users spend too much time deciding where to eat based on generic reviews.",
      outcome: "85% user retention rate with a 4.9 average app rating.",
      image: restaurantImg,
      icon: <ShoppingCart size={20} />,
      tags: ["Mobile", "React Native"],
      tech: ["React Native", "OpenAI", "Node.js", "Supabase"],
      link: "#"
    },
    {
      title: "HealthPulse AI",
      category: "Healthcare Assistant",
      description: "On-device AI assistant for remote patient monitoring and symptom analysis with real-time doctor alerts.",
      problem: "Delayed medical assistance for patients in remote areas.",
      outcome: "2x faster emergency response times and 98% diagnosis accuracy.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
      icon: <Activity size={20} />,
      tags: ["Medical AI", "Mobile"],
      tech: ["React Native", "TensorFlow.js", "Firebase"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1/2 bg-primary/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center md:text-left">Featured <span className="text-gradient">AI Products</span></h2>
          <p className="text-slate-400 text-lg max-w-2xl text-center md:text-left">
            High-impact AI solutions engineered for scale. From enterprise dashboards to intelligent mobile applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
