import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AuthModal } from "@/components/AuthModal";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const services = [
    { name: "Income Tax Filing", href: "/services/itr" },
    { name: "GST Filing", href: "/services/gst" },
    { name: "Expert Assisted", href: "/services/expert" },
    { name: "CRM", href: "/crm" },
  ];

  const tools = [
    { name: "Tax Calculator", href: "/tools/tax-calculator" },
    { name: "HRA Calculator", href: "/tools/hra-calculator" },
    { name: "Old vs New Regime", href: "/tools/regime-comparison" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img src="/logo.png" alt="MyTaxSaver Logo" className="h-8 w-auto transition-transform group-hover:scale-105" />
            <div className="hidden sm:block">
              <span className="text-lg font-black text-[#111827] tracking-normal">MyTaxSaver</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1 font-bold text-[13px] text-slate-600 hover:text-primary h-9">
                  Services <ChevronDown className="h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52 p-1.5 rounded-xl shadow-xl border-border/40">
                {services.map((service) => (
                  <DropdownMenuItem key={service.name} asChild className="rounded-lg cursor-pointer py-2 px-3 font-bold text-[13px]">
                    <Link to={service.href}>{service.name}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1 font-bold text-[13px] text-slate-600 hover:text-primary h-9">
                  Tools <ChevronDown className="h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52 p-1.5 rounded-xl shadow-xl border-border/40">
                {tools.map((tool) => (
                  <DropdownMenuItem key={tool.name} asChild className="rounded-lg cursor-pointer py-2 px-3 font-bold text-[13px]">
                    <Link to={tool.href}>{tool.name}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" asChild className="font-bold text-[13px] text-slate-600 hover:text-primary h-9">
              <Link to="/pricing">Pricing</Link>
            </Button>
            <Button variant="ghost" asChild className="font-bold text-[13px] text-slate-600 hover:text-primary h-9">
              <Link to="/about">About</Link>
            </Button>
            <Button variant="ghost" asChild className="font-bold text-[13px] text-slate-600 hover:text-primary h-9">
              <Link to="/contact">Contact</Link>
            </Button>
          </div>

          {/* CTA + Contact */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href="tel:9150166247"
              className="flex items-center gap-1.5 text-[13px] font-bold text-slate-500 hover:text-primary transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>9150166247</span>
            </a>
            <div className="flex items-center gap-2">
              <AuthModal defaultTab="login">
                <Button variant="ghost" className="font-bold text-slate-900 px-4 h-9 text-[13px] hover:bg-slate-100 rounded-lg">Login</Button>
              </AuthModal>
              <AuthModal defaultTab="signup">
                <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold px-4 h-9 text-[13px] rounded-lg shadow-sm">Get Started</Button>
              </AuthModal>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden h-10 w-10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-border py-4 animate-fade-in bg-white rounded-b-2xl shadow-xl">
            <div className="flex flex-col gap-1">
              <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Services</p>
              {services.map((service) => (
                <Link
                  key={service.name}
                  to={service.href}
                  className="px-6 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {service.name}
                </Link>
              ))}

              <p className="px-4 pt-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Tools</p>
              {tools.map((tool) => (
                <Link
                  key={tool.name}
                  to={tool.href}
                  className="px-6 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {tool.name}
                </Link>
              ))}

              <Link
                to="/contact"
                className="px-6 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-all"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>

              <div className="border-t border-border mt-4 pt-4 px-6 flex flex-col gap-3">
                <a
                  href="tel:9150166247"
                  className="flex items-center gap-2 text-sm font-black text-[#2563eb]"
                >
                  <Phone className="h-4 w-4" />
                  <span>9150166247</span>
                </a>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <AuthModal defaultTab="login">
                    <Button variant="outline" className="w-full h-10 rounded-lg font-bold text-sm border-slate-200">Login</Button>
                  </AuthModal>
                  <AuthModal defaultTab="signup">
                    <Button className="w-full h-10 rounded-lg font-bold text-sm bg-[#2563eb]">Join Now</Button>
                  </AuthModal>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
