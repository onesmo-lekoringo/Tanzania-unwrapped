import { useParams, Link } from "react-router-dom";
import { destinations } from "@/data/destinations";
import SectionHeader from "@/components/SectionHeader";
import { ArrowLeft, Clock, Calendar, MapPin, CheckCircle2, Navigation } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import NotFound from "./NotFound";

const DestinationDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const destination = destinations.find((d) => d.slug === slug);

  if (!destination) {
    return <NotFound />;
  }

  return (
    <div className="bg-background min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
        <img 
          src={destination.image} 
          alt={destination.title} 
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/90" />
        
        <div className="relative h-full container flex flex-col justify-end pb-16 text-cream">
          <Link 
            to="/destinations" 
            className="inline-flex items-center gap-2 text-cream/80 hover:text-cream transition-colors mb-8 w-fit group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to destinations
          </Link>
          <div className="animate-fade-up">
            <span className="inline-block text-xs md:text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4 bg-ink/40 backdrop-blur-md px-4 py-1.5 rounded-full">
              {destination.eyebrow}
            </span>
            <h1 className="font-display font-black text-huge md:text-mega text-shadow-hero mb-6">
              {destination.title}
            </h1>
            <p className="text-lg md:text-2xl text-cream/90 max-w-3xl leading-relaxed text-balance">
              {destination.description}
            </p>
          </div>
        </div>
      </section>

      {/* QUICK INFO BAR */}
      <ScrollReveal className="border-b border-border bg-muted/30">
        <div className="container py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="flex items-start gap-4">
              <div className="mt-1 h-10 w-10 shrink-0 rounded-full bg-accent/15 text-accent flex items-center justify-center">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Best Time to Visit</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{destination.bestTime.period}</p>
                <p className="text-xs mt-1 text-muted-foreground/70">{destination.bestTime.description}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 h-10 w-10 shrink-0 rounded-full bg-accent/15 text-accent flex items-center justify-center">
                <Navigation className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Geography</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{destination.geography}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 h-10 w-10 shrink-0 rounded-full bg-accent/15 text-accent flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Experience Type</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{destination.badge}</p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* CORE CONTENT */}
      <section className="py-24 md:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-16 md:gap-24">
            <ScrollReveal className="lg:col-span-7">
              <SectionHeader
                eyebrow="The Experience"
                title={`What makes ${destination.title.split(' ')[0]} extraordinary.`}
                align="left"
              />
              <div className="mt-8 prose prose-lg text-muted-foreground leading-relaxed max-w-none">
                <p>{destination.fullDescription}</p>
              </div>

              <div className="mt-16 grid sm:grid-cols-2 gap-12">
                <div>
                  <h3 className="font-display font-bold text-2xl mb-6 text-foreground flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Key Highlights
                  </h3>
                  <ul className="space-y-4">
                    {destination.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-muted-foreground">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl mb-6 text-foreground flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Top Activities
                  </h3>
                  <ul className="space-y-4">
                    {destination.activities.map((a) => (
                      <li key={a} className="flex gap-3 text-muted-foreground">
                        <Clock className="h-5 w-5 text-accent shrink-0" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-5" animation="fade-up" delay={200}>
              <div className="sticky top-32 p-8 md:p-10 bg-muted/40 rounded-3xl border border-border/50">
                <h3 className="font-display font-bold text-3xl mb-4">Wildlife to expect</h3>
                <p className="text-muted-foreground mb-8">
                  {destination.title} is a sanctuary for some of Africa's most remarkable creatures.
                </p>
                <div className="flex flex-wrap gap-2">
                  {destination.wildlife.map((w) => (
                    <span 
                      key={w} 
                      className="px-4 py-2 bg-background border border-border rounded-full text-sm font-semibold text-foreground shadow-sm"
                    >
                      {w}
                    </span>
                  ))}
                </div>
                
                <div className="mt-12 pt-10 border-t border-border">
                  <h4 className="font-bold text-xl mb-4">Ready for your adventure?</h4>
                  <p className="text-sm text-muted-foreground mb-8">
                    Let us tailor a journey to {destination.title} just for you.
                  </p>
                  <Link 
                    to="/plan" 
                    state={{ destination: destination.title }}
                    className="flex items-center justify-center gap-2 bg-accent text-accent-foreground w-full py-4 rounded-xl font-bold hover:shadow-lg transition-all"
                  >
                    Inquire about this destination
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 md:py-32 bg-ink text-cream relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={destination.image} className="w-full h-full object-cover blur-sm" alt="" />
        </div>
        <div className="absolute inset-0 bg-ink/80" />
        
        <div className="container relative z-10">
          <SectionHeader
            title={`See ${destination.title} for yourself.`}
            description="Every journey we plan is unique. Whether you want a luxury lodge on the crater rim or a mobile camp following the big cats, we'll make it happen."
            align="center"
            variant="dark"
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/packages" 
              className="px-10 py-5 bg-accent text-accent-foreground rounded-full font-bold hover:scale-105 transition-transform w-full sm:w-auto"
            >
              View Related Packages
            </Link>
            <Link 
              to="/plan" 
              className="px-10 py-5 bg-transparent border border-cream/30 text-cream rounded-full font-bold hover:bg-cream/10 transition-all w-full sm:w-auto whitespace-nowrap"
            >
              Start Planning Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DestinationDetail;
