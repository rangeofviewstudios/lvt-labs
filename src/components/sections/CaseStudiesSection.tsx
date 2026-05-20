"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const cases = [
  {
    index: "01",
    industry: "Retail & E-Commerce",
    title: "Unified Customer Data Platform for Global Retail Chain",
    metric: "+34%",
    metricLabel: "Revenue Increase",
    description:
      "Consolidated fragmented customer data across 12 legacy systems into a real-time unified profile platform, enabling precise personalization and cross-channel attribution at scale.",
    tags: ["Data Architecture", "CDP", "Real-Time Analytics"],
  },
  {
    index: "02",
    industry: "Financial Services",
    title: "AI-Powered Risk Analytics for Regional Bank",
    metric: "60%",
    metricLabel: "Faster Decisions",
    description:
      "Deployed ML-driven credit risk scoring and fraud detection models that reduced manual review cycles by 60% while improving accuracy across $4B in annual loan originations.",
    tags: ["Machine Learning", "Risk Analytics", "Automation"],
  },
  {
    index: "03",
    industry: "Healthcare",
    title: "Digital Operations Transformation Across 40+ Facilities",
    metric: "$120M",
    metricLabel: "Cost Savings",
    description:
      "Streamlined clinical workflows, patient data management, and supply chain operations through an integrated digital operations layer built on a modern cloud-native stack.",
    tags: ["Cloud Migration", "Workflow Automation", "BI"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function CaseStudiesSection() {
  return (
    <section id="case-studies" className="bg-lvt-900 py-24 lg:py-32 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-electric/3 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <motion.span
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.2em] uppercase text-cyan-brand mb-4"
            >
              <span className="w-5 h-px bg-cyan-brand" />
              02 — Client Results
            </motion.span>
            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading font-bold text-[clamp(32px,5vw,52px)] text-lvt-50 leading-tight"
            >
              Measurable
              <br />
              Impact
            </motion.h2>
          </div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 text-sm font-sans text-electric hover:text-electric-light transition-colors"
            >
              Explore All Work
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Case study cards */}
        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col gap-5"
        >
          {cases.map((c) => (
            <motion.div
              key={c.index}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="card-hover group bg-lvt-800 border border-lvt-700 rounded-xl p-8 md:p-10 cursor-pointer"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                {/* Left: index + metric */}
                <div className="flex-shrink-0 flex lg:flex-col items-center lg:items-start gap-6 lg:gap-0 lg:w-44">
                  <span className="font-display font-black text-6xl text-lvt-500 leading-none lg:mb-8">
                    {c.index}
                  </span>
                  <div className="lg:mt-auto">
                    <div className="font-display font-black text-[clamp(36px,5vw,56px)] text-electric leading-none mb-1">
                      {c.metric}
                    </div>
                    <div className="font-sans text-xs text-lvt-200 uppercase tracking-wide">
                      {c.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Right: content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <span className="text-xs font-sans tracking-widest uppercase text-lvt-200 border border-lvt-600 px-3 py-1 rounded-sm w-fit">
                      {c.industry}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-lvt-300 group-hover:text-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                    />
                  </div>

                  <h3 className="font-heading font-bold text-xl md:text-2xl text-lvt-50 leading-snug mb-4 group-hover:text-electric transition-colors">
                    {c.title}
                  </h3>

                  <p className="font-sans text-sm text-lvt-200 leading-relaxed mb-6 max-w-2xl">
                    {c.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {c.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-sans text-lvt-200 bg-lvt-900 border border-lvt-700 px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
