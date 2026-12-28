import SectionHeader from "@/components/SectionHeader";
import { Link, useLocation } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Clock, Users, ArrowRight, Mountain, Trees, Waves, Sun, Moon, HelpCircle, ArrowLeft } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
const serengeti = "/serengeti.webp";
const kili = "/mount-kilimanjaro.webp";
const zanzibar = "/zanzibar.avif";
const balloon = "/serengeti.webp";
const maasai = "/maasai-steepe.webp";
const ngorongoro = "/ngorongoro-crater.webp";
const lions = "/serengeti.webp";
const arushaNight = "/night-arushalife (1).webp";
const forodhaniMarket = "/night-forodhani.webp";
const serengetiStars = "/night-serengeti.webp";

const packageCategories = [
  {
    id: "safaris",
    label: "Safaris",
    icon: Trees,
    description: "Witness the Great Migration, the Big Five, and the endless plains of the Serengeti.",
    faqs: [
      { question: "What is the best time for a safari in Tanzania?", answer: "The dry season (June to October) is generally considered the best time for wildlife viewing as animals congregate around water sources. This also coincides with the Great Migration crossings in the Northern Serengeti. However, the 'Green Season' (November to May) offers lush landscapes, fewer crowds, and exceptional bird watching." },
      { question: "What should I pack for my safari?", answer: "Pack lightweight, breathable clothing in neutral colors (khaki, beige, olive). Evenings can be cool, so include a warm fleece or jacket. Essential items include high SPF sunscreen, a wide brimmed hat, insect repellent, binoculars, and a good camera with a zoom lens." },
      { question: "Will I see the 'Big Five'?", answer: "While wildlife sightings are never guaranteed, Tanzania offers some of the best chances in Africa. The Ngorongoro Crater is one of the few places where you can see all five (Lion, Leopard, Elephant, Buffalo, and Rhino) in a single day. Our expert guides are masters at tracking and positioning you for the best possible views." },
      { question: "Are the safari vehicles private or shared?", answer: "All of our primary safari packages feature private 4x4 Land Cruisers with pop up roofs for 360 degree viewing. This ensures you have the freedom to stay at a sighting as long as you wish and enjoy a more intimate, personalized experience with your guide." }
    ],
    packages: [
      { slug: "ndutu-migration", image: "/6-days-ndutu.avif", title: "6 Day Ndutu Great Migration", days: "6 days", group: "Private", from: "$1,500", text: "Witness the calving season in the southern Serengeti and Ndutu area a spectacle of new life." },
      { slug: "mara-river-crossing", image: "/7-days-mara.webp", title: "7 Day Mara River Crossing", days: "7 days", group: "Private", from: "$2,000", text: "The ultimate migration experience: dramatic river crossings and the thundering of 1.5 million hooves." },
      { slug: "grumeti-river-safari", image: "/7-days-grumeti.webp", title: "7 Day Grumeti River Safari", days: "7 days", group: "Private", from: "$2,000", text: "Explore the Western Corridor during the migration's treacherous crossing of the Grumeti River." },
      { slug: "maasai-mara-serengeti", image: "/9-days-mara-serengeti.webp", title: "9 Day Maasai Mara & Serengeti", days: "9 days", group: "Private", from: "$3,000", text: "The complete East African experience, crossing borders to follow the herds through two iconic nations." },
      { slug: "ultimate-bush-beach", image: "/10-days-bush-safari.avif", title: "10 Day Ultimate Bush & Beach", days: "10 days", group: "Couples", from: "$3,500", text: "The perfect balance: a world class safari followed by pure tropical bliss on Zanzibar's white sands." },
      { slug: "ultimate-safari-5d", image: "/5-days-safari.webp", title: "5 Day The Ultimate Safari", days: "5 days", group: "Private", from: "$1,000", text: "A curated journey through Lake Manyara, the Ngorongoro Crater, and the heart of the Serengeti." },
      { slug: "wonderful-tanzania-4d", image: "/4-day-tanzania.webp", title: "4 Day Wonderful Tanzania", days: "4 days", group: "Private", from: "$800", text: "Tarangire, Ngorongoro, and the Serengeti our most popular short duration wildlife circuit." },
      { slug: "amazing-wildlife-3d", image: "/3-day-wildlife.webp", title: "3 Day Amazing Wildlife", days: "3 days", group: "Private", from: "$600", text: "Focus on the giants of Tarangire and the dense wildlife of the iconic Ngorongoro Crater floor." },
      { slug: "popular-wildlife-2d", image: "/2-days-popular.avif", title: "2 Day Popular Wildlife", days: "2 days", group: "Private", from: "$500", text: "A quick but immersive escape to Tanzania's northern highlights perfect for those short on time." },
      { slug: "lake-natron-adventure-2d", image: "/2-days-natron.avif", title: "2 Day Lake Natron Adventure", days: "2 days", group: "Private", from: "$600", text: "Discover the salt crusted shores and pink flamingos in the shadow of Ol Doinyo Lengai volcano." },
      { slug: "safari-kilimanjaro-8d", image: "/8-day-safari-kilimanjaro.webp", title: "8 Day Safari & Kilimanjaro Adventure", days: "8 days", group: "Private", from: "$2,500", text: "The dual thrill: reach the roof of Africa and then recover on the game filled plains of the Serengeti." },
    ]
  },
  {
    id: "kilimanjaro",
    label: "Kilimanjaro",
    icon: Mountain,
    description: "Climb the Roof of Africa via the most scenic and successful routes, guided by our expert local team.",
    faqs: [
      { question: "How difficult is it to climb Kilimanjaro?", answer: "Kilimanjaro is a 'trekking peak,' meaning no technical climbing skills or equipment are required. However, it is physically demanding due to the steep terrain and extreme altitude. A good level of cardiovascular fitness and a strong mental attitude are essential for a successful summit." },
      { question: "What is the summit success rate?", answer: "Success rates depend heavily on the route chosen. Shorter 5 to 6 day routes have lower success rates (around 50 to 60%), while longer 7 to 8 day routes like Lemosho or Machame offer much better acclimatization and success rates exceeding 90% with our expert team." },
      { question: "What gear do you provide?", answer: "We provide high quality four season mountain tents, thick foam sleeping mattresses, all cooking and dining equipment, and emergency oxygen/first aid kits. Personal gear like sleeping bags, down jackets, and trekking poles can be rented from our Arusha base." },
      { question: "How do I prepare for altitude sickness?", answer: "The most important rules are: 'Pole Pole' (go slowly), stay extremely hydrated, and choose a longer route to allow your body more time to adjust. Our guides are trained to monitor your oxygen levels and heart rate daily using pulse oximeters to ensure your safety." }
    ],
    packages: [
      { slug: "machame-7d", image: "/7-days-machame.webp", title: "7 Days Machame Route", days: "7 days", group: "Any", from: "$1,500", text: "The 'Whiskey Route'. Scenic, popular, and offers excellent acclimatization opportunities." },
      { slug: "lemosho-8d", image: "/8-days-lemosho.webp", title: "8 Days Lemosho Route", days: "8 days", group: "Any", from: "$2,000", text: "One of the most scenic and successful routes, traversing the beautiful Shira Plateau." },
      { slug: "rongai-7d", image: "/7-days-rongai.webp", title: "7 Days Rongai Route", days: "7 days", group: "Any", from: "$2,000", text: "The only trail approaching from the north near the Kenyan border. Drier and quieter." },
      { slug: "umbwe-6d", image: "/6-days-umbwe.webp", title: "6 Day Umbwe Route", days: "6 days", group: "Any", from: "$1,500", text: "The most challenging and direct route. Best suited for very fit and experienced climbers." },
      { slug: "umbwe-7d", image: "/7-days-umbwe.webp", title: "7 Days Umbwe Route", days: "7 days", group: "Any", from: "$1,800", text: "A scenic but steep ascent with an extra day to help with altitude adjustment." },
      { slug: "marangu-5d", image: "/5-days-marangu .webp", title: "5 Days Marangu Route", days: "5 days", group: "Any", from: "$1,500", text: "The 'Coca Cola Route'. The classic path with comfortable A frame hut accommodations." },
      { slug: "marangu-6d", image: "/6-days-marangu.webp", title: "6 Days Marangu Route", days: "6 days", group: "Any", from: "$1,700", text: "An extra day on the classic Marangu path for significantly better summit success." },
      { slug: "northern-circuit-8d", image: "/8-day-northen.webp", title: "8 Day Northern Circuit", days: "8 days", group: "Any", from: "$2,500", text: "A long, remote route circling the north of the mountain with unmatched scenery." },
      { slug: "northern-circuit-10d", image: "/10-days-northern.webp", title: "10 Day Northern Circuit", days: "10 days", group: "Any", from: "$3,000", text: "The ultimate Kilimanjaro experience with the best possible acclimatization schedule." },
      { slug: "lemosho-6d", image: "/6-days-lemosho.webp", title: "6 Days Lemosho Route", days: "6 days", group: "Any", from: "$2,000", text: "A faster version of the beautiful Lemosho path for those with limited time." },
      { slug: "rongai-6d", image: "/6-days-rongai.webp", title: "6 Days Rongai Route", days: "6 days", group: "Any", from: "$1,800", text: "Quick access via the quiet northern slopes near the border with Kenya." },
    ]
  },
  {
    id: "zanzibar",
    label: "Zanzibar",
    icon: Waves,
    description: "Crystal clear waters, white sand beaches, and the ancient stone streets of Zanzibar.",
    faqs: [
      { question: "When is the best time to visit Zanzibar?", answer: "The dry season from June to October is ideal for beaches. December to February is also excellent, offering warm waters perfect for snorkeling and diving. Avoid the long rains in April and May." },
      { question: "Do I need malaria prophylaxis?", answer: "Yes, Zanzibar is in a malaria risk zone. We strongly advise all travelers to consult their doctor about prescription prophylaxis before traveling and use mosquito repellent in the evenings." },
      { question: "What should I pack for the island?", answer: "Light, breathable cotton clothing is best. Bring swimwear, reef safe sunscreen, a sunhat, and sunglasses. For Stone Town tours, please bring modest clothing that covers shoulders and knees." },
      { question: "Is the water safe to drink?", answer: "Tap water is not safe to drink. We provide bottled or purified water during all tours and at our recommended hotels. Ice in major resorts is typically made from purified water." }
    ],
    packages: [
      { slug: "honeymoon-escape-10d", image: "/10-days-honeyman.webp", title: "10 Day Honeymoon Escape", days: "10 days", group: "Couples", from: "$2,000", text: "A romantic blend of Serengeti safari and Zanzibar's white sand beaches." },
      { slug: "zanzibar-safari-extension-6d", image: "/6-days-safari.webp", title: "6 Day Safari Extension", days: "6 days", group: "Private", from: "$800", text: "The perfect beach wrap-up after your safari adventure." },
      { slug: "zanzibar-family-adventure-7d", image: "/7-days-family.webp", title: "7 Day Family Adventure", days: "7 days", group: "Family", from: "$2,500", text: "Wildlife, spice farms, and beach fun tailored for all ages." },
      { slug: "zanzibar-spice-culture-5d", image: "/5-days-spice-culture.webp", title: "5 Day Spice & Culture", days: "5 days", group: "Private", from: "$500", text: "Immerse yourself in the heritage, flavors, and rhythms of the island." },
    ]
  },
  {
    id: "day-trips",
    label: "Day Trips",
    icon: Sun,
    description: "Short on time but big on adventure discover the beauty around Arusha and beyond in a single day.",
    faqs: [
      { question: "Are meals included in the day trips?", answer: "Yes, all of our day trips include either a high quality picnic lunch box or a hot local meal in a community setting, along with bottled mineral water throughout the day." },
      { question: "Where is the meeting point?", answer: "We provide door to door service! We will pick you up and drop you off at any hotel or guesthouse within Arusha or Moshi city limits at no extra cost." },
      { question: "What should I bring on a day trip?", answer: "We recommend comfortable walking shoes, a hat, sunscreen, sunglasses, a light sweater, and your camera. If visiting waterfalls or hot springs, don't forget your swimwear and a towel!" },
      { question: "Can these trips be customized?", answer: "Absolutely. Since our day trips are private, we can adjust the pace and focus to suit your interests, whether you're a keen birdwatcher, photographer, or culture enthusiast." }
    ],
    packages: [
      { slug: "oluway-farms-day-trip", image: "/ouluway.webp", title: "Oluway Farm Ranch Experience", days: "1 day", group: "Private", from: "$110", text: "Experience traditional Tanzanian ranching and rural culture in the beautiful countryside." },
      { slug: "lake-eyasi-cultural", image: "/day-eyasi.webp", title: "Lake Eyasi Cultural Day Trip", days: "1 day", group: "Private", from: "$125", text: "Step back in time with the Hadzabe hunter gatherers and Datoga blacksmiths on the lake shores." },
      { slug: "materuni-coffee-waterfalls", image: "/day-materuni..webp", title: "Materuni Coffee & Waterfalls", days: "1 day", group: "Private", from: "$70", text: "Hike to the 80m Materuni Waterfall and craft your own organic coffee with the Chagga community." },
      { slug: "tarangire-day-trip", image: "/day-tarangire.webp", title: "Tarangire National Park", days: "1 day", group: "Private", from: "$180", text: "Gigantic baobabs and the highest concentration of elephants in East Africa, all in a day's drive." },
      { slug: "arusha-national-park-day-trip", image: "/day-arusha.webp", title: "Arusha National Park", days: "1 day", group: "Private", from: "$200", text: "A diverse ecosystem featuring walking safaris, pink flamingos, and rare black and white colobus monkeys." },
      { slug: "chemka-hot-springs-day-trip", image: "/day-chemka.avif", title: "Chemka Hot Springs", days: "1 day", group: "Private", from: "$85", text: "Relax in the turquoise waters of this hidden tropical oasis, a perfect escape from the dust." },
    ]
  },
  {
    id: "night-life",
    label: "Night Life",
    icon: Moon,
    description: "Experience the vibrant culture, night markets, and star filled skies of Tanzania after the sun goes down.",
    faqs: [
      { question: "Is it safe to explore at night?", answer: "Yes, safety is our top priority. You will be accompanied by a professional local guide and travel in a private vehicle. We only visit vetted, reputable venues that we know well." },
      { question: "What should I wear for a night tour?", answer: "Smart casual is generally best. For Arusha nightlife, you can dress up a bit more. For the Forodhani market, casual and comfortable clothing is ideal." },
      { question: "Are drinks and food included?", answer: "Most night tours include a set meal or specific tastings. Standard drinks are included in our higher tiers, but additional beverages are typically paid for individually at the venues." },
      { question: "What time do the night tours end?", answer: "City and market tours typically conclude around 10:00 PM to 11:00 PM. The Serengeti Star Gazing is an overnight experience where you stay in a luxury camp." }
    ],
    packages: [
      { slug: "arusha-night-tour", image: "/night-arushalife.webp", title: "Arusha Night Tour", days: "4 to 5 hours", group: "Private", from: "$70", text: "Feel the pulse of Arusha after dark. Rooftop cocktails, local breweries, and live Afrobeat in the safari capital." },
      { slug: "forodhani-night-market", image: "/night-forodhani.webp", title: "Forodhani Night Market", days: "2 to 3 hours", group: "Any", from: "$45", text: "Zanzibar's legendary street food safari. Taste Zanzibar pizza, urojo soup, and fresh seafood by the ocean." },
      { slug: "serengeti-star-gazing", image: "/night-serengeti.webp", title: "Serengeti Star Gazing", days: "1 night", group: "Private", from: "$350", text: "A celestial safari under the world's clearest skies. Milky Way views, telescopes, and the sounds of the wild." },
    ]
  }
];

