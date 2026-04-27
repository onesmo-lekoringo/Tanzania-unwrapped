import SectionHeader from "@/components/SectionHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
const maasai = "/maasai-steepe.webp";
const ngorongoro = "/ngorongoro-crater.webp";

const About = () => {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-24 bg-background">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="About"
              title="A Tanzanian story, told by Tanzanians."
              description="Tanzania Unwrapped was born in Arusha, at the foot of Mount Meru, with a simple belief: the best way to experience this country is alongside the people who love it most."
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <ScrollReveal animation="fade-in" className="rounded-2xl overflow-hidden shadow-elegant aspect-[4/5]">
            <img  src="/about-king.avif"alt="Maasai community at sunset" loading="lazy" className="w-full h-full object-cover" />
          </ScrollReveal>
          <ScrollReveal className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <h3 className="font-display font-bold text-4xl md:text-5xl text-foreground">Our story</h3>
            <p>
              Tanzania Unwrapped is built around one idea: travel in Tanzania should feel personal, thoughtful, and real.
            </p>
            <p>
              Every journey is carefully designed from Serengeti safari tours and Ngorongoro Crater experiences to Kilimanjaro climbs, Zanzibar beach escapes, and authentic cultural encounters. The focus is not on volume, but on quality, detail, and creating tailor made trips that fit each traveller naturally.
            </p>
            <p>
              Rather than offering fixed packages, every itinerary is shaped around pace, interest, and experience blending iconic destinations with more authentic, off the path moments. The result is travel that feels less like a tour and more like a genuine connection to Tanzania.
            </p>
            <p>
              Tanzania Unwrapped offers a more intentional way to explore where wildlife, landscapes, and culture come together in a journey that is seamless, immersive, and truly unforgettable.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-muted/40">
        <div className="container">
          <SectionHeader eyebrow="What we believe" title="Three quiet promises." />
          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {[
              { n: "01", t: "Honesty over hype", d: "We'll tell you when a lodge isn't worth it, when a season isn't right, and when to spend less." },
              { n: "02", t: "Time over tickboxes", d: "Slow safaris beat rushed ones. We design days that breathe." },
              { n: "03", t: "People over packages", d: "You'll always have a real person on WhatsApp not a call centre." },
            ].map((p) => (
              <div key={p.n} className="bg-background rounded-2xl p-10 shadow-card">
                <div className="text-accent font-display font-bold text-5xl mb-4">{p.n}</div>
                <h4 className="font-display font-semibold text-2xl mb-3">{p.t}</h4>
                <p className="text-muted-foreground leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 md:py-48 overflow-hidden">
        <img src={ngorongoro} alt="Ngorongoro Crater panorama" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative container text-center text-cream">
          <p className="font-display italic text-2xl md:text-4xl max-w-4xl mx-auto leading-snug text-balance">
            "Heinrich and his team didn't just give us a safari. They gave us a side of Tanzania we
            could never have found alone."
          </p>
          <p className="mt-6 text-cream/75 uppercase tracking-[0.25em] text-sm">Sarah & James, UK</p>
        </div>
      </section>
    </>
  );
};

export default About;
