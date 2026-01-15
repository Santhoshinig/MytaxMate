import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Receipt, Users, LayoutDashboard, ArrowRight, Sparkles } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const ServiceCards = () => {
  const services = [
    {
      icon: Receipt,
      title: "GST Filing",
      description: "Complete GST return filing made simple. GSTR-1, GSTR-3B & more.",
      price: "₹199",
      priceLabel: "Starts @",
      badge: "Most Popular",
      badgeVariant: "default" as const,
      href: "/services/gst",
      features: ["Nil Filing", "Monthly GSTR", "Quarterly GSTR", "Annual Plan"],
    },
    {
      icon: LayoutDashboard,
      title: "Mayon CRM",
      description: "Free client management system for firms and consultants.",
      price: "FREE",
      priceLabel: "",
      badge: "Free Forever",
      badgeVariant: "secondary" as const,
      href: "/crm",
      features: ["Unlimited Clients", "Storage", "Reminders", "Collaboration"],
      highlight: true,
    },
    {
      icon: FileText,
      title: "Income Tax",
      description: "Self-file your ITR with our easy step-by-step process.",
      price: "₹499",
      priceLabel: "Starts @",
      badge: null,
      badgeVariant: "default" as const,
      href: "/services/itr",
      features: ["All ITR Forms", "Calculations", "Comparison", "PDF Download"],
    },
    {
      icon: Users,
      title: "Expert Help",
      description: "Get personalized help from our certified tax experts.",
      price: "₹499",
      priceLabel: "Starts @",
      badge: "Premium",
      badgeVariant: "outline" as const,
      href: "/services/expert",
      features: ["Dedicated CA", "Priority", "Tax Planning", "Audit Support"],
    },
  ];

  return (
    <section className="pt-8 pb-10 md:pt-12 md:pb-14 bg-muted/30 overflow-hidden text-center">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="reveal-up" className="max-w-3xl mx-auto mb-10">
          <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5 px-4 py-1 text-[10px] font-black uppercase tracking-widest">Our Services</Badge>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 mb-3 uppercase">
            Everything for Tax Compliance
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-medium">
            From GST filing to tax planning, covered with affordable services.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <AnimatedSection
              key={service.title}
              animation="bounce-in-down"
              delay={index * 150}
              threshold={0.1}
            >
              <Card
                className={`group relative overflow-hidden transition-all duration-500 card-hover border-border/40 rounded-[28px] h-full flex flex-col text-left ${service.highlight ? "ring-2 ring-primary/10 shadow-md" : ""}`}
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.title.includes("GST") ? "from-blue-400 to-blue-600" :
                  service.title.includes("CRM") ? "from-primary to-purple-600" :
                    service.title.includes("Income") ? "from-orange-400 to-orange-600" :
                      "from-green-400 to-green-600"
                  }`} />

                {service.badge && (
                  <div className="absolute top-4 right-4">
                    <Badge variant={service.badgeVariant} className={`text-[9px] font-black uppercase tracking-tight px-2 h-5 flex items-center ${service.highlight ? "bg-primary text-primary-foreground" : ""}`}>
                      {service.highlight && <Sparkles className="h-2.5 w-2.5 mr-1" />}
                      {service.badge}
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-3 pt-6 px-6">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 transition-transform group-hover:scale-110 duration-300 ${service.highlight
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/5 text-primary"
                    }`}>
                    <service.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base font-black transition-colors group-hover:text-primary uppercase tracking-normal leading-tight">{service.title}</CardTitle>
                  <CardDescription className="text-xs font-medium leading-relaxed">{service.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 p-6 pt-0 flex-1 flex flex-col">
                  <div className="flex items-baseline gap-1 mt-1">
                    {service.priceLabel && (
                      <span className="text-[9px] text-muted-foreground font-black uppercase tracking-normal">{service.priceLabel}</span>
                    )}
                    <span className={`text-2xl font-black tracking-tight transition-transform duration-500 group-hover:scale-105 inline-block ${service.highlight ? "text-primary" : "text-foreground"}`}>
                      {service.price}
                    </span>
                    {service.price !== "FREE" && <span className="text-sm font-bold text-muted-foreground">*</span>}
                  </div>

                  <ul className="space-y-1.5 flex-1">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-[12px] font-bold text-muted-foreground/80 transition-all group-hover:translate-x-1">
                        <div className="h-1 w-1 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="w-full mt-4 gap-2 h-9 rounded-lg font-black shadow-sm text-[12px] uppercase tracking-wide"
                    variant={service.highlight ? "default" : "outline"}
                    asChild
                  >
                    <Link to={service.href}>
                      {service.highlight ? "Get Started" : "Learn More"}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