const Packages = () => {
  const location = useLocation();
  const defaultTab = location.state?.category || "safaris";

  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-24 bg-background">
        <div className="container max-w-4xl">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to home
          </Link>
          <ScrollReveal className="text-center">
            <SectionHeader
              eyebrow="Our Packages"
              title="Hand crafted journeys, never off the shelf."
              description="Every itinerary below is a starting point. Choose a category to explore our most loved journeys, or let us shape one uniquely for you."
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className="container">
          <Tabs defaultValue={defaultTab} className="w-full">
            <ScrollReveal className="flex justify-center mb-16" animation="fade-up" delay={200}>
              <TabsList className="h-auto p-1.5 bg-muted/40 backdrop-blur-sm border border-border/50 rounded-2xl flex flex-wrap md:grid md:grid-cols-5 w-full max-w-4xl justify-center items-stretch">
                {packageCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="rounded-xl py-3 md:py-4 px-3 flex-1 min-w-[120px] max-w-[160px] md:max-w-none md:min-w-0 md:flex-none flex flex-col items-center gap-2 transition-all data-[state=active]:bg-background data-[state=active]:shadow-lg"
                  >
                    <category.icon className="h-5 w-5 md:h-6 md:w-6 shrink-0" />
                    <span className="font-display font-semibold text-sm md:text-lg text-center leading-tight whitespace-normal">{category.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </ScrollReveal>

            {packageCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="text-center mb-12 max-w-2xl mx-auto">
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                  {category.packages.map((p, i) => (
                    <ScrollReveal key={p.title} animation="fade-up" delay={i * 50}>
                      <article className="group bg-card rounded-3xl overflow-hidden shadow-elegant hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 flex flex-col border border-border/40 h-full relative">
                        <div className="aspect-[4/3] overflow-hidden relative">
                          <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
                          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-500" />
                          
                          {/* Floating Price Tag */}
                          <div className="absolute top-5 right-5 z-10">
                            <div className="bg-background/90 backdrop-blur-md border border-white/20 px-4 py-2 rounded-2xl shadow-xl flex flex-col items-end">
                              <span className="text-[8px] uppercase tracking-widest font-black text-muted-foreground">From</span>
                              <span className="text-xl font-display font-black text-foreground">{p.from}</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-8 md:p-10 flex-1 flex flex-col">
                          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-black text-accent mb-5">
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/5 rounded-full border border-accent/10">
                              <Clock className="h-3 w-3" /> {p.days}
                            </span>
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-muted rounded-full border border-border/50 text-muted-foreground">
                              <Users className="h-3 w-3" /> {p.group}
                            </span>
                          </div>

                          <h3 className="font-display font-black text-2xl md:text-3xl mb-4 leading-[1.1] text-foreground group-hover:text-accent transition-colors duration-300">
                            {p.title}
                          </h3>
                          
                          <p className="text-muted-foreground leading-relaxed flex-1 text-sm md:text-base line-clamp-3 mb-8">
                            {p.text}
                          </p>
                          
                          <div className="flex flex-col gap-3">
                            <Link 
                                to={`/packages/${p.slug}`}
                                state={{ category: category.id }}
                                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-primary/90 transition-all shadow-lg active:scale-95"
                              >
                                View Detailed Itinerary
                            </Link>
                            
                            <Link 
                              to="/plan" 
                              state={{ 
                                package: { 
                                  title: p.title, 
                                  price: p.from, 
                                  duration: p.days, 
                                  comfort: category.label,
                                  slug: p.slug,
                                  categoryId: category.id
                                } 
                              }}
                              className="w-full inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] transition-all shadow-xl hover:shadow-accent/40 hover:-translate-y-1 active:scale-95"
                            >
                              Enquire Now <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    </ScrollReveal>
                  ))}
                </div>

                {/* CATEGORY SPECIFIC FAQS */}
                {category.faqs && (
                  <div className="mt-24 max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                      <h3 className="font-display font-bold text-3xl mb-4">Frequently Asked Questions</h3>
                      <p className="text-muted-foreground">Common questions about our {category.label.toLowerCase()} experiences.</p>
                    </div>
                    <Accordion type="single" collapsible className="w-full space-y-4">
                      {category.faqs.map((faq, idx) => (
                        <AccordionItem 
                          key={idx} 
                          value={`${category.id}-${idx}`} 
                          className="border border-border/50 rounded-2xl px-6 bg-muted/20"
                        >
                          <AccordionTrigger className="hover:no-underline font-semibold py-6 text-left">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-ink text-cream relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 bg-accent/5 rounded-full blur-3xl" />
        
        <div className="container relative z-10 text-center">
          <SectionHeader
            title="Don't see exactly what you want?"
            description="Most of our travellers start with a blank page. Tell us your dates, your dreams, and your budget we'll handle the rest."
            align="center"
            variant="dark"
          />
          <Link to="/plan" className="mt-12 inline-flex items-center gap-2 px-10 py-5 rounded-full bg-accent text-accent-foreground font-bold hover:bg-accent/90 transition-all shadow-xl hover:-translate-y-1">
            Design my trip <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Packages;
