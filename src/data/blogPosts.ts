export interface BlogPost {
  id: number;
  category: "Safari" | "Kilimanjaro" | "Beaches" | "Culture" | "Travel Tips";
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  slug: string;
  featured?: boolean;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  content: string;
  socialCaptions: string[];
}

export const BLOG_CATEGORIES = ["All", "Safari", "Kilimanjaro", "Beaches", "Culture", "Travel Tips"] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    category: "Safari",
    date: "May 5, 2026",
    readTime: "10 min read",
    title: "Tanzania Wildlife Safari: The Ultimate Guide to the Top Parks",
    excerpt: "Discover Tanzania's best safari experiences. From the vast Serengeti plains to the ancient Ngorongoro Crater, explore Africa's ultimate wildlife destinations.",
    image: "/blog/blog-wildlife-safari.webp",
    slug: "tanzania-wildlife-safari-guide",
    featured: true,
    metaTitle: "Tanzania Wildlife Safari: Top Parks & Safari Tips – Tanzania Unwrapped",
    metaDescription: "Discover Tanzania's best safari experiences. Explore Serengeti, Ngorongoro, Tarangire, and more with our expert guides, wildlife tips, and planning advice.",
    keywords: "Tanzania safari, Serengeti, Ngorongoro, Tarangire, wildlife viewing, big five safari",
    content: `
      <p>Tanzania offers some of Africa’s ultimate wildlife safaris. Travelers can <strong>explore iconic national parks</strong> and witness epic animal migrations. From the vast Serengeti plains to the ancient Ngorongoro Crater, Tanzania’s parks are world-renowned for biodiversity and scenery.</p>
      <p>A safari here means encountering majestic lions, herds of elephants, graceful giraffes, and the famous Great Migration of millions of wildebeest and zebra.</p>
      
      <figure>
        <img src="/blog/blog-wildlife-safari.webp" alt="Safari jeep at sunset in Serengeti" />
        <figcaption>A safari vehicle cruises the Serengeti plains at sunset.</figcaption>
      </figure>

      <h2>Top Safari Destinations</h2>
      <ul>
        <li><strong>Serengeti National Park:</strong> Home to the <em>Great Migration</em>, where around 2 million wildebeest and hundreds of thousands of zebras and gazelles trek in search of food. Serengeti’s endless savannahs also harbor abundant lions, leopards, elephants, and cheetahs.</li>
        <li><strong>Ngorongoro Crater:</strong> A UNESCO World Heritage site, this vast volcanic caldera holds the densest concentration of large mammals on Earth. Visitors can expect to see buffalo, rhinoceros, hippos, and one of Africa’s largest carnivores up close.</li>
        <li><strong>Tarangire National Park:</strong> Known for large elephant populations and towering baobab trees, Tarangire’s dry-season wildlife spectacle rivals the Serengeti. During June–November thousands of zebra, wildebeest and buffalo migrate here to drink at the Tarangire River.</li>
        <li><strong>Lake Manyara National Park:</strong> Famous for tree-climbing lions and flocks of flamingos on its soda lake. Manyara’s diverse habitat supports nearly 1,000 elephants in just 100 sq km.</li>
      </ul>

      <figure>
        <img src="/blog/blog-safari-tips.webp" alt="Wildebeests and safari vehicles in Serengeti" />
        <figcaption>Wildebeest during the Great Migration in Serengeti.</figcaption>
      </figure>

      <h2>Wildlife Highlights & Seasons</h2>
      <p>Expect to see <strong>all of Africa’s big five</strong> (lion, elephant, buffalo, leopard, rhino) and more. Dry season (June–October) is prime safari time: sparse vegetation and shrinking waterholes concentrate game, making animals easier to spot. This also coincides with the Great Migration’s northward journey (July–October). In green season (Nov–May), visitor numbers drop and fresh calves attract predators.</p>
      <ul>
        <li><strong>Birdlife:</strong> Over 500 bird species thrive, from flamingos and pelicans by the lakes to eagles and vultures in the skies.</li>
        <li><strong>Big Cats & Elephants:</strong> Tanzania is legendary for its lion prides and elephant herds. In Tarangire and Serengeti you can see dozens of elephants at once.</li>
        <li><strong>Unique sights:</strong> Don’t miss the rare sight of <strong>tree-climbing lions</strong> in Manyara or the thousands of desert-adapted elephants in Tarangire.</li>
      </ul>

      <h2>Safari Tips & Itineraries</h2>
      <ul>
        <li><strong>Game Drives:</strong> A typical safari involves early morning and late afternoon game drives. Seek an experienced guide who can locate wildlife and ensure safe viewing distances.</li>
        <li><strong>Accommodations:</strong> Tanzania Unwrapped offers options from rugged tented camps to luxury lodges inside parks or under the stars.</li>
        <li><strong>What to Pack:</strong> Neutral-colored clothing, a wide-brimmed hat, high-SPF sunscreen, binoculars, and plenty of water. Nights can be chilly, so a light jacket is wise.</li>
        <li><strong>Health & Safety:</strong> Tanzania requires <strong>Yellow Fever vaccination</strong> (if arriving from risk areas); consider malaria prophylaxis in parks.</li>
      </ul>
    `,
    socialCaptions: [
      "Witness the wonder of Tanzania’s wildlife! 🦁 From the Serengeti migration to Ngorongoro Crater, explore our Safari Guide!",
      "Dreaming of a great African safari? Our Tanzania Safari post covers the best parks and tips for your trip. #Tanzania #Safari",
      "Book your Tanzania safari now and see the Big Five in their natural habitat! Our guide has all the details. 🐘🦓"
    ]
  },
  {
    id: 2,
    category: "Safari",
    date: "May 12, 2026",
    readTime: "8 min read",
    title: "Top Safari Tips & Itineraries for 2026",
    excerpt: "Maximize your safari experience with our expert tips on timing, packing, and choosing the perfect itinerary for your Tanzanian adventure.",
    image: "/blog/blog-safari-tips.webp",
    slug: "top-safari-tips-itineraries",
    metaTitle: "Expert Tanzania Safari Tips & Itineraries | Tanzania Unwrapped",
    metaDescription: "Plan your 2026 Tanzania safari with confidence. Learn about the best times to visit, what to pack, and how to choose the right safari itinerary.",
    keywords: "Tanzania safari tips, safari itineraries, best time for safari, safari packing list",
    content: `
      <p>Planning a safari can be overwhelming, but with the right knowledge, it becomes the trip of a lifetime. We've compiled our best advice to help you navigate the choices and prepare for the savanna.</p>
      <h2>Choosing Your Itinerary</h2>
      <p>Whether you have 3 days or 2 weeks, there's a perfect circuit for you. The Northern Circuit remains the most popular, covering Serengeti, Ngorongoro, and Tarangire. For those seeking solitude, the Southern Circuit (Selous and Ruaha) offers a wilder, more remote experience.</p>
      <h2>Packing for the Bush</h2>
      <p>Layers are your best friend. The mornings are crisp, while the afternoons can be scorching. Stick to neutral colors—khaki, beige, and olive—to blend in and avoid attracting tsetse flies (which are attracted to dark blue and black).</p>
    `,
    socialCaptions: [
      "Planning a safari? Don't leave without reading our top tips for 2026! 🦓",
      "From packing to picking the right park, we've got you covered. #TanzaniaSafari"
    ]
  },
  {
    id: 3,
    category: "Kilimanjaro",
    date: "May 19, 2026",
    readTime: "12 min read",
    title: "Climbing Mount Kilimanjaro: The Ultimate Preparation Guide",
    excerpt: "Everything you need to know to reach the Roof of Africa. We cover routes, altitude sickness, gear, and physical preparation.",
    image: "/blog/blog-kilimanjaro-preparation.webp",
    slug: "climbing-kilimanjaro-guide",
    metaTitle: "Climbing Mount Kilimanjaro: Routes, Tips & Guide – Tanzania Unwrapped",
    metaDescription: "Learn how to climb Africa's highest peak! Explore Kilimanjaro's routes, best times, gear tips, and high-altitude insights in our expert guide.",
    keywords: "Kilimanjaro climb, Kilimanjaro routes, Kilimanjaro altitude sickness, Machame route, best time Kilimanjaro",
    content: `
      <p>Mount Kilimanjaro—Africa’s tallest mountain at 5,895 m—is a bucket-list summit for adventure travelers. Conquering “the Roof of Africa” is non-technical but challenging due to altitude.</p>
      
      <figure>
        <img src="/blog/blog-kilimanjaro-preparation.webp" alt="Tents camped on Kilimanjaro under the Milky Way" />
        <figcaption>Camp under a starry sky on Kilimanjaro.</figcaption>
      </figure>

      <h2>Why Climb Kilimanjaro?</h2>
      <p>Kilimanjaro offers <strong>stunning scenery and cultural insight</strong>: trekkers cross montane forests, alpine moorlands, giant heather, and finally the stark lunar landscapes of the summit zone. At sunrise, views span Tanzania and Kenya, with clouds beneath your feet.</p>

      <h2>Routes to the Summit</h2>
      <ul>
        <li><strong>Machame Route (6-7 days):</strong> A classic, scenic trail with the dramatic Barranco and Arrow glaciers. Uses a “climb high, sleep low” strategy.</li>
        <li><strong>Lemosho Route (7-8 days):</strong> Highly recommended for stunning scenery and good acclimatization.</li>
        <li><strong>Marangu Route (5-6 days):</strong> The only route with hut accommodations. Shorter, but less acclimatization time.</li>
        <li><strong>Northern Circuit:</strong> The longest route with the best acclimatization profile and 360° views.</li>
      </ul>

      <figure>
        <img src="/blog/blog-kilimanjaro-route.webp" alt="Climbers trekking on Kilimanjaro" />
        <figcaption>Hikers ascend Kilimanjaro’s wooded lower slopes.</figcaption>
      </figure>

      <h2>Best Time to Climb & Preparation</h2>
      <p>The two dry seasons are best: January–March and June–October. Physical preparation should start months in advance, focusing on cardiovascular training and multi-day hikes.</p>
    `,
    socialCaptions: [
      "Adventure awaits on Africa’s rooftop! 🏔️ Check out our Kilimanjaro guide for top routes & tips.",
      "Gear up and ‘pole pole’ to the summit! #MountKili"
    ]
  },
  {
    id: 4,
    category: "Kilimanjaro",
    date: "May 26, 2026",
    readTime: "9 min read",
    title: "Which Kilimanjaro Route is Right for You?",
    excerpt: "Comparing the 6 main routes to the summit of Mount Kilimanjaro. Find the path that fits your fitness level and scenery preferences.",
    image: "/blog/blog-kilimanjaro-route.webp",
    slug: "kilimanjaro-routes-comparison",
    metaTitle: "Kilimanjaro Routes Compared | Tanzania Unwrapped",
    metaDescription: "Machame vs Lemosho vs Marangu? We break down the pros and cons of every major route to the summit of Kilimanjaro.",
    keywords: "Kilimanjaro routes, Machame vs Lemosho, Marangu route, Kilimanjaro success rates",
    content: `
      <p>Selecting the right route is the most important decision you'll make for your Kilimanjaro climb. It affects your success rate, your scenery, and your overall experience.</p>
      <h2>Machame: The Popular Choice</h2>
      <p>The Machame route, also known as the Whiskey route, is a beautiful path that provides a high success rate due to its acclimatization profile. However, it can be crowded during peak season.</p>
      <h2>Lemosho: The Scenic Path</h2>
      <p>If you have more time and want the best scenery, Lemosho is our top recommendation. It crosses the Shira Plateau and offers incredible vistas.</p>
    `,
    socialCaptions: [
      "Did you know Kilimanjaro has 6 different hiking routes? We break down the differences. #Kilimanjaro",
      "Which route will you choose? 🏔️"
    ]
  },
  {
    id: 5,
    category: "Beaches",
    date: "June 2, 2026",
    readTime: "8 min read",
    title: "Best Zanzibar & Tanzania Island Beaches: A Paradise Guide",
    excerpt: "Explore Tanzania's stunning beaches—from Zanzibar's white sands to Mafia's coral reefs. Find your perfect tropical escape.",
    image: "/blog/blog-zanzibar-tz-beach.webp",
    slug: "best-zanzibar-beaches-guide",
    metaTitle: "Tanzania Beach Paradise: Zanzibar & Island Beaches Guide – Tanzania Unwrapped",
    metaDescription: "Explore Tanzania's stunning beaches—from Zanzibar's white sands to Mafia's coral reefs. Find tips for snorkeling and island retreats.",
    keywords: "Zanzibar beaches, Tanzania islands, Nungwi beach, Pemba Island, Mafia diving, tropical beaches Tanzania",
    content: `
      <p>Tanzania isn’t just safari and mountains—its <strong>coastal islands</strong> offer some of the world’s most breathtaking beaches. The Zanzibar Archipelago features powder-white sands and warm, clear turquoise waters.</p>
      
      <figure>
        <img src="/blog/blog-zanzibar-tz-beach.webp" alt="Palm-fringed tropical beach in Zanzibar" />
        <figcaption>Nungwi beach on Zanzibar’s north coast.</figcaption>
      </figure>

      <h2>Zanzibar (Unguja) Beaches</h2>
      <ul>
        <li><strong>Nungwi & Kendwa (North):</strong> Famous for vibrant sunsets and clear deep waters. Ideal for swimming at any tide.</li>
        <li><strong>Paje & Jambiani (East):</strong> A kitesurfing hotspot with a laid-back fishing village vibe.</li>
        <li><strong>Matemwe (East):</strong> Quiet shores and the nearby Mnemba Atoll for world-class snorkeling.</li>
      </ul>

      <h2>Pemba & Mafia Islands</h2>
      <p>Pemba is lush and less touristy, perfect for diving. Mafia Island is famous for its marine park and the chance to swim with whale sharks from October to March.</p>
    `,
    socialCaptions: [
      "Sandy toes and coconut drinks! 🌴 Discover Tanzania’s top beaches.",
      "Dreaming of a tropical getaway? Check out our Zanzibar guide! 🏖️"
    ]
  },
  {
    id: 6,
    category: "Culture",
    date: "June 9, 2026",
    readTime: "7 min read",
    title: "Exploring Tanzanian Heritage: Beyond the Safari",
    excerpt: "Immerse yourself in Tanzania's rich cultural tapestry. Meet the Maasai, explore Stone Town, and learn the rhythms of Swahili life.",
    image: "/blog/blog-tanzania-heritage.webp",
    slug: "exploring-tanzanian-heritage",
    metaTitle: "Exploring Tanzanian Culture: People, Traditions & Heritage – Tanzania Unwrapped",
    metaDescription: "Immerse in Tanzania's rich cultural tapestry. Meet the Maasai, visit Zanzibar's Stone Town, and learn local customs.",
    keywords: "Tanzania culture, Maasai traditions, Swahili, Zanzibar Stone Town, African music, cultural experiences Tanzania",
    content: `
      <p>Tanzania’s cultural diversity rivals its natural beauty. Over 120 ethnic groups live here, with traditions rooted in Africa’s Swahili Coast heritage.</p>
      
      <figure>
        <img src="/blog/blog-tanzania-heritage.webp" alt="Maasai women singing and dancing in field" />
        <figcaption>Maasai women performing a traditional dance.</figcaption>
      </figure>

      <h2>The Maasai People</h2>
      <p>The Maasai are iconic pastoralists renowned for their beadwork, jumping dances, and deep connection to the land. A visit to a boma offers insight into their traditional life.</p>

      <h2>Stone Town: A Cultural Crossroads</h2>
      <p>Stone Town in Zanzibar is a UNESCO World Heritage site. Its alleys echo centuries of trade, blending Arab, Indian, and European influences in its architecture and markets.</p>
    `,
    socialCaptions: [
      "Step into Tanzania’s cultural heart! 🇹🇿",
      "From spice markets to drum circles—experience authentic Tanzania. #TanzaniaCulture"
    ]
  },
  {
    id: 7,
    category: "Travel Tips",
    date: "June 16, 2026",
    readTime: "6 min read",
    title: "Essential Tanzania Travel Advice: Visas, Health & Safety",
    excerpt: "Plan your perfect trip with our essential travel tips. Everything you need to know about entry requirements, health, and local etiquette.",
    image: "/blog/blog-travel-essentials.webp",
    slug: "essential-tanzania-travel-tips",
    metaTitle: "Essential Tanzania Travel Tips: Visas, Health & Safety – Tanzania Unwrapped",
    metaDescription: "Plan your perfect Tanzania trip with our travel tips. Learn about visas, vaccinations, local customs, and more.",
    keywords: "Tanzania travel tips, Tanzania visa requirements, Tanzania health, Tanzania safety, packing list Tanzania",
    content: `
      <p>Traveling to Tanzania requires some preparation. From entry requirements and health precautions to cultural norms, being informed makes your journey smoother and safer.</p>
      
      <h2>Visas & Entry</h2>
      <p>All foreign visitors need a tourist visa. Most nationalities can obtain a visa on arrival at major airports, though applying online in advance is recommended. Ensure your passport has at least 6 months validity.</p>
      
      <h2>Health & Safety</h2>
      <p>Tanzania requires a Yellow Fever vaccination if you're coming from an endemic country. Malaria prophylaxis is strongly advised for most travelers. Drink only bottled or boiled water.</p>
      
      <h2>Local Etiquette</h2>
      <p>Tanzanians are warm and friendly. Learning basic Kiswahili phrases like "Jambo" (Hello) and "Asante" (Thank you) goes a long way in building connections.</p>
    `,
    socialCaptions: [
      "Ready for Tanzania? 🇹🇿 Our Travel Tips cover everything you need to know.",
      "Visa on arrival? ✔️ Yellow fever jab? ✔️ Read our guide! #TravelSmart"
    ]
  }
];
