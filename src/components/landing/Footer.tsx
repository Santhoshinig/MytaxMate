import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const Footer = () => {
  const services = [
    { name: "Income Tax Filing", href: "/services/itr" },
    { name: "GST Filing", href: "/services/gst" },
    { name: "Expert Assisted", href: "/services/expert" },
    { name: "Mayon CRM", href: "/crm" },
  ];

  const tools = [
    { name: "Tax Calculator", href: "/tools/tax-calculator" },
    { name: "HRA Calculator", href: "/tools/hra-calculator" },
    { name: "Regime Comparison", href: "/tools/regime-comparison" },
  ];

  const company = [
    { name: "About Us", href: "/about" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact Us", href: "/contact" },
  ];

  const legal = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Refund Policy", href: "/refund" },
  ];

  return (
    <footer className="bg-[#0f172a] text-white overflow-hidden">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-16">
          {/* Brand Column */}
          <AnimatedSection animation="reveal-left" className="col-span-2 md:col-span-3 lg:col-span-2 space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <img src="/logo.png" alt="MyTaxSaver Logo" className="h-11 w-auto transition-transform group-hover:scale-105" />
              <span className="text-2xl font-black text-white tracking-normal">MyTaxSaver</span>
            </Link>
            <p className="text-slate-400 max-w-sm leading-relaxed font-medium text-base">
              Simplifying tax compliance with India's most trusted digital platform. Fast, secure, and expert-driven solutions for every taxpayer.
            </p>

            {/* Contact Info */}
            <div className="space-y-5 pt-4">
              <a href="tel:9150166247" className="flex items-center gap-4 text-slate-300 hover:text-white transition-all group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#2563eb] transition-all">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="font-bold text-lg">9150166247</span>
              </a>
              <a href="mailto:support@mytaxsaver.in" className="flex items-center gap-4 text-slate-300 hover:text-white transition-all group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#2563eb] transition-all">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="font-medium text-base">support@mytaxsaver.in</span>
              </a>
            </div>
          </AnimatedSection>

          {/* Services */}
          <AnimatedSection animation="reveal-up" delay={100} className="space-y-6">
            <h4 className="font-black text-slate-500 uppercase tracking-[0.2em] text-[11px]">Services</h4>
            <ul className="space-y-4">
              {services.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block text-base font-bold">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Tools */}
          <AnimatedSection animation="reveal-up" delay={200} className="space-y-6">
            <h4 className="font-black text-slate-500 uppercase tracking-[0.2em] text-[11px]">Tools</h4>
            <ul className="space-y-4">
              {tools.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block text-base font-bold">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Company & Legal Footer Sections Simplified */}
          <AnimatedSection animation="reveal-up" delay={300} className="space-y-6">
            <h4 className="font-black text-slate-500 uppercase tracking-[0.2em] text-[11px]">Company</h4>
            <ul className="space-y-4">
              {company.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block text-base font-bold">
                    {item.name}
                  </Link>
                </li>
              ))}
              {legal.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block text-base font-bold">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-sm text-slate-500 font-bold">
              © {new Date().getFullYear()} MyTaxSaver. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-8">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="text-slate-500 hover:text-white transition-all hover:scale-125">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
