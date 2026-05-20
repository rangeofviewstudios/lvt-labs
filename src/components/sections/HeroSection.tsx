"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "200+", label: "Enterprise Clients" },
  { value: "$2B+", label: "Value Created" },
  { value: "98%", label: "Client Retention" },
];

const floatingMetrics = [
  { value: "+34%", label: "Revenue Growth", delay: 0 },
  { value: "60%", label: "Faster Decisions", delay: 0.5 },
  { value: "$120M", label: "Cost Savings", delay: 1 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col bg-lvt-900 grid-bg overflow-hidden">
      {/* Top-right ambient glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-electric/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-cyan-brand/4 blur-[100px] pointer-events-none" />

      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 lg:px-8 pt-32 pb-20 flex flex-col lg:flex-row items-center gap-16">
        {/* LEFT: Content */}
        <motion.div
          className="flex-1 max-w-2xl"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.2em] uppercase text-cyan-brand mb-6">
              <span className="w-6 h-px bg-cyan-brand" />
              Enterprise Digital Consulting · Since 2009
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-[clamp(52px,8vw,96px)] leading-[0.92] tracking-tight text-lvt-50 uppercase mb-6"
          >
            Transform
            <br />
            <span className="text-gradient">Data Into</span>
            <br />
            Decisions.
          </motion.h1>

          {/* Sub copy */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-sans text-lg text-lvt-200 leading-relaxed max-w-xl mb-10"
          >
            LVT Labs partners with enterprises to eliminate data silos, accelerate digital transformation, and convert raw information into measurable competitive advantage.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16"
          >
            <Link
              href="#contact"
              className="group flex items-center gap-2 px-7 py-3.5 bg-electric text-white font-sans font-semibold text-sm rounded hover:bg-electric-light transition-all min-h-[44px]"
            >
              Start a Conversation
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <Link
              href="#case-studies"
              className="flex items-center gap-2 px-7 py-3.5 border border-lvt-600 text-lvt-100 font-sans font-medium text-sm rounded hover:border-lvt-400 hover:text-lvt-50 transition-all min-h-[44px]"
            >
              View Our Work
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6 border-t border-lvt-700 pt-8"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} transition={{ duration: 0.5 }}>
                <div className="font-display font-black text-3xl text-electric mb-1 leading-none">
                  {stat.value}
                </div>
                <div className="font-sans text-xs text-lvt-200 uppercase tracking-wide leading-tight">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT: Visual — Data Network Graph */}
        <div className="flex-shrink-0 hidden lg:flex items-center justify-center relative w-[500px] h-[500px]">
          {/* Ambient glow behind hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-electric/10 blur-[80px] pointer-events-none" />

          {/* SVG: connection lines + animated data packets */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Lines from center (250,250) to each node */}
            <line x1="250" y1="250" x2="388" y2="88" stroke="#2563EB" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="8 5">
              <animate attributeName="stroke-dashoffset" from="0" to="-13" dur="1.6s" repeatCount="indefinite" />
            </line>
            <line x1="250" y1="250" x2="450" y2="258" stroke="#2563EB" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="8 5">
              <animate attributeName="stroke-dashoffset" from="0" to="-13" dur="2s" repeatCount="indefinite" />
            </line>
            <line x1="250" y1="250" x2="352" y2="415" stroke="#06B6D4" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="8 5">
              <animate attributeName="stroke-dashoffset" from="0" to="-13" dur="1.9s" repeatCount="indefinite" />
            </line>
            <line x1="250" y1="250" x2="62" y2="315" stroke="#06B6D4" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="8 5">
              <animate attributeName="stroke-dashoffset" from="0" to="-13" dur="2.3s" repeatCount="indefinite" />
            </line>
            <line x1="250" y1="250" x2="118" y2="122" stroke="#2563EB" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 8">
              <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="2.8s" repeatCount="indefinite" />
            </line>
            {/* Faint reference circles */}
            <circle cx="250" cy="250" r="168" stroke="#2563EB" strokeOpacity="0.07" strokeWidth="1" />
            <circle cx="250" cy="250" r="98" stroke="#2563EB" strokeOpacity="0.11" strokeWidth="1" strokeDasharray="3 10" />
            {/* Node endpoint dots */}
            <circle cx="388" cy="88" r="4" fill="#2563EB" fillOpacity="0.55" />
            <circle cx="450" cy="258" r="4" fill="#2563EB" fillOpacity="0.55" />
            <circle cx="352" cy="415" r="4" fill="#06B6D4" fillOpacity="0.55" />
            <circle cx="62" cy="315" r="4" fill="#06B6D4" fillOpacity="0.55" />
            <circle cx="118" cy="122" r="3" fill="#2563EB" fillOpacity="0.3" />
            {/* Animated data packets flowing outward */}
            <circle r="2.5" fill="#2563EB" opacity="0.95">
              <animateMotion path="M250,250 L388,88" dur="1.6s" repeatCount="indefinite" />
            </circle>
            <circle r="2.5" fill="#2563EB" opacity="0.95">
              <animateMotion path="M250,250 L450,258" dur="2s" repeatCount="indefinite" begin="0.7s" />
            </circle>
            <circle r="2.5" fill="#06B6D4" opacity="0.95">
              <animateMotion path="M250,250 L352,415" dur="1.9s" repeatCount="indefinite" begin="0.3s" />
            </circle>
            <circle r="2.5" fill="#06B6D4" opacity="0.95">
              <animateMotion path="M250,250 L62,315" dur="2.3s" repeatCount="indefinite" begin="1.1s" />
            </circle>
          </svg>

          {/* Center hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative w-[88px] h-[88px] flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-electric/20 animate-pulse" style={{ animationDuration: "3s" }} />
              <div className="absolute inset-[8px] rounded-full bg-electric/10 border border-electric/40" />
              <div className="absolute inset-[22px] rounded-full bg-electric/25 border border-electric/70" />
              <div className="absolute inset-[34px] rounded-full bg-electric shadow-[0_0_28px_#2563EB,0_0_56px_#2563EB55]" />
            </div>
          </div>

          {/* Metric chips at node positions */}
          <div className="absolute top-[10%] right-[4%] animate-float">
            <div className="bg-lvt-800/90 backdrop-blur-sm border border-electric/30 rounded-xl px-4 py-3 shadow-[0_0_20px_#2563EB18]">
              <div className="font-display font-black text-xl text-electric leading-none mb-1">+34%</div>
              <div className="font-sans text-xs text-lvt-200">Revenue Growth</div>
            </div>
          </div>

          <div className="absolute top-[47%] right-[-3%] -translate-y-1/2 animate-float-slow">
            <div className="bg-lvt-800/90 backdrop-blur-sm border border-electric/30 rounded-xl px-4 py-3 shadow-[0_0_20px_#2563EB18]">
              <div className="font-display font-black text-xl text-electric leading-none mb-1">60%</div>
              <div className="font-sans text-xs text-lvt-200">Faster Decisions</div>
            </div>
          </div>

          <div className="absolute bottom-[12%] right-[15%] animate-float-slower">
            <div className="bg-lvt-800/90 backdrop-blur-sm border border-cyan-brand/30 rounded-xl px-4 py-3 shadow-[0_0_20px_#06B6D418]">
              <div className="font-display font-black text-xl text-cyan-brand leading-none mb-1">$120M</div>
              <div className="font-sans text-xs text-lvt-200">Cost Savings</div>
            </div>
          </div>

          <div className="absolute top-[57%] left-[-4%] animate-float">
            <div className="bg-lvt-800/90 backdrop-blur-sm border border-cyan-brand/30 rounded-xl px-4 py-3 shadow-[0_0_20px_#06B6D418]">
              <div className="font-display font-black text-xl text-cyan-brand leading-none mb-1">200+</div>
              <div className="font-sans text-xs text-lvt-200">Enterprises</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="relative z-10 flex justify-center pb-10"
      >
        <a href="#insights" className="flex flex-col items-center gap-1.5 text-lvt-200 hover:text-lvt-50 transition-colors">
          <span className="font-sans text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} className="animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}
