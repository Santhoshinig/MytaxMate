import PageLayout from "@/components/PageLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    CheckCircle2,
    Target,
    ShieldCheck,
    Zap,
    Users,
    Globe,
    ArrowRight,
    TrendingUp,
    Cloud,
    Lock,
    MousePointer2,
    UserCheck
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import AnimatedSection from "@/components/AnimatedSection";

// Helper component for animated numbers
const AnimatedNumber = ({ value, suffix = "", duration = 2000, prefix = "" }: { value: number, suffix?: string, duration?: number, prefix?: string }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLSpanElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
        }, { threshold: 0.1 });

        if (countRef.current) observer.observe(countRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime: number | null = null;
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.round(progress * value));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [isVisible, value, duration]);

    return <span ref={countRef}>{prefix}{count.toLocaleString('en-IN')}{suffix}</span>;
};

const About = () => {
    return (
        <PageLayout title="">
            <div className="flex flex-col gap-0 overflow-hidden">

                {/* Animated Background Elements */}
                <div className="fixed inset-0 pointer-events-none -z-10">
                    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px] animate-pulse" />
                    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] animate-pulse delay-700" />
                </div>

                {/* Section 1: Hero & Introduction */}
                <section className="relative pt-2 pb-12 lg:pt-6 lg:pb-20 overflow-hidden">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-10 items-center">
                            <AnimatedSection animation="reveal-left" className="space-y-6">
                                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-[10px] font-black border border-blue-100 uppercase tracking-widest">
                                    <Target className="w-4 h-4" />
                                    <span>Our Mission</span>
                                </div>
                                <h1 className="text-3xl md:text-5xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-br from-blue-700 via-primary to-indigo-600 drop-shadow-sm leading-[1.05] pb-1 uppercase">
                                    Simplifying <br /> Compliance for <br /> Every Indian.
                                </h1>
                                <p className="text-sm md:text-base font-medium text-slate-700 leading-relaxed max-w-xl">
                                    Technology-first tax and finance platform built to make complex processes like GST & ITR easier, faster, and more accurate.
                                </p>
                                <div className="flex flex-wrap gap-4 pt-2">
                                    <Button size="lg" className="rounded-full px-8 h-12 text-sm font-black shadow-xl bg-gradient-to-r from-blue-600 to-indigo-700 hover:scale-105 transition-all group uppercase tracking-wide" asChild>
                                        <Link to="/signup">Start Journey <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></Link>
                                    </Button>
                                </div>
                            </AnimatedSection>
                            <AnimatedSection animation="scale-in" delay={200} className="relative">
                                <div className="absolute -inset-10 bg-gradient-to-tr from-primary/10 via-blue-400/5 to-transparent rounded-full blur-[80px]" />
                                <div className="relative overflow-hidden rounded-[32px] shadow-2xl border border-white/20 group max-w-[500px] mx-auto">
                                    <img
                                        src="/about_hero_vision.png"
                                        alt="MyTaxSaver Innovation"
                                        className="object-cover w-full h-[400px] transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </section>

                {/* Section 2: Core Values */}
                <section className="py-16 bg-white/50 backdrop-blur-sm relative border-y border-border/40 overflow-hidden">
                    <div className="container mx-auto px-4">
                        <AnimatedSection animation="reveal-up" className="text-center max-w-3xl mx-auto mb-10">
                            <Badge variant="outline" className="mb-4 px-4 py-1 text-primary border-primary/20 bg-primary/5 font-black uppercase tracking-widest text-[10px]">Core Values</Badge>
                            <h2 className="text-2xl md:text-3xl font-black tracking-normal text-slate-900 mb-4 font-primary uppercase">
                                What Drives Us
                            </h2>
                            <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                                Empowering everyone from freelancers to large enterprises with intelligent, reliable, and affordable tax solutions.
                            </p>
                        </AnimatedSection>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { icon: Cloud, title: "Cloud-native", desc: "GST & ITR filing built for the modern era." },
                                { icon: Zap, title: "Automated Logic", desc: "Instant estimation with precision AI logic." },
                                { icon: UserCheck, title: "Expert Support", desc: "Guidance from qualified CA professionals." },
                                { icon: ShieldCheck, title: "Bank-Grade", desc: "End-to-end encryption for total data privacy." }
                            ].map((item, i) => (
                                <AnimatedSection key={i} animation="bounce-in-down" delay={i * 150}>
                                    <Card className="group hover:shadow-elevated hover:-translate-y-2 transition-all duration-500 border-border/40 card-hover card-glow-hover rounded-[24px] h-full overflow-hidden shadow-sm">
                                        <CardContent className="p-6 text-center space-y-3">
                                            <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center mx-auto group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                                                <item.icon className="w-6 h-6" />
                                            </div>
                                            <div className="space-y-1">
                                                <h3 className="text-base font-black text-slate-900 uppercase tracking-normal">{item.title}</h3>
                                                <p className="text-[12px] text-muted-foreground leading-relaxed font-bold">{item.desc}</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </AnimatedSection>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Section 3: Trusted by Thousands */}
                <section className="py-16 relative overflow-hidden bg-slate-900 text-white group">
                    <div className="absolute inset-0 opacity-20 grayscale group-hover:grayscale-0 transition-all duration-1000">
                        <img src="/about_community_trust.png" alt="Trusted Community" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[20s]" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-900" />

                    <div className="container mx-auto px-4 relative z-10">
                        <div className="grid md:grid-cols-3 gap-12 text-center">

                            <AnimatedSection animation="reveal-up" className="space-y-3">
                                <div className="text-4xl md:text-5xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-b from-blue-400 to-blue-600 leading-none">
                                    <AnimatedNumber value={100} prefix="₹" suffix=" Cr+" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90">Taxes Optimized</h4>
                                    <p className="text-[9px] text-blue-100/40 font-bold uppercase">Through smart advisory</p>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection animation="reveal-up" delay={200} className="space-y-3">
                                <div className="text-4xl md:text-5xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-b from-purple-400 to-purple-600 leading-none">
                                    <AnimatedNumber value={5} suffix="M+" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90">Returns Filed</h4>
                                    <p className="text-[9px] text-purple-100/40 font-bold uppercase">Across the nation yearly</p>
                                </div>
                            </AnimatedSection>

                            <AnimatedSection animation="reveal-up" delay={400} className="space-y-3">
                                <div className="text-4xl md:text-5xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-b from-green-400 to-green-600 leading-none">
                                    <AnimatedNumber value={25} suffix="K+" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90">Business Entities</h4>
                                    <p className="text-[9px] text-green-100/40 font-bold uppercase">Scaling with confidence</p>
                                </div>
                            </AnimatedSection>

                        </div>
                    </div>
                </section>

                {/* Section 4: Technology & Expertise */}
                <section className="py-16 bg-background overflow-hidden">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <AnimatedSection animation="reveal-left" className="relative">
                                <div className="absolute -inset-10 bg-primary/5 rounded-full blur-[100px]" />
                                <div className="relative overflow-hidden rounded-[40px] shadow-elevated border border-white/40 group">
                                    <img
                                        src="/about_cloud_security.png"
                                        alt="Secure Technology"
                                        className="relative transition-transform duration-1000 group-hover:scale-105 h-[380px] w-full object-cover"
                                    />
                                </div>
                                <div className="absolute bottom-6 -right-6 bg-white/95 backdrop-blur-md p-5 rounded-[24px] shadow-2xl border border-white/20 hidden md:block animate-float">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shadow-inner font-black uppercase tracking-normal text-xs">
                                            SECURE
                                        </div>
                                        <div>
                                            <p className="font-black text-sm text-slate-900 leading-none">Bank-grade</p>
                                            <p className="text-[9px] text-muted-foreground font-black uppercase tracking-widest mt-0.5">Encryption</p>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>

                            <div className="space-y-8">
                                <AnimatedSection animation="reveal-up" className="space-y-4">
                                    <Badge className="bg-primary/5 text-primary border-none px-4 py-1 text-[9px] font-black uppercase tracking-[0.2em]">
                                        Infrastructure
                                    </Badge>
                                    <h2 className="text-2xl md:text-4xl font-black tracking-normal text-slate-900 leading-[1.05] uppercase">
                                        Built for Scale. <br /><span className="text-primary italic">Reliable First.</span>
                                    </h2>
                                </AnimatedSection>

                                <div className="grid sm:grid-cols-1 gap-6">
                                    {[
                                        { icon: Globe, title: "Cloud-Native Architecture", desc: "Designed for 99.9% uptime, ensuring records are accessible anytime." },
                                        { icon: Lock, title: "Data Encryption", desc: "Sensitive financial data protected by industry-leading protocols." },
                                        { icon: MousePointer2, title: "Precision-Engineered UX", desc: "A user interface designed to minimize human error." }
                                    ].map((feat, idx) => (
                                        <AnimatedSection key={idx} animation="reveal-right" delay={idx * 200} className="flex gap-4 group">
                                            <div className="shrink-0 w-12 h-12 rounded-xl bg-white shadow-card border border-border/40 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                                                <feat.icon className="w-5 h-5" />
                                            </div>
                                            <div className="space-y-0.5">
                                                <h4 className="font-black text-base text-slate-900 group-hover:text-primary transition-colors uppercase tracking-normal">{feat.title}</h4>
                                                <p className="text-[12px] text-muted-foreground leading-relaxed font-bold">{feat.desc}</p>
                                            </div>
                                        </AnimatedSection>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 5: Final CTA */}
                <section className="py-20 relative overflow-hidden bg-[#111827] text-white">
                    <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
                        <AnimatedSection animation="reveal-up" className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black tracking-normal leading-[1.1] font-primary uppercase">
                                Ready for the <br /><span className="text-primary italic">Future of Tax?</span>
                            </h2>
                            <p className="text-sm md:text-base text-blue-100/60 leading-relaxed max-w-xl mx-auto font-medium">
                                Join our growing community of Indian taxpayers and experience speed, accuracy, and expert support.
                            </p>

                            <div className="flex flex-col sm:flex-row justify-center gap-5 pt-4">
                                <Button size="lg" variant="secondary" className="rounded-2xl px-10 h-14 text-base font-black bg-white text-blue-900 hover:bg-blue-50 shadow-2xl transition-all hover:scale-105 active:scale-95 uppercase tracking-wide" asChild>
                                    <Link to="/signup">Register Now</Link>
                                </Button>
                                <Button size="lg" className="rounded-2xl px-10 h-14 text-base font-black border-2 border-white/20 bg-white/5 text-white hover:bg-white hover:text-blue-900 transition-all shadow-xl backdrop-blur-sm uppercase tracking-wide" asChild>
                                    <Link to="/pricing">View Plans</Link>
                                </Button>
                            </div>
                        </AnimatedSection>
                    </div>
                </section>

                <div className="py-8 bg-slate-950 border-t border-white/5 text-center">
                    <p className="text-[9px] font-black text-slate-600 tracking-[0.4em] uppercase">
                        MyTaxSaver © 2024 — Smart. Secure. Simplified.
                    </p>
                </div>

            </div>
        </PageLayout>
    );
};

export default About;
