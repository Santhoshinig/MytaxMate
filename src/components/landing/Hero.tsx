import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Star } from "lucide-react";
import { AuthModal } from "@/components/AuthModal";
import AnimatedSection from "@/components/AnimatedSection";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-10 w-96 h-96 bg-blue-50/50 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 -right-10 w-96 h-96 bg-purple-50/30 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 pt-12 md:pt-16 pb-12 relative flex flex-col min-h-[calc(100vh-80px)]">
        <div className="grid lg:grid-cols-2 gap-12 items-center flex-1">
          {/* Left Content */}
          <div className="space-y-6 lg:order-1 z-10 flex flex-col justify-center">



            <div className="space-y-3">
              <AnimatedSection animation="reveal-up" delay={100}>
                <h1 className="text-3xl md:text-4xl lg:text-[42px] font-black text-[#111827] mb-2 leading-[1.1] tracking-normal whitespace-nowrap">
                  Hire a Tax Expert
                </h1>
              </AnimatedSection>

              <AnimatedSection animation="reveal-up" delay={400}>
                <p className="text-sm md:text-base text-muted-foreground max-w-md leading-relaxed font-medium">
                  Experience seamless tax filing with India's most trusted compliance platform. Fast, accurate, and completely digital.
                </p>
              </AnimatedSection>
            </div>

            {/* CTA Cards Row */}
            <div className="grid sm:grid-cols-2 gap-6 mt-2 max-w-xl">
              {/* Card 1: Expert GST Filing */}
              <AnimatedSection animation="reveal-up" delay={500}>
                <div className="bg-white rounded-[32px] p-6 shadow-card border border-border/40 hover:border-primary/20 transition-all duration-300 card-hover text-left flex flex-col h-full ring-1 ring-black/[0.01]">
                  <div className="w-10 h-10 bg-[#fff7ed] rounded-xl flex items-center justify-center mb-4 shadow-inner">
                    <img src="https://cdn-icons-png.flaticon.com/512/2910/2910791.png" alt="GST" className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-black text-[#111827] mb-1 tracking-tight">Expert GST Filing</h3>
                  <p className="text-[13px] text-muted-foreground font-medium mb-6 leading-relaxed">
                    GST filing starts at Rs 199*
                  </p>
                  <AuthModal defaultTab="signup">
                    <Button className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-black h-11 rounded-xl text-[13px] shadow-lg shadow-blue-500/20 uppercase tracking-wide mt-auto">
                      Hire Now
                    </Button>
                  </AuthModal>
                </div>
              </AnimatedSection>

              {/* Card 2: Mayon CRM */}
              <AnimatedSection animation="reveal-up" delay={700}>
                <div className="bg-white rounded-[32px] p-6 shadow-card border border-border/40 hover:border-primary/20 transition-all duration-300 card-hover text-left flex flex-col h-full ring-1 ring-black/[0.01]">
                  <div className="w-10 h-10 bg-[#eff6ff] rounded-xl flex items-center justify-center mb-4 shadow-inner">
                    <img src="https://cdn-icons-png.flaticon.com/512/3135/3135679.png" alt="CRM" className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-black text-[#111827] mb-1 tracking-tight">Mayon CRM</h3>
                  <p className="text-[13px] text-muted-foreground font-medium mb-6 leading-relaxed">
                    For registered users
                  </p>
                  <AuthModal defaultTab="signup">
                    <Button className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-black h-11 rounded-xl text-[13px] shadow-lg shadow-blue-500/20 uppercase tracking-wide mt-auto">
                      Book Now
                    </Button>
                  </AuthModal>
                </div>
              </AnimatedSection>
            </div>
          </div>

          {/* Right Content - Image with Mask */}
          <AnimatedSection animation="scale-in" delay={200} className="relative flex justify-center lg:justify-end order-1 lg:order-2 mb-6 lg:mb-0">
            {/* Pill-shaped Container for Image */}
            <div className="relative z-10 w-full max-w-[350px] md:max-w-[450px] lg:max-w-[550px]">
              <div className="relative overflow-hidden aspect-[4/3] rounded-[80px] md:rounded-[120px] shadow-2xl border-[8px] border-white group">
                <img
                  src="/hero-girl.jpg"
                  alt="Happy Taxpayer"
                  className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                />
              </div>

              {/* Floating Refund Card */}
              <div className="absolute top-1/2 -left-8 -translate-y-1/2 bg-white p-6 rounded-[28px] shadow-elevated border border-white/60 hidden sm:block animate-float z-20">
                <div className="text-center">
                  <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-[0.2em] mb-2">Total Refund</p>
                  <p className="text-[36px] font-black text-[#2563eb] leading-none mb-3">₹88,906</p>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#16a34a] bg-[#f0fdf4] px-4 py-1.5 rounded-full w-fit mx-auto font-black uppercase tracking-tight border border-green-100/50">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Auto deductions
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Stats / Trust Bar */}
        <AnimatedSection animation="reveal-up" delay={900} className="mt-8 pt-8 border-t border-slate-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center md:text-left">
            <div className="space-y-2">
              <p className="text-[12px] font-medium text-slate-500">We are now live for ITR filing on</p>
              <div className="flex items-center justify-center md:justify-start gap-4 grayscale opacity-70">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c9/Microsoft_Office_Teams_%282018%E2%80%93present%29.svg" alt="Teams" className="h-5 w-5" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="h-5 w-5" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg" alt="Slack" className="h-5 w-5" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center md:justify-start gap-1">
                <Star className="h-5 w-5 fill-[#1e293b] text-[#1e293b]" />
                <span className="text-2xl font-black text-[#1e293b] tracking-normal">4.9/5</span>
              </div>
              <p className="text-[12px] font-medium text-slate-500 uppercase tracking-normal">45K+ Reviews</p>
            </div>

            <div className="space-y-1">
              <span className="text-2xl font-black text-[#1e293b] tracking-normal">₹1,050 Cr+</span>
              <p className="text-[12px] font-medium text-slate-500 uppercase tracking-normal">Refunds delivered last year</p>
            </div>

            <div className="space-y-1">
              <span className="text-2xl font-black text-[#1e293b] tracking-normal">7.5 M+</span>
              <p className="text-[12px] font-medium text-slate-500 uppercase tracking-normal">Users Trust Us</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Hero;
