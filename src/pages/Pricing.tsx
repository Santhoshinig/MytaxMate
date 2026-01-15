import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Smartphone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import AnimatedSection from "@/components/AnimatedSection";

const Pricing = () => (
    <PageLayout title="">
        <div className="max-w-7xl mx-auto px-4 py-8 overflow-hidden">
            <AnimatedSection animation="reveal-up" className="text-center mb-10 space-y-3">
                <Badge variant="outline" className="mb-2 border-primary/20 text-primary bg-primary/5 px-4 py-1 text-[10px] font-black uppercase tracking-[0.15em]">Transparent Pricing</Badge>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 uppercase text-center">
                    Simple Plans for Every Selection
                </h1>
                <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto font-medium leading-relaxed">
                    Affordable GST filing plans for every business size.
                </p>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

                {/* 1. Nil Filing */}
                <AnimatedSection animation="bounce-in-down" delay={0}>
                    <div className="group bg-white border border-border/40 rounded-3xl shadow-card hover:shadow-elevated transition-all duration-500 card-hover card-glow-hover relative overflow-hidden flex flex-col min-h-[520px]">
                        <div className="bg-[#1a2b3c] text-white py-3.5 px-6 text-center font-black text-[13px] uppercase tracking-normal group-hover:bg-[#2c3e50] transition-colors shadow-sm">
                            Nil Filing
                        </div>
                        <div className="p-7 flex flex-col flex-1">
                            <div className="mb-6 text-center flex flex-col items-center">
                                <div className="flex items-baseline justify-center gap-1 mb-1">
                                    <span className="text-[11px] font-bold text-muted-foreground mt-2">Rs.</span>
                                    <span className="text-[36px] font-black text-[#1a2b3c] leading-none transition-transform group-hover:scale-110 duration-500">199*</span>
                                    <span className="text-[11px] font-bold text-blue-500/80 mt-1 uppercase tracking-tight">/Month</span>
                                </div>
                                <p className="text-[10px] font-bold text-muted-foreground/30 mb-4 uppercase tracking-widest">Market Price Rs. 499</p>
                                <Separator className="bg-border/40 w-full" />
                            </div>

                            <div className="text-[12px] text-foreground/70 leading-relaxed mb-6 space-y-4 flex-1 font-medium italic">
                                <p>NIL Return Filing includes GSTR 3B and GSTR 1 filing per month. No business for a specific month.</p>
                                <p className="font-bold text-[#1a2b3c] not-italic">Quarterly Nil Filing starts from 499</p>
                            </div>

                            <div className="mt-auto space-y-2.5">
                                <Button variant="outline" className="w-full border-blue-600/50 text-blue-600 hover:bg-blue-50 font-black h-9 rounded-2xl text-[11px] uppercase tracking-wide" asChild>
                                    <a href="/signup">+ Plan Details</a>
                                </Button>
                                <Button className="w-full bg-[#fae8c8] text-slate-900 hover:bg-[#f5deb3] font-black h-9 rounded-2xl shadow-sm text-[11px] uppercase tracking-wide" asChild>
                                    <a href="https://wa.me/919150166247" target="_blank" rel="noopener noreferrer">
                                        <Smartphone className="w-4 h-4 mr-2" /> WhatsApp
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                {/* 2. Monthly Filing */}
                <AnimatedSection animation="bounce-in-down" delay={200}>
                    <div className="group bg-white border border-border/40 rounded-3xl shadow-card hover:shadow-elevated transition-all duration-500 card-hover card-glow-hover relative overflow-hidden flex flex-col min-h-[520px]">
                        <div className="bg-[#1a2b3c] text-white py-3.5 px-6 text-center font-black text-[13px] uppercase tracking-normal min-h-[65px] flex items-center justify-center group-hover:bg-[#2c3e50] transition-colors leading-tight shadow-sm">
                            Monthly GSTR 3B + 1 Filing
                        </div>
                        <div className="p-7 flex flex-col flex-1">
                            <div className="mb-6 text-center flex flex-col items-center">
                                <div className="flex items-baseline justify-center gap-1 mb-1">
                                    <span className="text-[11px] font-bold text-muted-foreground mt-2 whitespace-nowrap">from Rs.</span>
                                    <span className="text-[36px] font-black text-[#1a2b3c] leading-none transition-transform group-hover:scale-110 duration-500">499*</span>
                                    <span className="text-[11px] font-bold text-blue-500/80 mt-1 uppercase tracking-tight">/Month</span>
                                </div>
                                <p className="text-[10px] font-bold text-muted-foreground/30 mb-4 uppercase tracking-widest">Market Price Rs. 999</p>
                                <Separator className="bg-border/40 w-full" />
                            </div>

                            <div className="text-[12px] text-foreground/70 leading-relaxed mb-6 space-y-4 flex-1 font-medium italic">
                                <p>Monthly GSTR 3B and GSTR 1 Filing. Includes B2B, B2CS invoices with CA validation.</p>
                            </div>

                            <div className="mt-auto space-y-2.5">
                                <Button variant="outline" className="w-full border-blue-600/50 text-blue-600 hover:bg-blue-50 font-black h-9 rounded-2xl text-[11px] uppercase tracking-wide" asChild>
                                    <a href="/signup">+ Plan Details</a>
                                </Button>
                                <Button className="w-full bg-[#fae8c8] text-slate-900 hover:bg-[#f5deb3] font-black h-9 rounded-2xl shadow-sm text-[11px] uppercase tracking-wide" asChild>
                                    <a href="https://wa.me/919150166247" target="_blank" rel="noopener noreferrer">
                                        <Smartphone className="w-4 h-4 mr-2" /> WhatsApp
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                {/* 3. Quarterly Filing */}
                <AnimatedSection animation="bounce-in-down" delay={400}>
                    <div className="group bg-white border border-border/40 rounded-3xl shadow-card hover:shadow-elevated transition-all duration-500 card-hover card-glow-hover relative overflow-hidden flex flex-col min-h-[520px]">
                        <div className="bg-[#1a2b3c] text-white py-3.5 px-6 text-center font-black text-[13px] uppercase tracking-normal min-h-[65px] flex items-center justify-center group-hover:bg-[#2c3e50] transition-colors leading-tight shadow-sm">
                            Quarterly GSTR 3B + 1 Filing
                        </div>
                        <div className="p-7 flex flex-col flex-1">
                            <div className="mb-6 text-center flex flex-col items-center">
                                <div className="flex items-baseline justify-center gap-1 mb-1">
                                    <span className="text-[11px] font-bold text-muted-foreground mt-2 whitespace-nowrap">from Rs.</span>
                                    <span className="text-[36px] font-black text-[#1a2b3c] leading-none transition-transform group-hover:scale-110 duration-500">999*</span>
                                    <span className="text-[11px] font-bold text-blue-500/80 mt-1 uppercase tracking-tight">/Quarter</span>
                                </div>
                                <p className="text-[10px] font-bold text-muted-foreground/30 mb-4 uppercase tracking-widest">Market Price Rs. 1999</p>
                                <Separator className="bg-border/40 w-full" />
                            </div>

                            <div className="text-[12px] text-foreground/70 leading-relaxed mb-6 space-y-4 flex-1 font-medium italic">
                                <p>Includes filing of B2B, B2CS invoices and Input Tax Credit Reconciliation per quarter.</p>
                            </div>

                            <div className="mt-auto space-y-2.5">
                                <Button variant="outline" className="w-full border-blue-600/50 text-blue-600 hover:bg-blue-50 font-black h-9 rounded-2xl text-[11px] uppercase tracking-wide" asChild>
                                    <a href="/signup">+ Plan Details</a>
                                </Button>
                                <Button className="w-full bg-[#fae8c8] text-slate-900 hover:bg-[#f5deb3] font-black h-9 rounded-2xl shadow-sm text-[11px] uppercase tracking-wide" asChild>
                                    <a href="https://wa.me/919150166247" target="_blank" rel="noopener noreferrer">
                                        <Smartphone className="w-4 h-4 mr-2" /> WhatsApp
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                {/* 4. Annual compliance plan */}
                <AnimatedSection animation="bounce-in-down" delay={600}>
                    <div className="group bg-white border border-border/40 rounded-3xl shadow-card hover:shadow-elevated transition-all duration-500 card-hover card-glow-hover relative overflow-hidden flex flex-col min-h-[520px]">
                        <div className="bg-[#0e7a3d] text-white py-3.5 px-6 text-center font-black text-[13px] uppercase tracking-normal min-h-[65px] flex items-center justify-center group-hover:bg-[#15803d] transition-colors leading-tight shadow-sm">
                            Annual GST Filing Plan
                        </div>
                        <div className="p-7 flex flex-col flex-1">
                            <div className="mb-6 text-center flex flex-col items-center">
                                <div className="flex items-baseline justify-center gap-1 mb-1">
                                    <span className="text-[11px] font-bold text-muted-foreground mt-2 whitespace-nowrap">from Rs.</span>
                                    <span className="text-[36px] font-black text-[#0e7a3d] leading-none transition-transform group-hover:scale-110 duration-500">1499*</span>
                                    <span className="text-[11px] font-bold text-blue-500/80 mt-1 uppercase tracking-tight">/Year</span>
                                </div>
                                <p className="text-[10px] font-bold text-muted-foreground/30 mb-4 uppercase tracking-widest">Market Price Rs. 2999</p>
                                <Separator className="bg-border/40 w-full" />
                            </div>

                            <div className="text-[11px] text-foreground/70 leading-relaxed mb-6 space-y-3 flex-1 font-bold">
                                <p className="mb-2 italic text-muted-foreground font-medium">Covers full year of hassle-free compliance.</p>
                                <div className="space-y-2">
                                    <p className="flex items-center gap-2 text-[#111827]"><CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" /> GSTR Filings (1 & 3B)</p>
                                    <p className="flex items-center gap-2 text-[#111827]"><CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" /> Annual Return (GSTR-9)</p>
                                    <p className="flex items-center gap-2 text-[#111827]"><CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" /> 2B Reconciliation</p>
                                </div>
                            </div>

                            <div className="mt-auto space-y-2.5">
                                <Button variant="outline" className="w-full border-blue-600/50 text-blue-600 hover:bg-blue-50 font-black h-9 rounded-2xl text-[11px] uppercase tracking-wide" asChild>
                                    <a href="/signup">+ Plan Details</a>
                                </Button>
                                <Button className="w-full bg-[#fae8c8] text-slate-900 hover:bg-[#f5deb3] font-black h-9 rounded-2xl shadow-sm text-[11px] uppercase tracking-wide" asChild>
                                    <a href="https://wa.me/919150166247" target="_blank" rel="noopener noreferrer">
                                        <Smartphone className="w-4 h-4 mr-2" /> WhatsApp
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

            </div>

            {/* Bonus Banner */}
            <AnimatedSection animation="reveal-up" threshold={0.2} className="mt-12">
                <div className="bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-[32px] p-6 md:p-10 border border-blue-100 shadow-sm text-center card-glow-hover overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                    <Badge className="mb-4 bg-green-600 hover:bg-green-700 px-4 py-1 text-[9px] rounded-full font-black tracking-widest uppercase">Limited Time</Badge>
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-slate-900 mb-4 tracking-normal uppercase">FREE Mayon CRM for Users*</h2>
                    <p className="text-sm text-muted-foreground max-w-xl mx-auto mb-8 font-medium">
                        Get Cloud-based Lead Management tool FREE with any GST plan.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 text-[11px] font-black text-slate-800 uppercase tracking-normal">
                        <span className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl shadow-sm border border-blue-50/50 transition-all hover:scale-105"><CheckCircle2 className="w-4 h-4 text-green-600" /> Lead Management</span>
                        <span className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl shadow-sm border border-blue-50/50 transition-all hover:scale-105"><CheckCircle2 className="w-4 h-4 text-green-600" /> Follow-ups</span>
                        <span className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl shadow-sm border border-blue-50/50 transition-all hover:scale-105"><CheckCircle2 className="w-4 h-4 text-green-600" /> Cloud Access</span>
                    </div>
                </div>
            </AnimatedSection>

            <p className="text-center text-[10px] font-black text-muted-foreground/50 mt-10 max-w-2xl mx-auto leading-relaxed italic uppercase tracking-tighter">
                *Prices exclusive of taxes. Charges per GSTIN. Government fees not included.
            </p>

        </div>
    </PageLayout>
);

export default Pricing;
