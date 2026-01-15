import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/AuthModal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import AnimatedSection from "@/components/AnimatedSection";
import {
    CheckCircle2,
    FileText,
    ShieldCheck,
    Star,
    ArrowRight,
    Search
} from "lucide-react";

const ITR = () => {
    return (
        <PageLayout title="">
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl overflow-hidden">

                {/* Header Section */}
                <AnimatedSection animation="reveal-up" className="mb-8">
                    <div className="flex flex-col md:flex-row gap-4 md:items-end justify-between mb-4">
                        <div>
                            <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest">Income Tax Returns</Badge>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 uppercase">
                                MyTaxSaver ITR
                            </h1>
                        </div>
                        <div className="flex flex-col items-end pb-3">
                            <div className="text-[10px] text-muted-foreground font-black mb-1 uppercase tracking-widest leading-none">Flat Fee</div>
                            <div className="text-2xl md:text-3xl font-black text-primary flex items-center gap-1.5">
                                ₹499
                                <span className="text-sm text-muted-foreground font-normal">/itr*</span>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Left Column - Main Content (2/3 width) */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Overview Card */}
                        <AnimatedSection animation="reveal-left" delay={100}>
                            <Card className="border-border/40 shadow-card hover:shadow-elevated transition-all duration-500 rounded-[32px] overflow-hidden card-glow-hover flex flex-col md:flex-row">
                                <CardContent className="p-7 md:p-9 flex-1">
                                    <h2 className="text-xl md:text-2xl font-black mb-4 text-[#111827] uppercase tracking-normal">Fastest Way to File Your ITR</h2>
                                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 font-medium">
                                        MyTaxSaver makes income tax return filing stress-free and accurate. Our platform supports all ITR forms and
                                        automatically calculates your tax liability based on the latest government regulations including Old vs New regime comparison.
                                    </p>

                                    <div className="grid sm:grid-cols-2 gap-3.5">
                                        {[
                                            "Form 16 Auto-Import",
                                            "Old vs New Tax Logic",
                                            "Refund Status Tracking",
                                            "Secure Document Vault"
                                        ].map((feature, i) => (
                                            <div key={i} className="flex items-center gap-3.5 bg-primary/5 p-3.5 rounded-2xl border border-primary/10 transition-all hover:bg-primary/10 group cursor-default">
                                                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all flex-shrink-0 shadow-inner">
                                                    <FileText className="w-3.5 h-3.5 text-primary group-hover:text-white" />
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
                                <h3 className="text-lg md:text-xl font-black mb-6 text-[#111827] uppercase tracking-normal">Powerful Tax Filing Intelligence</h3>
                            </AnimatedSection>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {[
                                    { title: "Standard Deductions", desc: "Auto-scan & apply all eligible tax deductions (80C, 80D, HRA)." },
                                    { title: "Capital Gains", desc: "Calculate gains from stocks, mutual funds & property effortlessly." },
                                    { title: "Multi-Source Income", desc: "Manage salary, house property, business & other sources." },
                                    { title: "Foreign Income", desc: "Simplified handling for foreign assets & income disclosure." },
                                    { title: "Error-Free Validation", desc: "AI engine detects potential pitfalls before you submit." },
                                    { title: "E-Verification", desc: "Guided e-verification process for faster refund issuance." }
                                ].map((item, i) => (
                                    <AnimatedSection key={i} animation="scale-in" delay={i * 50}>
                                        <Card className="border-border/40 hover:border-primary/40 transition-all duration-500 card-hover card-glow-hover rounded-2xl h-full shadow-sm">
                                            <CardContent className="p-4.5">
                                                <div className="flex items-start gap-3.5">
                                                    <div className="mt-1 w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 shadow-inner">
                                                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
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

                        {/* Steps Section */}
                        <AnimatedSection animation="reveal-up">
                            <div className="bg-slate-50 rounded-[40px] p-8 md:p-10 border border-border/40 shadow-inner text-center">
                                <h3 className="text-lg md:text-xl font-black mb-8 text-[#111827] uppercase tracking-normal">How it Works</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {[
                                        { s: "Upload Docs", i: FileText },
                                        { s: "Verify Income", i: Search },
                                        { s: "Maximize Tax", i: ShieldCheck },
                                        { s: "e-File & Finish", i: CheckCircle2 }
                                    ].map((step, i) => (
                                        <div key={i} className="flex flex-col items-center">
                                            <div className="w-10 h-10 bg-white shadow-md border border-border/40 rounded-xl flex items-center justify-center mb-3 group transition-transform hover:scale-110">
                                                <step.i className="w-5 h-5 text-primary" />
                                            </div>
                                            <p className="text-[11px] font-black text-[#111827] uppercase tracking-normal">{step.s}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>

                    </div>

                    {/* Right Column - Sticky Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6 md:space-y-8">

                            {/* Action Card */}
                            <AnimatedSection animation="reveal-right" delay={300}>
                                <Card className="border-primary border-2 shadow-elevated relative overflow-hidden rounded-[32px]">
                                    <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />
                                    <CardContent className="p-7">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="font-black text-xl text-[#111827] uppercase tracking-normal">File ITR</h3>
                                            <Badge className="bg-blue-600 text-white font-black px-2 py-0.5 text-[9px] uppercase tracking-widest">BEST VALUE</Badge>
                                        </div>

                                        <div className="space-y-4 mb-8">
                                            <div className="flex items-center justify-between text-xs font-bold italic">
                                                <span className="text-muted-foreground uppercase tracking-widest">Setup Cost</span>
                                                <span className="text-green-600">₹0</span>
                                            </div>
                                            <Separator className="bg-border/40" />
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground font-bold italic text-xs uppercase tracking-widest">Standard Filing</span>
                                                <div className="text-right">
                                                    <div className="text-2xl font-black text-[#111827]">₹499*</div>
                                                    <div className="text-[9px] text-muted-foreground font-black tracking-widest uppercase">Per Filing</div>
                                                </div>
                                            </div>
                                        </div>

                                        <AuthModal defaultTab="signup">
                                            <Button className="w-full h-11 text-base font-black shadow-lg hover:shadow-2xl transition-all duration-300 mb-4 group rounded-2xl bg-primary">
                                                Get Started
                                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </AuthModal>

                                        <p className="text-[10px] text-center text-muted-foreground font-black italic uppercase tracking-normal">
                                            *Final price depends on income complexity.
                                        </p>
                                    </CardContent>
                                </Card>
                            </AnimatedSection>

                            {/* Trust Badge */}
                            <AnimatedSection animation="reveal-right" delay={500}>
                                <Card className="bg-white border-border/40 rounded-[24px] overflow-hidden card-glow-hover shadow-sm">
                                    <CardContent className="p-4 flex items-center gap-4">
                                        <div className="bg-blue-50 rounded-xl p-3 shadow-inner">
                                            <Star className="w-6 h-6 text-blue-600 fill-blue-600" />
                                        </div>
                                        <div>
                                            <div className="font-black text-xl text-[#111827]">4.8 / 5.0</div>
                                            <div className="text-[10px] text-muted-foreground font-black tracking-widest uppercase leading-none mt-1">Trusted by millions</div>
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

export default ITR;
