import { Link } from "react-router-dom";
import { ArrowRight, Compass, Heart, Leaf, Users } from "lucide-react";
const hero = "/mount-kilimanjaro.webp";
const serengeti = "/serengeti.webp";
const zanzibar = "/zanzibar.webp";
const maasai = "/maasai-steepe.webp";
const lions = "/serengeti.webp";
const ngorongoro = "/ngorongoro-crater.webp";
const balloon = "/serengeti.webp";
import DestinationCard from "@/components/DestinationCard";
import SectionHeader from "@/components/SectionHeader";
import MonthGuide from "@/components/MonthGuide";
import { BLOG_POSTS } from "@/data/blogPosts";
import BlogCard from "@/components/BlogCard";
import ReviewsSection from "@/components/ReviewsSection";
import { ScrollReveal } from "@/components/ScrollReveal";

const Index = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <img 
          src="/hero-giraffe.webp" 
          alt="Tanzania Unwrapped Safari Experience" 
          className="absolute inset-0 w-full h-full object-cover" 
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/80" />
        <div className="relative h-full container flex flex-col justify-end pb-20 md:pb-28 text-cream">
          <div className="max-w-5xl animate-fade-up">
            <h1 className="font-display font-black text-mega text-shadow-hero text-balance">
              Tanzania,<br />unwrapped.
            </h1>
            <p className="mt-8 text-lg md:text-2xl text-cream/90 max-w-2xl leading-relaxed">
              From the snows of Kilimanjaro to the spice islands of Zanzibar discover a country
              that moves you, guided by the people who know it best.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/packages" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors">
                Explore packages <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/destinations" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-cream/40 text-cream hover:bg-cream/10 backdrop-blur transition-colors font-semibold">
                Browse destinations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 md:py-36 bg-background">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Karibu Tanzania"
              title="A land of giants — wide open and waiting."
              description="Tanzania is more than a destination. It is the great migration thundering across the Serengeti, the silence of a Kilimanjaro sunrise, the turquoise hush of the Indian Ocean. We wrap it all into journeys that feel like your own."
            />
          </ScrollReveal>
        </div>
      </section>

      {/* DESTINATIONS GRID — Land of the Big Five */}
      <section className="pb-24 md:pb-36">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Destinations"
              title="Unwrap Destinations from the Savanna to the Sea."
              description="From the legendary Big Five on the plains of the Serengeti to the turquoise waters of Zanzibar, discover the iconic landscapes that define Tanzania."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 auto-rows-min mt-14">
            <ScrollReveal animation="fade-up" delay={100}>
              <DestinationCard
                image="/serengeti.webp"
                eyebrow="Northern Circuit"
                title="The Serengeti"
                description="Two million wildebeest thunder across 30,000 km² of open savanna in the world's greatest wildlife spectacle."
                href="/destinations/serengeti"
                size="tall"
                badge="Best: Jun to Oct"
                highlights={["Great Migration", "Big Five", "Hot Air Balloons", "Maasai Culture"]}
              />
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={200}>
              <DestinationCard
                image="/zanzibar.webp"
                eyebrow="Indian Ocean"
                title="Zanzibar"
                description="A UNESCO World Heritage archipelago where Arab, Persian and Swahili cultures blend beneath swaying palms."
                href="/destinations/zanzibar"
                size="tall"
                badge="Best: Jun to Feb"
                highlights={["Spice Tours", "Stone Town", "Coral Reefs", "Dolphin Safaris"]}
              />
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={300}>
              <DestinationCard
                image="/ngorongoro-crater.webp"
                eyebrow="UNESCO Heritage"
                title="Ngorongoro Crater"
                description="The world's largest intact volcanic caldera a self contained Eden sheltering 25,000 animals year round."
                href="/destinations/ngorongoro"
                size="tall"
                badge="Year round"
                highlights={["Black Rhino", "Flamingos", "Lion Prides", "Crater Floor Drive"]}
              />
            </ScrollReveal>
          </div>
          <ScrollReveal className="mt-12 text-center" delay={400}>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
            >
              Explore all destinations <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 md:py-36 bg-muted/40">
        <div className="container">
          <ScrollReveal>
            <SectionHeader
              eyebrow="Why travel with us"
              title="Locally rooted. Quietly luxurious. Always honest."
            />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">
            {[
              { icon: Heart, title: "Tanzanian owned", text: "Run by Tanzanians, employing Tanzanians. Your money stays where it should." },
              { icon: Compass, title: "Tailor made", text: "No cookie cutter itineraries. We build your trip around how you want to feel." },
              { icon: Users, title: "Expert guides", text: "Naturalist trained, multilingual, deeply curious and exceptional company." },
              { icon: Leaf, title: "Light footprint", text: "We partner with conservancies and lodges that protect what we love." },
            ].map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 100} animation="fade-up">
                <div className="bg-background rounded-2xl p-8 shadow-card h-full">
                  <div className="h-12 w-12 rounded-full bg-accent/15 text-accent flex items-center justify-center mb-5">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-semibold text-2xl mb-3">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MONTH GUIDE */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container">
          <SectionHeader
            eyebrow="When to go"
            title="A country for all seasons."
            description="Whether you're chasing the Great Migration or looking for the perfect beach weather in Zanzibar, our month by month guide helps you find your perfect moment in Tanzania."
          />
          <div className="mt-16">
            <MonthGuide />
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <ReviewsSection />

      {/* EXPERIENCE STRIP */}
      <section className="relative py-32 md:py-56 overflow-hidden group">
        <img 
          src="/tz-vehicle.webp" 
          alt="Tanzania Unwrapped Adventure Vehicle" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[5s] group-hover:scale-110" 
          loading="lazy" 
        />
        <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/50 transition-colors duration-1000" />
        
        {/* Subtle texture overlay to add depth */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] pointer-events-none" />

        <div className="relative container z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-3 mb-8">
                <span className="h-px w-12 bg-accent" />
                <span className="text-xs md:text-sm uppercase tracking-[0.5em] text-accent font-bold">The Journey Begins</span>
                <span className="h-px w-12 bg-accent" />
              </div>
              
              <h2 className="font-display font-black text-mega md:text-huge text-cream text-shadow-hero mb-8 leading-[0.9] md:leading-[0.85] tracking-tighter">
                Where adventure <br /> has no limits.
              </h2>
              
              <p className="text-cream/90 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed mb-12 text-balance">
                Our custom built fleet is your gateway to the untamed. 
                Because the best stories are found where the pavement ends.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link 
                  to="/plan" 
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-12 py-6 rounded-full bg-accent text-accent-foreground font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-2xl hover:shadow-accent/40"
                >
                  Start planning <ArrowRight className="h-4 w-4" />
                </Link>
                <Link 
                  to="/about" 
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-12 py-6 rounded-full bg-white/5 backdrop-blur-md text-white font-bold border border-white/20 hover:bg-white/10 transition-all"
                >
                  Learn about us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE EXPERIENCE */}
      <section className="py-24 md:py-36">
        <div className="container grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="rounded-2xl overflow-hidden shadow-elegant aspect-[4/5]">
            <img src="/ouluway.webp" alt="Traditional herder at Oluway Farms" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div>
            <SectionHeader
              eyebrow="Signature experience"
              title="Beyond safari. Into the ranch."
              description="Step into the untamed interior of Tanzania's countryside at Oluway Farms. Walk alongside local herders, experience authentic pastoral traditions, and savor a farm to table feast cooked over an open flame. This is where the quiet of the land speaks louder than words."
            />
            <Link to="/packages/oluway-farms-day-trip" className="mt-8 inline-flex items-center gap-2 text-accent font-semibold uppercase tracking-wider text-sm group">
              Explore the ranch experience <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
      {/* BLOG PREVIEW */}
      <section className="py-24 md:py-36 bg-muted/30">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-block text-xs uppercase tracking-[0.3em] text-accent mb-4 font-bold">
                Our Journal
              </span>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground leading-tight">
                Latest from our Journal.
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-widest text-xs hover:gap-3 transition-all pb-2 border-b-2 border-accent"
            >
              View all stories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <BlogCard
                key={post.id}
                image={post.image}
                category={post.category}
                date={post.date}
                readTime={post.readTime}
                title={post.title}
                excerpt={post.excerpt}
                slug={post.slug}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
