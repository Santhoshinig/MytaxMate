import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/AuthModal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import AnimatedSection from "@/components/AnimatedSection";
import {
    LayoutDashboard,
    Users,
    TrendingUp,
    Bell,
    ShieldCheck,
    Smartphone,
    Star,
    ArrowRight,
    Gift,
    Briefcase
} from "lucide-react";

const CRM = () => {
    return (
        <PageLayout title="">
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl overflow-hidden">

                {/* Header Section */}
                <AnimatedSection animation="reveal-up" className="mb-8">
                    <div className="flex flex-col md:flex-row gap-4 md:items-end justify-between mb-4">
                        <div>
                            <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest">Business Growth Tool</Badge>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 uppercase">
                                Mayon CRM
                            </h1>
                        </div>
                        <div className="flex flex-col items-center md:items-end pb-3">
                            <div className="text-[10px] text-muted-foreground font-black mb-1 uppercase tracking-widest leading-none">For Registered Users</div>
                            <div className="text-3xl md:text-4xl font-black text-green-600 flex items-center gap-2">
                                FREE<span className="text-base text-muted-foreground font-normal">*</span></div>
                        </div>
                    </div>
                </AnimatedSection>

                <div className="grid lg:grid-cols-3 gap-8 md:gap-10">

                    {/* Left Column - Main Content (2/3 width) */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Overview Card */}
                        <AnimatedSection animation="reveal-left" delay={100}>
                            <Card className="border-border/40 shadow-card hover:shadow-elevated transition-all duration-500 rounded-[32px] relative overflow-hidden card-glow-hover group">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-bl-full group-hover:bg-primary/10 transition-all duration-700 blur-xl" />

                                <CardContent className="p-7 md:p-9 relative z-10">
                                    <h2 className="text-lg md:text-xl font-black mb-4 text-[#111827] uppercase tracking-normal">Smart & Easy Business Management</h2>
                                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 font-medium">
                                        Mayon CRM is designed to help businesses manage leads, customers, follow-ups, and sales in one place.
                                        Everything you need to streamline your operations and grow your business, available exclusively for MyTaxSaver users.
                                    </p>

                                    <div className="grid sm:grid-cols-2 gap-3.5">
                                        {[
                                            "No Setup Cost",
                                            "No Subscription Fee",
                                            "Role-Based Access",
                                            "Secure Cloud Storage"
                                        ].map((feature, i) => (
                                            <div key={i} className="flex items-center gap-3.5 bg-primary/5 p-3.5 rounded-2xl border border-primary/10 transition-all hover:bg-primary/10 group cursor-default">
                                                <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all shadow-inner">
                                                    <Gift className="w-4 h-4 text-purple-600 group-hover:text-white" />
                                                </div>
                                                <span className="font-bold text-[13px] text-[#111827] uppercase tracking-normal">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        {/* Detailed Features Grid */}
                        <div>
                            <AnimatedSection animation="reveal-up">
                                <h3 className="text-lg md:text-xl font-black mb-6 text-[#111827] uppercase tracking-normal">Key Features of Mayon CRM</h3>
                            </AnimatedSection>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {[
                                    { title: "Lead Management", desc: "Centralized tracking for all your potential clients.", icon: Users },
                                    { title: "Client History", desc: "Track interactions, notes & history in one dashboard.", icon: LayoutDashboard },
                                    { title: "Sales Pipeline", desc: "Visualize your sales process and status tracking.", icon: TrendingUp },
                                    { title: "Task Reminders", desc: "Automated follow-ups so you never miss a deal.", icon: Bell },
                                    { title: "Secure Access", desc: "Cloud-based access with enterprise-grade security.", icon: ShieldCheck },
                                    { title: "User Friendly", desc: "Simple interface designed for non-tech users.", icon: Smartphone }
                                ].map((item, i) => (
                                    <AnimatedSection key={i} animation="scale-in" delay={i * 50}>
                                        <Card className="border-border/40 hover:border-primary/40 transition-all duration-500 card-hover card-glow-hover rounded-[24px] h-full shadow-sm">
                                            <CardContent className="p-5">
                                                <div className="flex items-start gap-3.5">
                                                    <div className="bg-primary/5 p-2.5 rounded-xl group-hover:bg-primary transition-colors flex-shrink-0 shadow-inner">
                                                        <item.icon className="w-4.5 h-4.5 text-primary" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-black text-[#111827] text-[14px] mb-1 leading-tight uppercase tracking-normal">{item.title}</h4>
                                                        <p className="text-[11px] text-muted-foreground font-bold leading-relaxed">{item.desc}</p>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </AnimatedSection>
                                ))}
                            </div>
                        </div>

                        {/* Steps Section */}
                        <AnimatedSection animation="reveal-up">
                            <div className="bg-slate-50 rounded-[40px] p-7 md:p-9 border border-border/40 shadow-inner">
                                <h3 className="text-lg md:text-xl font-black mb-8 text-center text-[#111827] uppercase tracking-normal">How to Get Free Access?</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative">
                                    <div className="hidden sm:block absolute top-8 left-0 w-full h-0.5 bg-border/20 -z-0" />
                                    {[
                                        "Register on MyTaxSaver",
                                        "Complete Profile",
                                        "Get FREE Access",
                                        "Start Managing"
                                    ].map((step, i) => (
                                        <div key={i} className="text-center bg-white p-4 rounded-[24px] shadow-sm border border-border/40 relative z-10 transition-transform hover:-translate-y-2 duration-300">
                                            <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-black mx-auto mb-3 shadow-lg text-xs">
                                                {i + 1}
                                            </div>
                                            <p className="text-[10px] font-black text-[#111827] leading-tight uppercase tracking-normal">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                        {/* Who Can Use */}
                        <div>
                            <AnimatedSection animation="reveal-up">
                                <h3 className="text-lg md:text-xl font-black mb-5 text-[#111827] uppercase tracking-normal">Who Is This For?</h3>
                            </AnimatedSection>
                            <div className="flex flex-wrap gap-2.5">
                                {[
                                    "Small Business Owners",
                                    "Freelancers",
                                    "Service Providers",
                                    "Consultants",
                                    "Startups"
                                ].map((tag, i) => (
                                    <AnimatedSection key={i} animation="scale-in" delay={i * 100}>
                                        <span className="flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-2xl text-[11px] font-black border border-border/40 shadow-sm transition-all hover:scale-110 hover:shadow-md cursor-default uppercase tracking-tight">
                                            <Briefcase className="w-4 h-4 text-primary" />
                                            {tag}
                                        </span>
                                    </AnimatedSection>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Column - Sticky Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6 md:space-y-8">

                            {/* Action Card */}
                            <AnimatedSection animation="reveal-right" delay={300}>
                                <Card className="border-primary border-2 shadow-elevated relative overflow-hidden rounded-[32px] group">
                                    <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-green-500 to-primary" />
                                    <CardContent className="p-7">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="bg-green-50 p-3 rounded-2xl shadow-inner group-hover:scale-110 transition-transform">
                                                <Gift className="w-6 h-6 text-green-600" />
                                            </div>
                                            <div>
                                                <h3 className="font-black text-lg text-[#111827] leading-none mb-1 uppercase tracking-normal">Claim Offer</h3>
                                                <Badge className="bg-green-100 text-green-700 font-black border-none px-2 py-0.5 text-[9px] uppercase tracking-widest">FREE ACCESS</Badge>
                                            </div>
                                        </div>

                                        <p className="text-[12px] font-medium text-muted-foreground mb-6 leading-relaxed">
                                            Manage leads, track customers, and grow your business with one smart solution.
                                        </p>

                                        <div className="space-y-3.5 mb-7 text-xs font-bold italic">
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground uppercase tracking-widest">Setup Cost</span>
                                                <span className="font-black text-green-600 text-base">₹0</span>
                                            </div>
                                            <Separator className="bg-border/40" />
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground uppercase tracking-widest">Monthly Fee</span>
                                                <span className="font-black text-green-600 text-sm uppercase tracking-widest">FREE</span>
                                            </div>
                                        </div>

                                        <AuthModal defaultTab="signup">
                                            <Button className="w-full h-11 text-base font-black shadow-xl hover:shadow-2xl transition-all duration-300 mb-4 group rounded-2xl bg-primary">
                                                Get Started
                                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </AuthModal>

                                        <p className="text-[10px] text-center text-muted-foreground font-black italic uppercase tracking-normal">
                                            *For MyTaxSaver users only.
                                        </p>
                                    </CardContent>
                                </Card>
                            </AnimatedSection>

                            {/* Trust Rating Card */}
                            <AnimatedSection animation="reveal-right" delay={500}>
                                <Card className="bg-slate-50 border-border/40 rounded-[28px] overflow-hidden card-glow-hover">
                                    <CardContent className="p-4 flex items-center gap-4">
                                        <div className="bg-white rounded-2xl p-2.5 shadow-sm border border-border/30">
                                            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                                        </div>
                                        <div>
                                            <div className="font-black text-lg text-[#111827]">Trusted Tool</div>
                                            <div className="text-[10px] text-muted-foreground font-black tracking-widest uppercase mt-0.5">10,000+ businesses</div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </AnimatedSection>

                        </div>
                    </div>

                </div>
            </div>
        </PageLayout>
    );
};

export default CRM;
