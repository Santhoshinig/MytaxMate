import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedSection from "@/components/AnimatedSection";

const FAQ = () => {
  const faqs = [
    {
      question: "Who should file an Income Tax Return?",
      answer: "Any individual whose gross total income exceeds the basic exemption limit must file an ITR. Additionally, those who want to claim refunds or carry forward losses should also file.",
    },
    {
      question: "What documents do I need for filing ITR?",
      answer: "You'll need: PAN Card, Aadhaar Card, Form 16 (if salaried), Bank statements, and investment proofs (80C, 80D).",
    },
    {
      question: "How long does it take to get a refund?",
      answer: "Typically, refunds are processed within 20-45 days after e-verification. We help you track your refund status in real-time.",
    },
    {
      question: "What is the difference between Old and New Tax Regime?",
      answer: "The Old Regime offers deductions (80C, HRA, etc.) but higher rates. The New Regime has lower rates but no deductions.",
    },
    {
      question: "Is my data safe with MyTaxSaver?",
      answer: "Absolutely! We use bank-grade 256-bit SSL encryption to protect your data. We are fully compliant with government regulations.",
    },
    {
      question: "What is GST filing and who needs to do it?",
      answer: "GST filing is mandatory for businesses with annual turnover exceeding ₹40 lakhs. It includes GSTR-1 and GSTR-3B.",
    },
    {
      question: "How does Mayon CRM help tax consultants?",
      answer: "Mayon CRM is a free tool to manage client data, track deadlines, and store documents securely.",
    },
    {
      question: "Can I file ITR myself or do I need an expert?",
      answer: "For simple salary income, you can file yourself. For complex business cases, we recommend expert assistance.",
    },
  ];

  return (
    <section className="py-12 bg-background overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <AnimatedSection animation="reveal-up" className="max-w-3xl mx-auto mb-10">
          <Badge variant="outline" className="mb-3 border-primary/20 text-primary bg-primary/5 px-4 py-1 text-[10px] font-black uppercase tracking-widest">FAQ</Badge>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-primary to-purple-600 drop-shadow-sm pb-1 mb-3 uppercase">
            Frequently Asked Questions
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-medium">
            Find answers to common questions about tax filing and our services.
          </p>
        </AnimatedSection>

        <div className="max-w-2xl mx-auto text-left">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AnimatedSection
                key={index}
                animation="reveal-up"
                delay={index * 50}
                threshold={0.05}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-card border border-border/40 rounded-[20px] px-5 data-[state=open]:border-primary/50 transition-all duration-300 hover:shadow-sm overflow-hidden"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-4 group">
                    <span className="font-bold text-[#111827] text-base group-hover:text-primary transition-colors">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 text-sm leading-relaxed font-medium">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </AnimatedSection>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
