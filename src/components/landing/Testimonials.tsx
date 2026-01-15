import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Software Engineer, Bangalore",
      content: "Filing my ITR was so easy. Got my refund in just 15 days! The support team was very helpful.",
      rating: 5,
      avatar: "RK",
    },
    {
      name: "Priya Sharma",
      role: "Business Owner, Mumbai",
      content: "The GST filing service starting at ₹199 is unbeatable. I've been using it for 2 years now.",
      rating: 5,
      avatar: "PS",
    },
    {
      name: "Amit Patel",
      role: "CA, Ahmedabad",
      content: "Mayon CRM has transformed how I manage my clients. The free plan has it all.",
      rating: 5,
      avatar: "AP",
    },
    {
      name: "Sunita Reddy",
      role: "Freelancer, Hyderabad",
      content: "As a freelancer, I was worried about filing. The expert assistance made it stress-free.",
      rating: 5,
      avatar: "SR",
    },
    {
      name: "Mohammed Ali",
      role: "Business Owner, Chennai",
      content: "Best tax filing platform. The old vs new regime calculator helped me save ₹50,000!",
      rating: 5,
      avatar: "MA",
    },
    {
      name: "Kavita Nair",
      role: "Teacher, Kerala",
      content: "Simple interface, quick processing, and excellent support. What more can you ask for?",
      rating: 5,
      avatar: "KN",
    },
  ];

  return (
    <section className="py-12 bg-muted/30 overflow-hidden text-center">
      <div className="container mx-auto px-4">
        <AnimatedSection animation="reveal-up" className="max-w-3xl mx-auto mb-10">
          <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5 px-4 py-1 text-[10px] font-black uppercase tracking-widest">Testimonials</Badge>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 mb-3 uppercase">
            50,000+ Happy Customers
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-medium">
            Don't just take our word for it. Here's what our customers say.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection
              key={testimonial.name}
              animation="reveal-up"
              delay={index * 100}
              threshold={0.1}
            >
              <Card
                className="bg-card border-border/40 hover:shadow-md transition-all duration-500 card-hover rounded-[24px] h-full"
              >
                <CardContent className="p-6">
                  <div className="mb-4 relative">
                    <Quote className="h-6 w-6 text-primary/10 absolute -top-2 -left-2" />
                    <p className="text-sm text-muted-foreground leading-relaxed italic relative z-10 pl-5">
                      "{testimonial.content}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 mt-6 pt-5 border-t border-border/40">
                    <div className="w-10 h-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center font-black text-sm shadow-inner">
                      {testimonial.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[#111827] text-base leading-none mb-1">{testimonial.name}</p>
                      <p className="text-[10px] text-muted-foreground font-black tracking-widest uppercase leading-none">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mt-3">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
