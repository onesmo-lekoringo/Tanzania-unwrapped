import DestinationCard from "@/components/DestinationCard";
import SectionHeader from "@/components/SectionHeader";
import { destinations } from "@/data/destinations";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const Destinations = () => {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-24 bg-background">
        <div className="container">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to home
          </Link>
          <ScrollReveal>
            <SectionHeader
              eyebrow="Destinations"
              title="A world of destinations, unwrapped in one journey"
              description="Why choose between the thrill of the wild and the calm of the coast? Unwrap a collection of destinations that span from the legendary Big Five territories to the hidden coral atolls of the east"
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {destinations.map((d, i) => (
            <ScrollReveal key={d.slug} animation="fade-up" delay={i * 100}>
              <DestinationCard 
                {...d} 
                href={`/destinations/${d.slug}`} 
              />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
};

export default Destinations;
