"use client";

import { motion } from "framer-motion";
import {
  Database,
  Zap,
  Cloud,
  Cpu,
  BarChart3,
  Users,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Database,
    title: "Data Strategy & Architecture",
    description:
      "Design enterprise data foundations — from governance frameworks to modern lakehouse architectures — that scale with your business.",
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description:
      "End-to-end transformation programs that modernize legacy operations, digitize workflows, and embed technology at the core of your business.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description:
      "Cloud migration, multi-cloud optimization, and infrastructure modernization that reduce cost and improve reliability.",
  },
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    description:
      "From predictive models to generative AI integration — practical AI deployment that solves real enterprise problems.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Business Intelligence",
    description:
      "Turn raw data into actionable dashboards, self-serve reporting, and real-time intelligence for every level of your organization.",
  },
  {
    icon: Users,
    title: "Change Management",
    description:
      "Organizational readiness, training, and adoption programs that ensure your people and processes move in step with technology.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ServicesSection() {
  return (
    <section id="services" className="bg-lvt-800 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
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
              03 — Capabilities
            </motion.span>
            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-heading font-bold text-[clamp(32px,5vw,52px)] text-lvt-50 leading-tight"
            >
              End-to-End Digital
              <br />
              Transformation
            </motion.h2>
          </div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <Link
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-sans text-electric hover:text-electric-light transition-colors"
            >
              Discuss Your Needs
              <ArrowUpRight size={15} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                transition={{ duration: 0.55 }}
                className="card-hover group bg-lvt-900 border border-lvt-600 rounded-xl p-7 flex flex-col gap-5 cursor-pointer"
              >
                <div className="w-11 h-11 rounded-lg bg-electric/10 border border-electric/20 flex items-center justify-center group-hover:bg-electric/20 group-hover:border-electric/40 transition-colors flex-shrink-0">
                  <Icon size={20} className="text-electric" />
                </div>

                <div>
                  <h3 className="font-heading font-semibold text-base text-lvt-50 leading-snug mb-2.5 group-hover:text-electric transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-lvt-200 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-auto pt-4 border-t border-lvt-700 flex items-center justify-between">
                  <span className="text-xs font-sans text-lvt-200 group-hover:text-electric transition-colors tracking-wide">
                    Learn more
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-lvt-300 group-hover:text-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 p-8 md:p-10 bg-lvt-900 border border-lvt-600 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <h4 className="font-heading font-semibold text-xl text-lvt-50 mb-1.5">
              Don't see exactly what you need?
            </h4>
            <p className="font-sans text-sm text-lvt-200">
              We work as an extension of your team. Tell us your challenge — we'll tailor a solution.
            </p>
          </div>
          <Link
            href="#contact"
            className="flex-shrink-0 flex items-center gap-2 px-7 py-3 bg-electric text-white font-sans font-semibold text-sm rounded hover:bg-electric-light transition-colors min-h-[44px]"
          >
            Talk to an Expert
            <ArrowUpRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
