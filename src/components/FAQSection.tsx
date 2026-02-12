import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Who can participate?",
    a: "Any undergraduate or postgraduate student currently enrolled in an accredited institution. You'll need a valid student ID.",
  },
  {
    q: "Is there a registration fee?",
    a: "No! J.A.R.V.I.S Hackathon is completely free for all participants.",
  },
  {
    q: "Do I need to know NVIDIA technologies?",
    a: "Not necessarily. We'll provide workshops and mentors to help you get started with NVIDIA CUDA, TensorRT, and other frameworks.",
  },
  {
    q: "Can I participate solo?",
    a: "Teams must have 2–4 members. If you don't have a team, join our Discord to find teammates!",
  },
  {
    q: "What should I bring?",
    a: "Your laptop, charger, student ID, and your passion for AI. We'll provide food, drinks, internet, and GPU cloud access.",
  },
  {
    q: "Will there be mentors?",
    a: "Yes! Industry mentors from NVIDIA and AI experts will be available throughout the hackathon.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="relative container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="section-label">// Knowledge Base</p>
          <h2 className="section-title">FAQ</h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="hud-card border-border px-6">
                <AccordionTrigger className="font-display text-sm uppercase tracking-wider text-primary hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-foreground/70 pb-4 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
