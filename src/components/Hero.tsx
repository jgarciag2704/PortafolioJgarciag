"use client";

import { motion } from "framer-motion";
import { ChevronRight, Cpu, Database, Layout } from "lucide-react";
import { cn } from "@/lib/utils";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono mb-8 backdrop-blur-md animate-bounce">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          SYSTEM STATUS: ONLINE // OPERATIONAL
        </div>

        <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 leading-[1.1]">
          SOFTWARE <span className="text-accent text-glow">ENGINEER</span> <br /> 
          & FULL STACK
        </h1>

        <p className="text-lg md:text-xl text-slate-400 font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
          Especialista en construir soluciones estables y escalables. 
          Desde arquitecturas web modernas hasta análisis avanzado de datos y sistemas de escritorio.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-white text-black font-semibold flex items-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            Explorar Protocolos <ChevronRight className="w-4 h-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-transparent border border-white/10 text-white font-semibold flex items-center gap-2 backdrop-blur-sm hover:bg-white/5 transition-all"
          >
            Ver Repositorio
          </motion.button>
        </div>
      </motion.div>

      {/* Floating Specs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full z-10 px-4">
        {[
          { icon: <Cpu className="w-5 h-5" />, label: "Development", value: "Full Stack" },
          { icon: <Database className="w-5 h-5" />, label: "Specialty", value: "Data Science" },
          { icon: <Layout className="w-5 h-5" />, label: "Systems", value: "Web & Desktop" }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="glass-card p-6 flex items-center gap-4 group hover:bg-white/10 transition-colors"
          >
            <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <div>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">{item.label}</p>
              <p className="text-lg font-display font-medium text-white">{item.value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
