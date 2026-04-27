import { useParams, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { packageDetails } from "@/data/packageDetails";
import SectionHeader from "@/components/SectionHeader";
import { ArrowLeft, Clock, Mountain, Trophy, CheckCircle2, XCircle, ArrowRight, MapPin, Info } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import NotFound from "./NotFound";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PackageDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const pkg = packageDetails[slug || ""];
  const categoryId = location.state?.category;

  if (!pkg) {
    return <NotFound />;
  }

  useEffect(() => {
    if (pkg.seo) {
      document.title = pkg.seo.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", pkg.seo.description);
      }
    } else {
      document.title = `${pkg.title} | Tanzania Unwrapped`;
    }
    
    // Cleanup to reset title/meta when leaving the page
    return () => {
      document.title = "Tanzania Unwrapped — Where Adventure Has No Limits";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", "Tailor made safaris, Kilimanjaro climbs and Zanzibar escapes with Tanzania Unwrapped.");
      }
    };
  }, [pkg]);

  return (
    <div className="bg-background min-h-screen">
      {pkg.structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(pkg.structuredData)}
        </script>
      )}
      {/* HERO SECTION */}
      <section className="relative h-[70vh] min-h-[550px] w-full overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.title} 
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink/90" />
        
        <div className="relative h-full container flex flex-col justify-end pb-16 pt-32 md:pt-40 lg:pt-48 text-cream">
          <div className="animate-fade-up max-w-5xl">
            <h1 className="font-display font-black text-4xl md:text-6xl lg:text-8xl leading-[0.9] text-shadow-hero mb-6 text-balance">
              {pkg.title}
            </h1>
            <p className="text-lg md:text-xl text-cream/90 max-w-3xl leading-relaxed text-balance">
              {pkg.description}
            </p>
          </div>
        </div>
      </section>

      {/* QUICK STATS BAR */}
      <section className="border-b border-border bg-muted/30 sticky top-20 md:top-24 z-40 backdrop-blur-md">
        <div className="container py-6 md:py-8">
          <div className="grid grid-cols-2 lg:flex lg:flex-wrap justify-between gap-x-4 gap-y-8 lg:gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Duration</p>
                <p className="font-bold text-foreground text-sm md:text-base">{pkg.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Mountain className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Difficulty</p>
                <p className="font-bold text-foreground text-sm md:text-base">{pkg.difficulty}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Success Rate</p>
                <p className="font-bold text-foreground text-sm md:text-base">High</p>
              </div>
            </div>
            <div className="flex items-center gap-4 md:gap-8 lg:border-l lg:border-border lg:pl-8 col-span-2 sm:col-span-1 justify-between sm:justify-start">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Starting from</p>
                <p className="font-display font-black text-xl md:text-2xl text-foreground">{pkg.price}</p>
              </div>
              <Link 
                to="/plan" 
                state={{ package: { title: pkg.title, price: pkg.price, duration: pkg.duration, slug: pkg.slug, categoryId: categoryId } }}
                className="bg-accent text-accent-foreground px-6 md:px-8 py-2.5 md:py-3 rounded-full font-bold hover:shadow-lg transition-all whitespace-nowrap text-sm md:text-base"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TABS CONTENT */}
      <section className="py-24 md:py-32">
        <div className="container">
          <Link 
            to="/packages" 
            state={{ category: categoryId }}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to all tours
          </Link>
          <Tabs defaultValue="itinerary" className="w-full">
            <ScrollReveal className="flex justify-center mb-16" animation="fade-up">
              <TabsList className="h-auto p-1 bg-muted/50 border border-border/50 rounded-2xl">
                <TabsTrigger value="itinerary" className="rounded-xl px-8 py-3 data-[state=active]:bg-background data-[state=active]:shadow-md">
                  Itinerary
                </TabsTrigger>
                <TabsTrigger value="highlights" className="rounded-xl px-8 py-3 data-[state=active]:bg-background data-[state=active]:shadow-md">
                  Highlights
                </TabsTrigger>
                <TabsTrigger value="inclusions" className="rounded-xl px-8 py-3 data-[state=active]:bg-background data-[state=active]:shadow-md">
                  What's Included
                </TabsTrigger>
              </TabsList>
            </ScrollReveal>

            {/* ITINERARY TAB */}
            <TabsContent value="itinerary" className="animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="max-w-4xl mx-auto">
                <div className="grid gap-12 relative">
                  {/* Vertical Line */}
                  <div className="absolute left-[15px] top-4 bottom-4 w-px bg-border md:left-1/2 md:-translate-x-px" />
                  
                  {pkg.itinerary.map((day, idx) => (
                    <div key={day.day} className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      {/* Connection Dot */}
                      <div className="absolute left-[15px] top-6 w-8 h-8 rounded-full bg-background border-4 border-accent z-10 md:left-1/2 md:-translate-x-4 shadow-sm" />
                      
                      {/* Day Number Label */}
                      <div className="ml-12 md:ml-0 md:w-1/2 flex items-center md:justify-end md:px-12">
                         <div className={`pt-2 md:pt-0 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                            <span className="text-accent font-black text-2xl md:text-4xl block mb-1">{day.day}</span>
                            <div className="flex flex-wrap gap-x-4 gap-y-1">
                              {day.distance && <span className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground font-semibold">{day.distance}</span>}
                              {day.time && <span className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground font-semibold">{day.time}</span>}
                            </div>
                         </div>
                      </div>

                      {/* Content Card */}
                      <div className="ml-12 md:ml-0 md:w-1/2">
                        <div className="bg-card p-8 md:p-10 rounded-3xl border border-border/50 shadow-elegant">
                          <h3 className="font-display font-bold text-2xl mb-4 text-foreground">{day.title}</h3>
                          <p className="text-muted-foreground leading-relaxed mb-6">
                            {day.description}
                          </p>
                          <div className="flex flex-wrap gap-4 pt-6 border-t border-border/50">
                            {day.elevation && (
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Mountain className="h-4 w-4 text-accent" />
                                <span>Altitude: {day.elevation}</span>
                              </div>
                            )}
                            {day.accommodation && !["departure", "n/a", "none"].includes(day.accommodation.toLowerCase()) && (
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <MapPin className="h-4 w-4 text-accent" />
                                <span>
                                  Lodge:{" "}
                                  {day.accommodationUrl ? (
                                    <a 
                                      href={day.accommodationUrl} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="text-accent hover:underline font-bold transition-all"
                                    >
                                      {day.accommodation}
                                    </a>
                                  ) : (
                                    day.accommodation
                                  )}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* HIGHLIGHTS TAB */}
            <TabsContent value="highlights" className="animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                {pkg.highlights.map((highlight, idx) => (
                  <div key={idx} className="bg-muted/30 p-8 rounded-3xl border border-border/50 flex gap-4">
                    <div className="h-8 w-8 shrink-0 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                      {idx + 1}
                    </div>
                    <p className="text-lg font-medium leading-relaxed">{highlight}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* INCLUSIONS TAB */}
            <TabsContent value="inclusions" className="animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
                <div>
                  <h3 className="font-display font-bold text-3xl mb-8 flex items-center gap-3">
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                    What's Included
                  </h3>
                  <ul className="space-y-4">
                    {pkg.included.map((item, idx) => (
                      <li key={idx} className="flex gap-4 p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display font-bold text-3xl mb-8 flex items-center gap-3">
                    <XCircle className="h-8 w-8 text-red-500" />
                    What's Not Included
                  </h3>
                  <ul className="space-y-4">
                    {pkg.excluded.map((item, idx) => (
                      <li key={idx} className="flex gap-4 p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                        <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-24 md:py-32 bg-ink text-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2" />
        <div className="container relative z-10 text-center max-w-3xl">
          <SectionHeader
            eyebrow="Adventure Awaits"
            title={`Summon the Strength for the ${pkg.title}`}
            description="Our expert guides have a 98% summit success rate on this route. Let's make you one of them."
            align="center"
            variant="dark"
          />
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/plan" 
              state={{ package: { title: pkg.title, slug: pkg.slug, categoryId: categoryId } }}
              className="px-10 py-5 bg-accent text-accent-foreground rounded-full font-bold hover:scale-105 transition-transform w-full sm:w-auto shadow-xl"
            >
              Start Planning This Trek
            </Link>
            <Link 
              to="/contact" 
              className="px-10 py-5 bg-transparent border border-cream/30 text-cream rounded-full font-bold hover:bg-cream/10 transition-all w-full sm:w-auto"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PackageDetail;
