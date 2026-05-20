"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-lvt-950 py-24 lg:py-32 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-electric/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14"
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-sans tracking-[0.2em] uppercase text-cyan-brand mb-4"
          >
            <span className="w-5 h-px bg-cyan-brand" />
            04 — Let's Talk
          </motion.span>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="font-heading font-bold text-[clamp(36px,6vw,64px)] text-lvt-50 leading-tight mb-4"
          >
            Ready to
            <br />
            <span className="text-gradient">Transform?</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="font-sans text-lvt-200 text-lg max-w-xl leading-relaxed"
          >
            Tell us about your organization's data challenges. We'll respond within one business day.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="bg-lvt-800 border border-electric/30 rounded-xl p-10 flex flex-col items-center justify-center text-center h-full min-h-[360px]">
                <div className="w-14 h-14 rounded-full bg-electric/10 border border-electric/30 flex items-center justify-center mb-5">
                  <Send size={22} className="text-electric" />
                </div>
                <h3 className="font-heading font-bold text-xl text-lvt-50 mb-3">Message Received</h3>
                <p className="font-sans text-sm text-lvt-200 max-w-sm leading-relaxed">
                  Thanks for reaching out. A member of our team will be in touch within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-sans tracking-widest uppercase text-lvt-200">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Smith"
                      className="bg-lvt-800 border border-lvt-600 rounded-lg px-4 py-3 font-sans text-sm text-lvt-50 placeholder:text-lvt-500 focus:outline-none focus:border-electric transition-colors min-h-[44px]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-sans tracking-widest uppercase text-lvt-200">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      required
                      placeholder="Acme Corp"
                      className="bg-lvt-800 border border-lvt-600 rounded-lg px-4 py-3 font-sans text-sm text-lvt-50 placeholder:text-lvt-500 focus:outline-none focus:border-electric transition-colors min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-sans tracking-widest uppercase text-lvt-300">
                    Work Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@company.com"
                    className="bg-lvt-800 border border-lvt-600 rounded-lg px-4 py-3 font-sans text-sm text-lvt-50 placeholder:text-lvt-500 focus:outline-none focus:border-electric transition-colors min-h-[44px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-sans tracking-widest uppercase text-lvt-300">
                    How can we help?
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Describe your data challenges, transformation goals, or the project you have in mind..."
                    className="bg-lvt-800 border border-lvt-600 rounded-lg px-4 py-3 font-sans text-sm text-lvt-50 placeholder:text-lvt-500 focus:outline-none focus:border-electric transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex items-center justify-center gap-2 w-full sm:w-auto sm:self-start px-8 py-3.5 bg-electric text-white font-sans font-semibold text-sm rounded hover:bg-electric-light transition-all min-h-[44px]"
                >
                  Send Message
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div className="bg-lvt-800 border border-lvt-700 rounded-xl p-8 flex flex-col gap-7">
              <div>
                <h4 className="font-heading font-semibold text-base text-lvt-50 mb-5">
                  Contact Information
                </h4>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-electric/10 border border-electric/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Mail size={15} className="text-electric" />
                    </div>
                    <div>
                      <div className="text-xs font-sans tracking-widest uppercase text-lvt-200 mb-0.5">Email</div>
                      <a href="mailto:hello@lvtlabs.com" className="text-sm font-sans text-lvt-100 hover:text-electric transition-colors">
                        hello@lvtlabs.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-electric/10 border border-electric/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Phone size={15} className="text-electric" />
                    </div>
                    <div>
                      <div className="text-xs font-sans tracking-widest uppercase text-lvt-200 mb-0.5">Phone</div>
                      <a href="tel:+14045550100" className="text-sm font-sans text-lvt-100 hover:text-electric transition-colors">
                        +1 (404) 555-0100
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-electric/10 border border-electric/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin size={15} className="text-electric" />
                    </div>
                    <div>
                      <div className="text-xs font-sans tracking-widest uppercase text-lvt-200 mb-0.5">Headquarters</div>
                      <span className="text-sm font-sans text-lvt-100">
                        Atlanta, Georgia
                        <br />
                        United States
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-lvt-700 pt-7">
                <p className="text-xs font-sans text-lvt-200 leading-relaxed">
                  Typical response time:{" "}
                  <span className="text-electric font-medium">under 24 hours</span>
                </p>
              </div>
            </div>

            <div className="bg-lvt-800 border border-lvt-700 rounded-xl p-8">
              <p className="font-sans text-sm text-lvt-200 leading-relaxed mb-5">
                "LVT Labs doesn't just deliver projects — they become part of the team. The impact on our data infrastructure was immediate and lasting."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-electric/20 border border-electric/30 flex items-center justify-center">
                  <span className="font-display font-bold text-sm text-electric">RK</span>
                </div>
                <div>
                  <div className="text-xs font-sans font-semibold text-lvt-50">Robert Kim</div>
                  <div className="text-xs font-sans text-lvt-200">CTO, Fortune 500 Retailer</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
