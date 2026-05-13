"use client";

import { motion } from "framer-motion";
import { Code2, Database, Globe, Smartphone, Server, Cpu, BarChart3, Binary } from "lucide-react";

const skills = [
  { name: "Frontend", tools: ["React", "Next.js", "TailwindCSS"], icon: <Globe />, className: "md:col-span-2 md:row-span-1" },
  { name: "Backend", tools: [".NET Core", "Java", "PHP", "Node.js"], icon: <Server />, className: "md:col-span-1 md:row-span-2" },
  { name: "Ciencia de Datos", tools: ["Python", "Pandas", "Scikit-Learn", "R", "Power BI"], icon: <BarChart3 />, className: "md:col-span-1 md:row-span-1" },
  { name: "Databases", tools: ["PostgreSQL", "SQL Server", "MySQL"], icon: <Database />, className: "md:col-span-2 md:row-span-1" },
  { name: "DevOps", tools: ["Git", "GitHub Actions", "Docker"], icon: <Binary />, className: "md:col-span-1 md:row-span-1" },
];

export const BentoGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-6xl mx-auto px-4">
      {skills.map((skill, i) => (
        <motion.div
          key={skill.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={`glass-card p-6 flex flex-col justify-between group hover:border-accent/50 transition-all ${skill.className}`}
        >
          <div className="flex justify-between items-start mb-8">
            <div className="p-3 rounded-lg bg-accent/10 text-accent group-hover:scale-110 transition-transform">
              {skill.icon}
            </div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              Level: Advanced
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-display font-bold text-white mb-3">{skill.name}</h3>
            <div className="flex flex-wrap gap-2">
              {skill.tools.map((tool) => (
                <span key={tool} className="text-xs font-mono text-slate-400">
                  // {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
