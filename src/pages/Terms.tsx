import SectionHeader from "@/components/SectionHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Scale, FileWarning, Wallet, Map, HeartHandshake } from "lucide-react";

const Terms = () => {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-24 bg-background border-b border-border/50">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Legal"
              title="Terms & Conditions"
              description="The fine print for your big adventure. Please read these terms carefully before booking."
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container max-w-4xl">
          <ScrollReveal className="prose prose-lg dark:prose-invert max-w-none space-y-12">
            <div className="bg-muted/30 rounded-3xl p-8 md:p-12 border border-border/50 mb-12">
              <p className="text-xl leading-relaxed text-muted-foreground italic">
                By using this website or booking a trip with Tanzania Unwrapped, you agree to the following terms and conditions. These terms govern the relationship between you (the Traveler) and Tanzania Unwrapped (the Agency).
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <Wallet className="h-8 w-8 text-accent" />
                1. Booking and Payment
              </h2>
              <p>
                To secure a booking, a deposit is typically required. The exact amount and payment schedule will be detailed in your personalized proposal.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Final payment is generally due 60 days before the start of your trip.</li>
                <li>Payments can be made via bank transfer or secure online payment links as provided by our team.</li>
                <li>Rates are quoted in US Dollars (USD) unless otherwise specified.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <FileWarning className="h-8 w-8 text-accent" />
                2. Cancellations and Refunds
              </h2>
              <p>
                Cancellations must be submitted in writing. Our standard cancellation fees are as follows:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>61+ days before arrival: Loss of deposit.</li>
                <li>31-60 days before arrival: 50% of total trip cost.</li>
                <li>0-30 days before arrival: 100% of total trip cost.</li>
              </ul>
              <p className="text-sm text-muted-foreground">
                Note: Some lodges and internal flights may have stricter non-refundable policies which will be communicated at the time of booking.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <HeartHandshake className="h-8 w-8 text-accent" />
                3. Travel Insurance
              </h2>
              <p>
                It is a mandatory condition of booking with Tanzania Unwrapped that all travelers have comprehensive travel insurance. This must cover medical emergencies, emergency evacuation (AMREF Flying Doctors is highly recommended), trip cancellation, and loss of personal effects.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <Map className="h-8 w-8 text-accent" />
                4. Liability and Risks
              </h2>
              <p>
                Travel in Tanzania involves inherent risks, including wildlife encounters, varying road conditions, and remote locations. Tanzania Unwrapped acts as an agent for various suppliers (lodges, parks) and shall not be held liable for personal injury, death, or loss of property caused by these third-party services or natural events.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <Scale className="h-8 w-8 text-accent" />
                5. Governing Law
              </h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of the United Republic of Tanzania. Any disputes shall be subject to the exclusive jurisdiction of the Tanzanian courts.
              </p>
            </div>

            <div className="pt-12 border-t border-border/50 text-center">
              <p className="text-muted-foreground">
                Questions about our terms? Reach out to us at <br />
                <a href="mailto:info@tanzaniaunwrapped.com" className="text-accent font-bold hover:underline">info@tanzaniaunwrapped.com</a>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default Terms;
