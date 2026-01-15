import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

const contactFormSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email address." }),
    phone: z.string().min(10, { message: "Please enter a valid phone number." }),
    subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const Contact = () => {
    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        },
    });

    const onSubmit = (data: ContactFormValues) => {
        console.log("Form Data:", data);
        toast.success("Message sent successfully! We'll get back to you soon.");
        form.reset();
    };

    return (
        <PageLayout title="">
            <div className="relative isolate overflow-hidden bg-background">
                {/* Animated Background Elements */}
                <div className="fixed inset-0 pointer-events-none -z-10">
                    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px] animate-pulse" />
                    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] animate-pulse delay-700" />
                </div>

                <div className="mx-auto max-w-7xl px-6 py-12 sm:py-20 lg:py-24 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                        {/* Contact Info Column */}
                        <div className="space-y-8 fade-in-up">
                            <div>
                                <h1 className="text-4xl font-extrabold tracking-normal text-foreground sm:text-6xl mb-6">
                                    Get in <span className="text-primary italic">Touch</span>
                                </h1>
                                <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                                    Have questions about our tax services? Our team of experts is here to help you navigate through your financial compliance needs.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 group">
                                    <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Call Us</p>
                                        <a href="tel:9150166247" className="text-xl font-bold hover:text-primary transition-colors">+91 91501 66247</a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Email Us</p>
                                        <a href="mailto:support@mytaxsaver.in" className="text-xl font-bold hover:text-primary transition-colors">support@mytaxsaver.in</a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 group">
                                    <div className="h-12 w-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Our Office</p>
                                        <p className="text-xl font-bold">Chennai, Tamil Nadu, India</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
                                <Card className="bg-muted/30 border-none shadow-none">
                                    <CardContent className="p-6 space-y-2">
                                        <Clock className="h-8 w-8 text-primary mb-2" />
                                        <h4 className="font-bold">Business Hours</h4>
                                        <p className="text-sm text-muted-foreground">Mon - Fri: 9:00 AM - 6:00 PM<br />Sat: 10:00 AM - 2:00 PM</p>
                                    </CardContent>
                                </Card>
                                <Card className="bg-muted/30 border-none shadow-none">
                                    <CardContent className="p-6 space-y-2">
                                        <ShieldCheck className="h-8 w-8 text-primary mb-2" />
                                        <h4 className="font-bold">Secure Support</h4>
                                        <p className="text-sm text-muted-foreground">End-to-end encrypted communication for your financial safety.</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                        {/* Form Column */}
                        <div className="fade-in-up delay-200">
                            <Card className="border-border/40 shadow-2xl backdrop-blur-sm bg-white/50">
                                <CardHeader className="space-y-1">
                                    <CardTitle className="text-2xl font-bold">Send Message</CardTitle>
                                    <CardDescription>
                                        Fill out the form below and we'll get back to you within 24 hours.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">Full Name</Label>
                                                <Input
                                                    id="name"
                                                    placeholder="John Doe"
                                                    {...form.register("name")}
                                                    className={form.formState.errors.name ? "border-destructive focus-visible:ring-destructive" : ""}
                                                />
                                                {form.formState.errors.name && (
                                                    <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">WhatsApp Number</Label>
                                                <Input
                                                    id="phone"
                                                    placeholder="9876543210"
                                                    {...form.register("phone")}
                                                    className={form.formState.errors.phone ? "border-destructive focus-visible:ring-destructive" : ""}
                                                />
                                                {form.formState.errors.phone && (
                                                    <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email Address</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="support@mytaxsaver.in"
                                                {...form.register("email")}
                                                className={form.formState.errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
                                            />
                                            {form.formState.errors.email && (
                                                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="subject">Subject</Label>
                                            <Input
                                                id="subject"
                                                placeholder="Inquiry about GST Filing"
                                                {...form.register("subject")}
                                                className={form.formState.errors.subject ? "border-destructive focus-visible:ring-destructive" : ""}
                                            />
                                            {form.formState.errors.subject && (
                                                <p className="text-xs text-destructive">{form.formState.errors.subject.message}</p>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="message">Your Message</Label>
                                            <Textarea
                                                id="message"
                                                placeholder="Tell us how we can help you..."
                                                className={`min-h-[120px] resize-none ${form.formState.errors.message ? "border-destructive focus-visible:ring-destructive" : ""}`}
                                                {...form.register("message")}
                                            />
                                            {form.formState.errors.message && (
                                                <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
                                            )}
                                        </div>

                                        <Button type="submit" className="w-full h-12 text-lg font-bold group" disabled={form.formState.isSubmitting}>
                                            {form.formState.isSubmitting ? (
                                                "Sending..."
                                            ) : (
                                                <>
                                                    Send Message <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>

                            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                                <MessageSquare className="h-4 w-4" />
                                <span>Typically replies in under 2 hours during business hours.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map Section or additional info could go here */}
            <section className="py-20 bg-muted/30 border-y border-border/40">
                <div className="container mx-auto px-4 text-center">
                    <h3 className="text-2xl font-bold mb-8">Trusted by Thousands Across India</h3>
                    <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale contrast-125">
                        <div className="text-xl font-black italic">SECURE</div>
                        <div className="text-xl font-black italic">FAST</div>
                        <div className="text-xl font-black italic">RELIABLE</div>
                        <div className="text-xl font-black italic">EXPERT</div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
};

export default Contact;
