import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { Mail, Phone, MapPin, Globe, Send, HelpCircle, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/ScrollReveal";

const faqs = [
  {
    question: "Do I need a visa to visit Tanzania?",
    answer: "Most international visitors require a tourist visa. We strongly recommend applying for an e Visa online via the official immigration website at least 2 3 weeks before travel. Your passport must be valid for at least 6 months from your arrival date."
  },
  {
    question: "When is the best time to visit for a safari?",
    answer: "The dry season (June to October) is generally best for wildlife viewing as animals congregate around water sources. For the Great Migration, July to September is peak for river crossings, while January and February are incredible for the calving season in the southern Serengeti."
  },
  {
    question: "Are vaccinations required?",
    answer: "A Yellow Fever vaccination certificate is mandatory if you are arriving from a country with risk of transmission (including long layovers). We also recommend consulting your doctor about malaria prophylactics and ensuring routine shots like Tetanus and Hepatitis A are up to date."
  },
  {
    question: "What currency should I bring?",
    answer: "The Tanzanian Shilling (TZS) is used for local purchases, but US Dollars (USD) are widely accepted for safaris, park fees, and hotels. Note: USD bills must be printed in 2009 or later; older notes are often rejected by banks and businesses."
  },
  {
    question: "What should I pack for a safari?",
    answer: "Pack light in soft sided bags. Bring neutral colored clothing (khaki, beige, olive), a warm fleece for early morning drives, a wide brimmed hat, and high SPF sunscreen. Avoid dark blue or black clothing, as these can attract tsetse flies in certain areas."
  }
];

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    try {
      const response = await fetch("/contact_form.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      toast.success("Asante sana! We'll be in touch within 24 hours.");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact Error:", error);
      toast.error("Oops! Something went wrong. Please try again later.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-24 bg-background">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Contact"
              title="Have a question? We're here to help."
              description="Whether you have a quick question about Tanzania or want to discuss a partnership, drop us a message below. We'll get back to you within 24 hours."
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container grid lg:grid-cols-5 gap-12">
          <ScrollReveal className="lg:col-span-3" animation="fade-up">
            <div className="bg-card rounded-2xl p-8 md:p-12 shadow-card">
              <form onSubmit={onSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">Your name</label>
                    <input 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all" 
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">Email address</label>
                    <input 
                      required 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all" 
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground mb-2 block">How can we help?</label>
                  <textarea 
                    rows={6} 
                    required 
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent resize-none transition-all" 
                    placeholder="Tell us what's on your mind..." 
                  />
                </div>

                <div className="pt-2">
                  <button disabled={sending} className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-accent text-accent-foreground font-bold hover:bg-accent/90 transition-all shadow-lg hover:shadow-accent/20 disabled:opacity-60">
                    {sending ? "Sending…" : (<>Send message <Send className="h-4 w-4" /></>)}
                  </button>
                  <p className="mt-4 text-[11px] text-muted-foreground flex items-center gap-1.5 justify-center md:justify-start">
                    <ShieldCheck className="h-3 w-3 text-emerald-500" />
                    We value your privacy. Read our <Link to="/privacy" className="text-accent hover:underline">Privacy Policy</Link>.
                  </p>
                </div>
              </form>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-2" animation="fade-up" delay={200}>
            <aside className="space-y-8">
              <div className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-10">
                <h3 className="font-display font-bold text-3xl mb-6">Reach us directly</h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <Phone className="h-5 w-5 mt-1 text-accent" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-primary-foreground/60">WhatsApp</div>
                      <a href="https://wa.me/255788431732" className="text-lg font-semibold hover:text-accent">+255 788 431 732</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Mail className="h-5 w-5 mt-1 text-accent" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-primary-foreground/60">Email</div>
                      <a href="mailto:info@tanzaniaunwrapped.com" className="text-lg font-semibold hover:text-accent break-all">info@tanzaniaunwrapped.com</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Globe className="h-5 w-5 mt-1 text-accent" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-primary-foreground/60">Web</div>
                      <span className="text-lg font-semibold">www.tanzaniaunwrapped.com</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <MapPin className="h-5 w-5 mt-1 text-accent" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-primary-foreground/60">Office</div>
                      <span className="text-lg font-semibold">Arusha, Tanzania</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-muted/50 rounded-2xl p-8">
                <h4 className="font-display font-semibold text-xl mb-3">Response time</h4>
                <p className="text-muted-foreground leading-relaxed">
                  We reply to every enquiry within 24 hours, usually much faster. WhatsApp is the
                  quickest way to reach Heinrich and the team.
                </p>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 md:py-32 bg-muted/30 border-t border-border/50">
        <div className="container max-w-4xl">
          <ScrollReveal className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4">
              <HelpCircle className="h-3.5 w-3.5" /> FAQ
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-6">Common questions</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Find quick answers to the most frequent queries about travelling with us in Tanzania.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={200}>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-background border border-border/50 rounded-2xl px-6 py-2 shadow-sm data-[state=open]:border-accent/30 transition-all">
                  <AccordionTrigger className="text-left font-display font-semibold text-xl hover:no-underline hover:text-accent transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg leading-relaxed pt-2 pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default Contact;
