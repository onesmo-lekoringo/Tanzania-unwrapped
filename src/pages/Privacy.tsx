import SectionHeader from "@/components/SectionHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Shield, Lock, Eye, FileText, Scale } from "lucide-react";

const Privacy = () => {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-24 bg-background border-b border-border/50">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Legal"
              title="Privacy Policy"
              description="How we protect your personal data and respect your privacy at Tanzania Unwrapped."
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container max-w-4xl">
          <ScrollReveal className="prose prose-lg dark:prose-invert max-w-none space-y-12">
            <div className="bg-muted/30 rounded-3xl p-8 md:p-12 border border-border/50 mb-12">
              <p className="text-xl leading-relaxed text-muted-foreground italic">
                Last updated: May 7, 2026. Your privacy is important to us. This policy explains how we handle your personal information when you use our website and book your Tanzanian adventures with us.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <Eye className="h-8 w-8 text-accent" />
                1. Information We Collect
              </h2>
              <p>
                When you use our "Trip Designer" or "Contact" forms, we collect information that you voluntarily provide to us, including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Identity Data:</strong> Name, age (if provided for group details).</li>
                <li><strong>Contact Data:</strong> Email address and phone number.</li>
                <li><strong>Travel Preferences:</strong> Budget, group size, interests (safari, climbing, beach), and specific trip notes.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <FileText className="h-8 w-8 text-accent" />
                2. How We Use Your Information
              </h2>
              <p>
                We use the information we collect primarily to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Create personalized travel proposals and itineraries.</li>
                <li>Respond to your enquiries and provide customer support.</li>
                <li>Process your bookings and coordinate with local partners (hotels, park authorities).</li>
                <li>Send you relevant information about your trip or occasional marketing updates (only if you've opted in).</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <Shield className="h-8 w-8 text-accent" />
                3. Data Sharing and Disclosure
              </h2>
              <p>
                We do not sell your personal data. We only share your information with third parties when necessary to fulfill your travel arrangements, such as:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Hotels, lodges, and camps for reservations.</li>
                <li>National Park authorities (TANAPA, NCAA) for permits.</li>
                <li>Aviation companies for internal flights.</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <Lock className="h-8 w-8 text-accent" />
                4. Data Security
              </h2>
              <p>
                We implement industry-standard security measures to protect your personal information. Your data is transmitted securely via HTTPS and stored in access-controlled environments. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="font-display font-bold text-3xl flex items-center gap-3 text-foreground">
                <Scale className="h-8 w-8 text-accent" />
                5. Your Legal Rights
              </h2>
              <p>
                Depending on your location, you may have rights under data protection laws (such as GDPR) to access, correct, or delete your personal data. You can exercise these rights at any time by contacting us at <strong>info@tanzaniaunwrapped.com</strong>.
              </p>
            </div>

            <div className="pt-12 border-t border-border/50">
              <h3 className="font-display font-bold text-2xl mb-4 text-foreground">Contact Us</h3>
              <p>
                If you have any questions about this Privacy Policy, please contact us:<br />
                <strong>Email:</strong> info@tanzaniaunwrapped.com<br />
                <strong>Office:</strong> Arusha, Tanzania
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default Privacy;
