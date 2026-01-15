import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Zap,
  Clock,
  HeadphonesIcon,
  Calculator,
  FileCheck,
  TrendingUp,
  Lock
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "100% Secure",
      description: "Protected with bank-grade security measure.",
    },
    {
      icon: Zap,
      title: "Quick Processing",
      description: "File your returns in minutes digitally.",
    },
    {
      icon: Calculator,
      title: "Accurate Logic",
      description: "AI-powered calculations for deductions.",
    },
    {
      icon: HeadphonesIcon,
      title: "Expert Support",
      description: "Help from certified CAs when needed.",
    },
    {
      icon: Clock,
      title: "Real-time Tracking",
      description: "Track your filing status in real-time.",
    },
    {
      icon: FileCheck,
      title: "All Forms",
      description: "From ITR-1 to ITR-7, we support all forms.",
    },
    {
      icon: TrendingUp,
      title: "Optimization",
      description: "Smart suggestions to save more legally.",
    },
    {
      icon: Lock,
      title: "Govt Compliant",
      description: "Fully compliant with IT regulations.",
    },
  ];

  return (
    <section className="py-12 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="reveal-up" className="text-center max-w-3xl mx-auto mb-10">
          <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5 px-4 py-1 text-[10px] font-black uppercase tracking-widest">Why Choose Us</Badge>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 mb-3 uppercase">
            The Smart Way to File
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-medium">
            Join thousands who trust MyTaxSaver for their tax needs.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, index) => (
            <AnimatedSection
              key={feature.title}
              animation="scale-in"
              delay={index * 100}
              threshold={0.1}
            >
              <div
                className="group p-5 rounded-2xl bg-card border border-border/40 hover:border-primary/40 hover:shadow-md transition-all duration-300 card-hover h-full"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/5 text-primary flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110 shadow-inner">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-black text-[#111827] mb-1.5 transition-colors group-hover:text-primary uppercase tracking-normal">{feature.title}</h3>
                <p className="text-xs text-muted-foreground font-medium leading-relaxed">{feature.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
