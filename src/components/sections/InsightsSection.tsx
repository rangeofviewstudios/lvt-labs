"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";

const insights = [
  {
    category: "Digital Transformation",
    title: "AI Integration Strategies for Enterprise Data Teams in 2025",
    excerpt:
      "How forward-looking enterprises are embedding AI capabilities into existing data pipelines without full-stack replacement — and the frameworks that make it work.",
    date: "Jan 2025",
    readTime: "8 min read",
    tag: "FEATURED",
  },
  {
    category: "Data Strategy",
    title: "Breaking Down Data Silos in Legacy Banking Infrastructure",
    excerpt:
      "A tactical guide to unifying fragmented customer data across core banking systems, CRMs, and third-party feeds — without disrupting operations.",
    date: "Dec 2024",
    readTime: "6 min read",
    tag: null,
  },
  {
    category: "Analytics",
    title: "Customer Intelligence in a Privacy-First World",
    excerpt:
      "Navigating GDPR, CCPA, and emerging data regulations while still delivering the personalized experiences enterprises need to stay competitive.",
    date: "Nov 2024",
    readTime: "5 min read",
    tag: null,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function InsightsSection() {
  return (
    <section id="insights" className="bg-lvt-800 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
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
              01 — Industry Intelligence
            </motion.span>
            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading font-bold text-[clamp(32px,5vw,52px)] text-lvt-50 leading-tight"
            >
              Staying Ahead
              <br />
              of the Curve
            </motion.h2>
          </div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 text-sm font-sans text-electric hover:text-electric-light transition-colors"
            >
              View All Insights
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {insights.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="card-hover group bg-lvt-900 border border-lvt-600 rounded-xl p-7 flex flex-col cursor-pointer"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-sans tracking-widest uppercase text-electric border border-electric/30 px-2.5 py-1 rounded-sm">
                  {item.category}
                </span>
                {item.tag && (
                  <span className="text-xs font-sans tracking-widest uppercase text-cyan-brand">
                    {item.tag}
                  </span>
                )}
              </div>

              <h3 className="font-heading font-semibold text-lg text-lvt-50 leading-snug mb-4 group-hover:text-electric transition-colors flex-1">
                {item.title}
              </h3>

              <p className="text-sm font-sans text-lvt-200 leading-relaxed mb-6">
                {item.excerpt}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-lvt-700">
                <div className="flex items-center gap-3 text-xs font-sans text-lvt-200">
                  <span>{item.date}</span>
                  <span className="w-1 h-1 rounded-full bg-lvt-500" />
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {item.readTime}
                  </span>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-lvt-300 group-hover:text-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
