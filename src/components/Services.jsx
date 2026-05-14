import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Globe, Layout, MessageSquare, Zap, Smartphone, Database } from 'lucide-react';

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-8 group hover:border-primary/50 transition-all duration-300 hover:translate-y-[-8px]"
    >
      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
        {service.icon}
      </div>
      <h3 className="text-xl font-bold mb-4">{service.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-6">
        {service.description}
      </p>
      <ul className="space-y-3">
        {service.features.map(feature => (
          <li key={feature} className="flex items-center gap-2 text-xs text-slate-500 font-medium uppercase tracking-wide">
            <div className="w-1 h-1 rounded-full bg-primary"></div>
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      title: "AI SaaS Development",
      description: "End-to-end development of AI-first software as a service. I build scalable backends and stunning frontends integrated with LLMs.",
      icon: <Globe size={28} />,
      features: ["LLM Integration", "Scalable Architecture", "Auth & Subscriptions"]
    },
    {
      title: "Intelligent Dashboards",
      description: "Visualizing complex AI data into actionable insights. High-performance dashboards with real-time analytics and predictive modeling.",
      icon: <Layout size={28} />,
      features: ["Data Visualization", "Predictive Analytics", "Real-time Updates"]
    },
    {
      title: "AI Mobile Apps",
      description: "Premium mobile experiences powered by on-device and cloud AI. Seamless performance for iOS and Android.",
      icon: <Smartphone size={28} />,
      features: ["React Native", "On-device ML", "Fluid UI/UX"]
    },
    {
      title: "LLM Orchestration",
      description: "Complex agent workflows and RAG systems using LangChain and Vector Databases for custom enterprise data.",
      icon: <Brain size={28} />,
      features: ["Vector Search", "Prompt Engineering", "Custom Training"]
    },
    {
      title: "Automation Systems",
      description: "Custom AI workflows that automate repetitive business processes, reducing costs and increasing efficiency.",
      icon: <Zap size={28} />,
      features: ["Workflow Design", "API Integration", "Error Handling"]
    },
    {
      title: "Database Architecture",
      description: "Design and implementation of vector databases and relational systems optimized for AI applications.",
      icon: <Database size={28} />,
      features: ["Pinecone / Weaviate", "PostgreSQL", "Data Pipelines"]
    }
  ];

  return (
    <section id="services" className="section-padding bg-background-light/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold mb-6">Expertise in <span className="text-gradient">AI Engineering</span></h2>
          <p className="text-slate-400 text-lg">
            I bridge the gap between complex AI models and user-friendly digital products, delivering enterprise-grade solutions that solve real business problems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
