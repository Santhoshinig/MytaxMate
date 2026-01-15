import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/AuthModal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import AnimatedSection from "@/components/AnimatedSection";
import {
    CheckCircle2,
    Zap,
    Smartphone,
    Star,
    ArrowRight
} from "lucide-react";

const GST = () => {
    return (
        <PageLayout title="">
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl overflow-hidden">

                {/* Header Section */}
                <AnimatedSection animation="reveal-up" className="mb-8">
                    <div className="flex flex-col md:flex-row gap-4 md:items-end justify-between mb-4">
                        <div>
                            <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest">GST Compliance Suite</Badge>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 uppercase">
                                MyTaxSaver GST
                            </h1>
                        </div>
                        <div className="flex flex-col items-end pb-3">
                            <div className="text-[10px] text-muted-foreground font-black mb-1 uppercase tracking-widest leading-none">Starting at ONLY</div>
                            <div className="text-2xl md:text-3xl font-black text-primary flex items-center gap-1.5">
                                ₹199
                                <span className="text-sm text-muted-foreground font-normal">/mo*</span>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Left Column - Main Content (2/3 width) */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Overview Card */}
                        <AnimatedSection animation="reveal-left" delay={100}>
                            <Card className="border-border/40 shadow-card hover:shadow-elevated transition-all duration-500 rounded-[32px] overflow-hidden card-glow-hover">
                                <CardContent className="p-7 md:p-9">
                                    <h2 className="text-xl md:text-2xl font-black mb-4 text-[#111827] uppercase tracking-normal">Smart & Affordable GST Filing</h2>
                                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 font-medium">
                                        MyTaxSaver GST is a comprehensive cloud-based compliance platform designed for businesses and professionals.
                                        We automate your GST return filing, provide AI-enabled reconciliation, and ensure 100% accurate compliance.
                                    </p>

                                    <div className="grid sm:grid-cols-2 gap-3.5">
                                        {[
                                            "3x Faster Return Filing",
                                            "200+ Smart Error Validations",
                                            "AI-Powered Invoice Matching",
                                            "Cloud-Based Secure Platform"
                                        ].map((feature, i) => (
                                            <div key={i} className="flex items-center gap-3.5 bg-primary/5 p-3.5 rounded-2xl border border-primary/10 transition-all hover:bg-primary/10 group cursor-default">
                                                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all flex-shrink-0 shadow-inner">
                                                    <Zap className="w-3.5 h-3.5 text-primary group-hover:text-white" />
                                                </div>
                                                <span className="font-bold text-xs text-[#111827] uppercase tracking-tight">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        {/* Detailed Features Grid */}
                        <div>
                            <AnimatedSection animation="reveal-up">
                                <h3 className="text-lg md:text-xl font-black mb-6 text-[#111827] uppercase tracking-normal">Everything you need for GST</h3>
                            </AnimatedSection>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {[
                                    { title: "One-Stop Solution", desc: "File GSTR-1, 3B, 9 & 9C from a single dashboard." },
                                    { title: "Smart Reconciliation", desc: "Auto-match invoices & detect discrepancies instantly." },
                                    { title: "Data Import", desc: "One-click import from Excel, Tally or ERP systems." },
                                    { title: "Vendor Compliance", desc: "Track non-compliant vendors & save input credit." },
                                    { title: "Advanced Reporting", desc: "Get GSTR-2B vs Books & multi-month reports." },
                                    { title: "Expert Support", desc: "Dedicated CA support for complex tax queries." }
                                ].map((item, i) => (
                                    <AnimatedSection key={i} animation="scale-in" delay={i * 50}>
                                        <Card className="border-border/40 hover:border-primary/40 transition-all duration-500 card-hover card-glow-hover rounded-2xl h-full shadow-sm">
                                            <CardContent className="p-4.5">
                                                <div className="flex items-start gap-3.5">
                                                    <div className="mt-1 w-6 h-6 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0 shadow-inner">
                                                        <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-black text-[#111827] text-[13px] mb-1 uppercase tracking-normal">{item.title}</h4>
                                                        <p className="text-[11px] text-muted-foreground leading-relaxed font-bold">{item.desc}</p>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </AnimatedSection>
                                ))}
                            </div>
                        </div>

                        {/* Audience Section */}
                        <AnimatedSection animation="reveal-up" threshold={0.2}>
                            <div className="bg-gradient-to-br from-primary/5 to-purple-50 rounded-[32px] p-7 md:p-9 border border-primary/10 relative overflow-hidden group shadow-inner">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                                <h3 className="text-lg font-black mb-5 text-[#111827] relative z-10 uppercase tracking-normal">Who is this for?</h3>
                                <div className="flex flex-wrap gap-2.5 relative z-10">
                                    {[
                                        "Small Businesses",
                                        "Freelancers",
                                        "Startups",
                                        "Shop Owners",
                                        "Chartered Accountants",
                                        "E-commerce Sellers"
                                    ].map((tag, i) => (
                                        <span key={i} className="bg-white px-4 py-2 rounded-2xl text-[11px] font-black shadow-sm border border-border/40 text-[#111827] transition-all hover:scale-110 hover:shadow-md cursor-default uppercase tracking-normal">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                    </div>

                    {/* Right Column - Sticky Sidebar (1/3 width) */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6 md:space-y-8">

                            {/* Action Card */}
                            <AnimatedSection animation="reveal-right" delay={300}>
                                <Card className="border-primary border-2 shadow-elevated relative overflow-hidden rounded-[32px]">
                                    <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary to-purple-600" />
                                    <CardContent className="p-7">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="font-black text-xl text-[#111827] uppercase tracking-normal">Get Started</h3>
                                            <Badge className="bg-primary text-white font-black px-2 py-0.5 text-[9px] uppercase tracking-widest">POPULAR</Badge>
                                        </div>

                                        <div className="space-y-4 mb-8">
                                            <div className="flex items-center justify-between text-xs font-bold italic">
                                                <span className="text-muted-foreground uppercase tracking-widest">Consultation</span>
                                                <span className="text-green-600">FREE</span>
                                            </div>
                                            <Separator className="bg-border/40" />
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground font-bold italic text-xs uppercase tracking-widest">GST Filing Plan</span>
                                                <div className="text-right">
                                                    <div className="text-2xl font-black text-[#111827]">₹199*</div>
                                                    <div className="text-[9px] text-muted-foreground font-black tracking-widest uppercase">From</div>
                                                </div>
                                            </div>
                                        </div>

                                        <AuthModal defaultTab="signup">
                                            <Button className="w-full h-11 text-base font-black shadow-lg hover:shadow-2xl transition-all duration-300 mb-4 group rounded-2xl bg-primary">
                                                File Now
                                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </AuthModal>

                                        <p className="text-[10px] text-center text-muted-foreground font-black italic uppercase tracking-normal">
                                            *Excluding taxes. 100% digital process.
                                        </p>
                                    </CardContent>
                                </Card>
                            </AnimatedSection>

                            {/* Trust Rating Card */}
                            <AnimatedSection animation="reveal-right" delay={500}>
                                <Card className="bg-slate-50 border-border/40 rounded-[24px] overflow-hidden card-glow-hover">
                                    <CardContent className="p-4 flex items-center gap-4">
                                        <div className="bg-white rounded-xl p-3 shadow-sm border border-border/30">
                                            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                                        </div>
                                        <div>
                                            <div className="font-black text-xl text-[#111827]">4.5 / 5.0</div>
                                            <div className="text-[10px] text-muted-foreground font-black tracking-widest uppercase leading-none mt-1">15K+ Verified users</div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </AnimatedSection>

                            {/* Support Info */}
                            <AnimatedSection animation="reveal-right" delay={700}>
                                <div className="rounded-[32px] border-2 border-dashed border-primary/20 p-6 text-center bg-primary/5 group transition-all hover:bg-primary/10">
                                    <p className="text-[10px] font-black text-muted-foreground mb-3 uppercase tracking-widest">Questions?</p>
                                    <div className="flex items-center justify-center gap-2 text-primary font-black text-sm group-hover:scale-105 transition-transform">
                                        <Smartphone className="w-4 h-4" />
                                        support@mytaxsaver.in
                                    </div>
                                </div>
                            </AnimatedSection>

                        </div>
                    </div>

                </div>
            </div>
        </PageLayout>
    );
};

export default GST;
