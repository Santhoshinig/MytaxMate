import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/AuthModal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AnimatedSection from "@/components/AnimatedSection";
import {
    ShieldCheck,
    Users,
    MessageCircle,
    Star,
    ArrowRight,
    HeadphonesIcon,
    Calendar,
    Briefcase
} from "lucide-react";

const Expert = () => {
    return (
        <PageLayout title="">
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl overflow-hidden">

                {/* Header Section */}
                <AnimatedSection animation="reveal-up" className="mb-8">
                    <div className="flex flex-col md:flex-row gap-4 md:items-end justify-between mb-4">
                        <div>
                            <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest">Premium Service</Badge>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 uppercase">
                                Expert Assisted Filing
                            </h1>
                        </div>
                        <div className="flex flex-col items-end pb-3">
                            <div className="text-[10px] text-muted-foreground font-black mb-1 uppercase tracking-widest leading-none">Custom Pricing</div>
                            <div className="text-2xl md:text-3xl font-black text-primary flex items-center gap-1.5">
                                ₹499
                                <span className="text-sm text-muted-foreground font-normal">/starts*</span>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Left Column - Main Content */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Description Card */}
                        <AnimatedSection animation="reveal-left" delay={100}>
                            <Card className="border-border/40 shadow-card hover:shadow-elevated transition-all duration-500 rounded-[32px] overflow-hidden card-glow-hover">
                                <CardContent className="p-7 md:p-9">
                                    <h2 className="text-xl md:text-2xl font-black mb-4 text-[#111827] uppercase tracking-normal">Dedicated Tax Support</h2>
                                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 font-medium">
                                        Complex tax scenarios require expert handling. Our certified Chartered Accountants help you navigate audits,
                                        multiple income streams, and specific tax notices, ensuring maximum compliance and tax optimization.
                                    </p>

                                    <div className="grid sm:grid-cols-2 gap-3.5">
                                        {[
                                            "Personalized CA Assigned",
                                            "Audit Readiness Check",
                                            "Legal Notice Response",
                                            "Global Income Analysis"
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-3.5 bg-primary/5 p-3 rounded-2xl border border-primary/10 hover:bg-primary/10 transition-all group">
                                                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                                                    <Briefcase className="w-3.5 h-3.5 text-primary group-hover:text-white" />
                                                </div>
                                                <span className="font-bold text-xs text-[#111827] uppercase tracking-normal">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        {/* Interactive Tabs Section */}
                        <div className="bg-white rounded-[32px] border border-border/40 p-1 md:p-2 shadow-sm overflow-hidden">
                            <Tabs defaultValue="consultation" className="w-full">
                                <TabsList className="grid grid-cols-3 bg-slate-50 rounded-2xl h-12 p-1">
                                    <TabsTrigger value="consultation" className="rounded-xl font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-sm">Strategy</TabsTrigger>
                                    <TabsTrigger value="filing" className="rounded-xl font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-sm">Filing</TabsTrigger>
                                    <TabsTrigger value="legal" className="rounded-xl font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-sm">Legal</TabsTrigger>
                                </TabsList>
                                <div className="p-6">
                                    <TabsContent value="consultation" className="mt-0 space-y-4 animate-in fade-in zoom-in duration-300">
                                        <h3 className="font-black text-lg text-[#111827] uppercase tracking-normal">Tax Planning & Strategy</h3>
                                        <p className="text-sm text-muted-foreground font-medium leading-relaxed">Year-round advisory to help you structure investments and business operations for maximum tax efficiency.</p>
                                    </TabsContent>
                                    <TabsContent value="filing" className="mt-0 space-y-4 animate-in fade-in zoom-in duration-300">
                                        <h3 className="font-black text-lg text-[#111827] uppercase tracking-normal">Assisted Data Entry & Filing</h3>
                                        <p className="text-sm text-muted-foreground font-medium leading-relaxed">Let our experts handle the data entry and form processing to ensure 100% accuracy in your submissions.</p>
                                    </TabsContent>
                                    <TabsContent value="legal" className="mt-0 space-y-4 animate-in fade-in zoom-in duration-300">
                                        <h3 className="font-black text-lg text-[#111827] uppercase tracking-normal">Notice & Audit Support</h3>
                                        <p className="text-sm text-muted-foreground font-medium leading-relaxed">Expert representation for scrutiny cases and professional drafting of responses to tax department notices.</p>
                                    </TabsContent>
                                </div>
                            </Tabs>
                        </div>

                        {/* Features List */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                { title: "Direct CA Connect", icon: HeadphonesIcon, d: "Get on-call advisory with qualified tax professionals." },
                                { title: "Priority Processing", icon: ShieldCheck, d: "Your cases are prioritized for faster resolution." },
                                { title: "WhatsApp Advisory", icon: MessageCircle, d: "Quick updates and query resolution via messaging." },
                                { title: "Scheduled Meetings", icon: Calendar, d: "Book dedicated time slots for in-depth tax reviews." }
                            ].map((feat, i) => (
                                <AnimatedSection key={i} animation="scale-in" delay={i * 100}>
                                    <Card className="border-border/40 rounded-2xl hover:shadow-md transition-all h-full bg-slate-50/50">
                                        <CardContent className="p-5 flex gap-4">
                                            <div className="shrink-0 w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm border border-border/40">
                                                <feat.icon className="w-4 h-4 text-primary" />
                                            </div>
                                            <div className="space-y-1">
                                                <h4 className="font-black text-[#111827] text-[13px] uppercase tracking-normal">{feat.title}</h4>
                                                <p className="text-[11px] text-muted-foreground font-bold leading-tight">{feat.d}</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </AnimatedSection>
                            ))}
                        </div>

                    </div>

                    {/* Right Column - Action Panel */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6 md:space-y-8">

                            {/* Main CTA Card */}
                            <AnimatedSection animation="reveal-right" delay={300}>
                                <Card className="border-primary border-2 shadow-elevated relative overflow-hidden rounded-[32px]">
                                    <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-purple-600 to-indigo-600" />
                                    <CardContent className="p-7">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="font-black text-xl text-[#111827] uppercase tracking-normal">Premium Access</h3>
                                            <Badge className="bg-purple-600 text-white font-black px-2 py-0.5 text-[9px] uppercase tracking-widest">VIP SUPPORT</Badge>
                                        </div>

                                        <p className="text-[13px] text-muted-foreground mb-6 leading-relaxed font-medium">
                                            Get a dedicated expert to handle everything. Zero stress, full compliance.
                                        </p>

                                        <div className="space-y-4 mb-8 text-xs font-bold italic">
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground uppercase tracking-widest">Expert Connect</span>
                                                <span className="text-primary font-black">₹499 Early Access</span>
                                            </div>
                                            <Separator className="bg-border/40" />
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground uppercase tracking-widest">Priority Desk</span>
                                                <span className="text-green-600 uppercase tracking-widest">Available</span>
                                            </div>
                                        </div>

                                        <AuthModal defaultTab="signup">
                                            <Button className="w-full h-11 text-base font-black shadow-lg hover:shadow-2xl transition-all duration-300 mb-4 group rounded-2xl bg-primary">
                                                Hire Expert
                                                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </AuthModal>
                                    </CardContent>
                                </Card>
                            </AnimatedSection>

                            {/* Trust Rating */}
                            <AnimatedSection animation="reveal-right" delay={500}>
                                <Card className="bg-slate-900 border-none text-white rounded-[24px] overflow-hidden group">
                                    <CardContent className="p-5 flex items-center gap-4">
                                        <div className="bg-white/10 rounded-xl p-3 shadow-inner group-hover:scale-110 transition-transform">
                                            <Users className="w-6 h-6 text-purple-400" />
                                        </div>
                                        <div>
                                            <div className="font-black text-xl flex items-center gap-1.5 uppercase tracking-normal">4.9 / 5.0 <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" /></div>
                                            <div className="text-[10px] text-white/40 font-black tracking-widest uppercase mt-0.5">Top-rated CA support</div>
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

export default Expert;
