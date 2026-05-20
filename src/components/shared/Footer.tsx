import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  "Data Strategy",
  "Digital Transformation",
  "Cloud Architecture",
  "AI & Machine Learning",
  "Analytics & BI",
  "Change Management",
];

const company = [
  { label: "About", href: "#about" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-lvt-950 border-t border-lvt-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-electric flex items-center justify-center">
                <span className="text-white text-xs font-display font-black">L</span>
              </div>
              <span className="font-display font-bold text-xl tracking-widest text-lvt-50 uppercase">
                LVT<span className="text-electric ml-1">LABS</span>
              </span>
            </div>
            <p className="text-lvt-200 font-sans text-sm leading-relaxed max-w-xs mb-6">
              Enterprise digital transformation and data strategy consulting. Founded 2009. Trusted by 200+ organizations worldwide.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded border border-lvt-600 flex items-center justify-center text-lvt-200 hover:text-electric hover:border-electric transition-colors font-display font-bold text-xs"
              >
                in
              </a>
              <a
                href="#"
                aria-label="X / Twitter"
                className="w-9 h-9 rounded border border-lvt-600 flex items-center justify-center text-lvt-200 hover:text-electric hover:border-electric transition-colors font-display font-bold text-xs"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lvt-50 font-heading font-semibold text-sm uppercase tracking-widest mb-5">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="#services"
                    className="text-lvt-200 font-sans text-sm hover:text-lvt-50 transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lvt-50 font-heading font-semibold text-sm uppercase tracking-widest mb-5">
              Company
            </h4>
            <ul className="space-y-2.5 mb-8">
              {company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-lvt-200 font-sans text-sm hover:text-lvt-50 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="#contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-sans font-medium border border-electric text-electric rounded hover:bg-electric hover:text-white transition-colors"
            >
              Start a Project
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-lvt-700 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-lvt-200 font-sans text-xs">
            © {new Date().getFullYear()} LVT Labs. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-lvt-200 font-sans text-xs hover:text-lvt-200 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-lvt-200 font-sans text-xs hover:text-lvt-200 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
