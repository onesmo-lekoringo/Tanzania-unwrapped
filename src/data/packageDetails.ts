const kili = "/mount-kilimanjaro.webp";
const ngorongoro = "/ngorongoro-crater.webp";
const serengeti = "/serengeti.webp";
const zanzibar = "/zanzibar.webp";
const lions = "/serengeti.webp";
const maasai = "/maasai-steepe.webp";
const balloon = "/serengeti.webp";
const arushaNight = "/night-arushalife (1).webp";
const forodhaniMarket = "/night-forodhani.webp";
const serengetiStars = "/night-serengeti.webp";

export interface ItineraryDay {
  day: string;
  title: string;
  description: string;
  distance?: string;
  time?: string;
  elevation?: string;
  accommodation?: string;
  accommodationUrl?: string;
}

export interface PackageDetail {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  duration: string;
  difficulty: "Easy" | "Moderate" | "Challenging" | "Expert";
  price: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  seo?: {
    title: string;
    description: string;
    keywords: string;
  };
  structuredData?: any;
}

export const packageDetails: Record<string, PackageDetail> = {
  "machame-7d": {
    slug: "machame-7d",
    title: "7 Day Machame Route Expedition",
    subtitle: "The Legendary 'Whiskey Route'",
    description: "The 7 day Machame Route is widely considered the most scenic trail to the summit of Mount Kilimanjaro. Known for its 'walk high, sleep low' topography, it offer excellent acclimatization, making it a favorite for those seeking the highest success rates. You'll traverse through five distinct climate zones, from lush rainforest to the arctic summit of Uhuru Peak.",
    image: "/7-days-machame.webp",
    duration: "7 Days",
    difficulty: "Challenging",
    price: "$1,500",
    highlights: [
      "Optimal acclimatization via the 'walk high, sleep low' profile",
      "Spectacular views of the Shira Plateau and Barranco Wall",
      "Traversing five distinct ecological zones in one week",
      "Stunning sunrise from Uhuru Peak, the roof of Africa"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Upon arrival at Kilimanjaro International Airport (JRO), you will be met by our representative and transferred to your hotel in Moshi. You will meet your lead guide for a detailed briefing, gear check, and final preparations for the trek ahead.",
        accommodation: "Kiliwonders Hotel Moshi (or equivalent)",
        accommodationUrl: "http://www.kiliwonders.com"
      },
      {
        day: "Day 1",
        title: "Machame Gate to Machame Camp",
        description: "The adventure begins with a drive to Machame Gate. After registration, you'll start your trek through a lush, often humid rainforest. The path can be muddy, but the towering trees and birdlife are mesmerizing.",
        distance: "11 km",
        time: "5 to 7 hours",
        elevation: "1,800m to 3,000m",
        accommodation: "Machame Camp"
      },
      {
        day: "Day 2",
        title: "Machame Camp to Shira Camp",
        description: "Leave the forest behind as the trail climbs steeply through moorland. You'll cross several streams and walk along a rocky ridge onto the Shira Plateau, offering your first clear views of Kibo peak.",
        distance: "5 km",
        time: "4 to 6 hours",
        elevation: "3,000m to 3,840m",
        accommodation: "Shira Camp"
      },
      {
        day: "Day 3",
        title: "Shira to Barranco Camp (via Lava Tower)",
        description: "A crucial acclimatization day. You'll ascend to the volcanic Lava Tower (4,630m) for lunch before descending to Barranco Camp. This 'walk high, sleep low' strategy is key to your summit success.",
        distance: "10 km",
        time: "6 to 8 hours",
        elevation: "3,840m to 3,960m",
        accommodation: "Barranco Camp"
      },
      {
        day: "Day 4",
        title: "Barranco Camp to Karanga Camp",
        description: "Start the day by tackling the Great Barranco Wall a fun, non technical scramble. The trail then winds through the valleys towards Karanga, providing fantastic views of Kibo’s southern glaciers.",
        distance: "5 km",
        time: "4 to 5 hours",
        elevation: "3,960m to 4,035m",
        accommodation: "Karanga Camp"
      },
      {
        day: "Day 5",
        title: "Karanga Camp to Barafu Camp",
        description: "A steady climb through the alpine desert to the Barafu 'Ice' Camp. This is your base camp for the summit push. You'll have an early dinner and rest as the summit attempt starts at midnight.",
        distance: "4 km",
        time: "4 to 5 hours",
        elevation: "4,035m to 4,673m",
        accommodation: "Barafu Camp"
      },
      {
        day: "Day 6",
        title: "Summit Day: Uhuru Peak & Millennium Camp",
        description: "The most challenging day. Start at midnight for the zig zagging ascent to Stella Point on the crater rim, then push to Uhuru Peak for sunrise. After celebrating, descend back to Barafu and then further down to Millennium Camp.",
        distance: "17 km",
        time: "12 15 hours",
        elevation: "4,673m to 5,895m (then to 3,820m)",
        accommodation: "Millennium Camp"
      },
      {
        day: "Day 7",
        title: "Final Descent: Mweka Gate",
        description: "A gentle descent through the rainforest to Mweka Gate. Here, you'll receive your summit certificates before our vehicle transfers you back to your hotel for a long awaited hot shower and celebration.",
        distance: "10 km",
        time: "4 to 6 hours",
        elevation: "3,820m to 1,640m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport transfers and hotel pickups",
      "Quality hotel accommodation before and after the trek",
      "All national park fees and forest permits",
      "Professional, English speaking mountain guides",
      "Dedicated team of porters and mountain chefs",
      "High quality camping equipment (tents, mats, etc.)",
      "All meals while on the mountain",
      "Emergency oxygen and comprehensive medical kits",
      "Pulse oximeters for daily health monitoring"
    ],
    excluded: [
      "International flights and visa fees",
      "Mandatory travel and medical insurance",
      "Tips for the mountain crew (customary)",
      "Personal trekking gear (available for rent)",
      "Lunch and dinner at the hotel in Moshi",
      "Portable toilet (available as an add on)",
      "Personal snacks and beverages"
    ]
  },
  "lemosho-8d": {
    slug: "lemosho-8d",
    title: "8 Day Lemosho Route Expedition",
    subtitle: "The Most Scenic path to the Summit",
    description: "The Lemosho route is widely considered the most beautiful of all the trails up Mount Kilimanjaro. It offers a remote, wilderness experience for the first few days, crossing the vast Shira Plateau before joining the southern circuit. With 8 days on the mountain, this route provides excellent acclimatization and has one of the highest summit success rates.",
    image: "/8-days-lemosho.webp",
    duration: "8 Days",
    difficulty: "Challenging",
    price: "$2,000",
    highlights: [
      "Unrivaled 360 degree views of the Shira Plateau",
      "High success rate due to the long, gradual ascent profile",
      "Traverse through the remote and wild western slopes",
      "Witness the stunning sunrise from Africa's highest point"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Landing in Moshi",
        description: "You will be met at Kilimanjaro International Airport and transferred to your hotel in Moshi. A comprehensive briefing will follow with your head guide, ensuring all gear is ready and you are mentally prepared for the 8 day journey ahead.",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 1",
        title: "Londorossi Gate to Mti Mkubwa",
        description: "After registration at Londorossi Gate, a short drive takes you to the Lemosho trailhead. The trek begins in the beautiful, undisturbed rainforest where you might spot black and white colobus monkeys.",
        distance: "6 km",
        time: "3 4 hours",
        elevation: "2,100m to 2,850m",
        accommodation: "Mti Mkubwa Camp"
      },
      {
        day: "Day 2",
        title: "Mti Mkubwa to Shira 1 Camp",
        description: "The trail gradually leaves the forest and enters the giant heather and moorland zone. You'll cross the Shira Ridge and enjoy your first expansive views of the plateau and the peak of Kibo in the distance.",
        distance: "8 km",
        time: "5 to 6 hours",
        elevation: "2,850m to 3,505m",
        accommodation: "Shira 1 Camp"
      },
      {
        day: "Day 3",
        title: "Shira 1 Camp to Shira 2 Camp",
        description: "A gentle trek across the Shira Plateau. This is a shorter day designed to help your body adjust to the altitude as you move towards Kibo. You'll have the afternoon to relax or take an optional acclimatization walk.",
        distance: "7 km",
        time: "3 to 4 hours",
        elevation: "3,505m to 3,840m",
        accommodation: "Shira 2 Camp"
      },
      {
        day: "Day 4",
        title: "Shira 2 to Barranco (via Lava Tower)",
        description: "You'll ascend to the volcanic Lava Tower for lunch a vital acclimatization spike to 4,630m. The day concludes with a descent into the stunning Barranco Valley, famous for its Senecio kilimanjari plants.",
        distance: "10 km",
        time: "6 to 8 hours",
        elevation: "3,840m to 3,960m",
        accommodation: "Barranco Camp"
      },
      {
        day: "Day 5",
        title: "Barranco Camp to Karanga Camp",
        description: "The day begins with a scramble up the Great Barranco Wall. From the top, you'll have incredible views of the glaciers before the trail continues horizontally toward the Karanga Valley through several ridges.",
        distance: "5 km",
        time: "4 to 5 hours",
        elevation: "3,960m to 4,035m",
        accommodation: "Karanga Camp"
      },
      {
        day: "Day 6",
        title: "Karanga Camp to Barafu Camp",
        description: "A steady uphill climb following the southern circuit to Barafu, the 'Ice' camp. The Kibo and Mawenzi peaks dominate the horizon. You'll have an early dinner and attempt to sleep before the midnight summit push.",
        distance: "4 km",
        time: "4 to 5 hours",
        elevation: "4,035m to 4,673m",
        accommodation: "Barafu Camp"
      },
      {
        day: "Day 7",
        title: "The Summit: Uhuru Peak & Millennium Camp",
        description: "The ultimate challenge. Start at midnight for the long, slow climb to Stella Point and then Uhuru Peak. After celebrating the summit, descend back to Barafu and continue to Millennium Camp for the night.",
        distance: "17 km",
        time: "12 15 hours",
        elevation: "4,673m to 5,895m (then to 3,820m)",
        accommodation: "Millennium Camp"
      },
      {
        day: "Day 8",
        title: "Final Descent to Mweka Gate",
        description: "A beautiful last trek through the rainforest down to Mweka Gate. Say goodbye to your mountain crew, receive your certificates, and transfer back to your hotel for celebration and rest.",
        distance: "10 km",
        time: "4 to 6 hours",
        elevation: "3,820m to 1,640m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation (2 nights)",
      "National Park entry, camping, and rescue fees",
      "Professional English speaking wilderness guides",
      "Hardworking crew of porters and mountain chefs",
      "High quality four season mountain tents",
      "Nutritious, high energy mountain meals",
      "Emergency medical kits and bottled oxygen",
      "Safety monitoring including pulse oximeters"
    ],
    excluded: [
      "International airfare and visa fees",
      "Tipping the mountain crew (highly recommended)",
      "Personal trekking gear and items",
      "Mandatory travel and medical insurance",
      "Meals at the hotel (except breakfast)",
      "Portable mountain toilets",
      "Personal drinks and soft beverages"
    ]
  },
  "rongai-7d": {
    slug: "rongai-7d",
    title: "7 Day Rongai Route Expedition",
    subtitle: "The Northern Approach to Kilimanjaro",
    description: "The 7 day Rongai Route is the only trail that approaches Kilimanjaro from the north, near the Kenyan border. This route is known for its remote and less crowded trails, offering a unique perspective of the mountain. It features a gradual ascent, allowing for better acclimatization and increasing summit success rates. The trail passes through diverse landscapes, from lush forests to alpine deserts, culminating at Uhuru Peak. The descent follows the Marangu Route, providing a different scenery on the way down.",
    image: "/7-days-rongai.webp",
    duration: "7 Days",
    difficulty: "Moderate",
    price: "$2,000",
    highlights: [
      "Only route approaching from the remote northern slopes",
      "Gradual ascent profile for excellent acclimatization",
      "Traverse through diverse landscapes from rainforests to alpine deserts",
      "Scenic descent via the Marangu Route on the southern side"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Upon arrival at Kilimanjaro International Airport (JRO), you will be met by our representative and transferred to your hotel in Moshi. You will meet your lead guide for a detailed briefing, gear check, and final preparations for the trek ahead.",
        accommodation: "Kiliwonders Hotel Moshi (or equivalent)",
        accommodationUrl: "http://www.kiliwonders.com"
      },
      {
        day: "Day 1",
        title: "Rongai Gate to Simba Camp",
        description: "The adventure begins with a drive to the Rongai Gate for registration. The trek starts through a pine forest, offering a chance to spot wildlife such as colobus monkeys and elephants. The trail is gentle and scenic, leading to Simba Camp, where you will rest for the night.",
        distance: "8 km",
        time: "4 to 5 hours",
        elevation: "2,625m",
        accommodation: "Simba Camp"
      },
      {
        day: "Day 2",
        title: "Simba Camp to Second Cave Camp",
        description: "Today's hike gradually ascends through the moorland zone, providing spectacular views of Kibo Peak. The trail is relatively easy, allowing for acclimatization. Upon reaching Second Cave Camp, you will relax and enjoy the stunning surroundings.",
        distance: "7 km",
        time: "3 to 4 hours",
        elevation: "3,450m",
        accommodation: "Second Cave Camp"
      },
      {
        day: "Day 3",
        title: "Second Cave Camp to Kikelewa Camp",
        description: "The trek continues with a steady climb towards Kikelewa Camp, passing through rugged terrain with scattered vegetation. The landscape becomes more barren as you gain altitude. Upon arrival, you will have time to rest and acclimatize.",
        distance: "6 km",
        time: "4 to 5 hours",
        elevation: "3,600m",
        accommodation: "Kikelewa Camp"
      },
      {
        day: "Day 4",
        title: "Kikelewa Camp to Mawenzi Tarn Camp",
        description: "A steep yet rewarding trek leads you to Mawenzi Tarn, nestled beneath the towering Mawenzi Peak. The camp offers breathtaking views and a great opportunity for acclimatization. An optional acclimatization hike is available in the afternoon.",
        distance: "5 km",
        time: "4 to 5 hours",
        elevation: "4,315m",
        accommodation: "Mawenzi Tarn Camp"
      },
      {
        day: "Day 5",
        title: "Mawenzi Tarn Camp to Kibo Hut",
        description: "The trail crosses the saddle between Mawenzi and Kibo peaks, entering the alpine desert zone. The terrain is dry and rocky, with strong winds and low temperatures. Upon reaching Kibo Hut, you will have an early dinner and rest before the summit attempt.",
        distance: "9 km",
        time: "5 to 6 hours",
        elevation: "4,703m",
        accommodation: "Kibo Hut"
      },
      {
        day: "Day 6",
        title: "Summit Day: Uhuru Peak & Horombo Hut",
        description: "The summit push begins at midnight with a challenging ascent to Gilman's Point (5,681m) before continuing to Uhuru Peak (5,895m). Reaching the summit at sunrise is a rewarding experience. After celebrating, you will descend to Kibo Hut for a short rest before continuing to Horombo Hut for the night.",
        distance: "21 km",
        time: "12 to 15 hours",
        elevation: "5,895m",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 7",
        title: "Final Descent: Marangu Gate",
        description: "The final trek descends through lush rainforest to Marangu Gate, where you will receive your summit certificates. A vehicle will transfer you back to Moshi for a celebratory meal and relaxation.",
        distance: "18 km",
        time: "5 to 7 hours",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation (before and after the hike)",
      "All national park fees and taxes",
      "Professional, English speaking mountain guides and porters",
      "High quality camping equipment",
      "All meals while on the mountain",
      "Emergency oxygen and comprehensive medical kits",
      "Safety monitoring including pulse oximeters"
    ],
    excluded: [
      "International flights and visa fees",
      "Mandatory travel and medical insurance",
      "Tips for the mountain crew (highly recommended)",
      "Personal trekking gear (available for rent)",
      "Lunch and dinner at the hotel in Moshi",
      "Portable mountain toilets",
      "Personal drinks and soft beverages"
    ]
  },
  "umbwe-7d": {
    slug: "umbwe-7d",
    title: "7 Day Umbwe Route Expedition",
    subtitle: "The Steepest & Most Direct Path",
    description: "The 7 day Umbwe Route is widely regarded as the most challenging and direct path to the summit of Mount Kilimanjaro. It is recommended for experienced trekkers who are comfortable with demanding climbs and rapid altitude gain. The trail winds through dense rainforest and rugged ridges, eventually merging with the Machame Route at Barranco Camp. This route offers a truly adventurous experience, stunning scenery, and a quieter trail compared to the more popular routes.",
    image: "/7-days-umbwe.webp",
    duration: "7 Days",
    difficulty: "Expert",
    price: "$1,800",
    highlights: [
      "The most direct and challenging ascent on the mountain",
      "Quiet and remote trails away from the main crowds",
      "Stunning views from the rugged ridges and Barranco Wall",
      "A true test of endurance for experienced mountaineers"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Upon arrival at Kilimanjaro International Airport (JRO), you will be transferred to your hotel in Moshi. Here, you will meet your guides for a detailed briefing on the trek, safety protocols, and gear check. A good night’s sleep is essential before embarking on the challenging Umbwe Route.",
        accommodation: "Kiliwonders Hotel Moshi (or equivalent)",
        accommodationUrl: "http://www.kiliwonders.com"
      },
      {
        day: "Day 1",
        title: "Umbwe Gate to Umbwe Camp",
        description: "The adventure begins at Umbwe Gate, trekking through dense rainforest with giant ferns and towering trees. The path is steep and narrow, ascending rapidly through the jungle. You may encounter blue monkeys and colobus monkeys along the way.",
        distance: "11 km",
        time: "5 to 7 hours",
        elevation: "1,650m to 2,850m",
        accommodation: "Umbwe Camp"
      },
      {
        day: "Day 2",
        title: "Umbwe Camp to Barranco Camp",
        description: "Leaving the rainforest, the trail climbs steeply through the moorland zone. The terrain becomes rugged with rocky outcrops. The towering peak of Kibo comes into view, and you'll reach Barranco Camp situated in a picturesque valley.",
        distance: "6 km",
        time: "4 to 5 hours",
        elevation: "2,850m to 3,900m",
        accommodation: "Barranco Camp"
      },
      {
        day: "Day 3",
        title: "Barranco Camp to Karanga Camp",
        description: "Start the day by tackling the famous Barranco Wall a steep but non technical scramble. Once at the top, the trail undulates across rocky paths and open plateaus, offering panoramic views of Kilimanjaro’s glaciers.",
        distance: "5 km",
        time: "4 to 5 hours",
        elevation: "3,900m to 3,995m",
        accommodation: "Karanga Camp"
      },
      {
        day: "Day 4",
        title: "Karanga Camp to Barafu Camp",
        description: "A steady climb through the alpine desert characterized by volcanic rock and sparse vegetation. Barafu Camp is the final stop before the summit push, perched on a rocky ridge with stunning views of Mawenzi Peak.",
        distance: "4 km",
        time: "4 to 5 hours",
        elevation: "3,995m to 4,673m",
        accommodation: "Barafu Camp"
      },
      {
        day: "Day 5",
        title: "Summit Day: Uhuru Peak & Millennium Camp",
        description: "The summit push begins around midnight. The slow climb up steep switchbacks is a test of endurance. Reaching Uhuru Peak at sunrise is unforgettable. After celebrating, you'll begin the long descent to Millennium Camp.",
        distance: "17 km",
        time: "12 to 14 hours",
        elevation: "4,673m to 5,895m",
        accommodation: "Millennium Camp"
      },
      {
        day: "Day 6",
        title: "Final Descent: Mweka Gate",
        description: "The final leg descends through lush rainforest. The trail is easier on the knees but stable poles are recommended. At Mweka Gate, you will receive your summit certificates before being transferred back to Moshi.",
        distance: "12 km",
        time: "4 to 6 hours",
        elevation: "3,820m to 1,650m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation (before and after the hike)",
      "All national park fees and taxes",
      "Professional English speaking mountain guides and porters",
      "High quality camping equipment",
      "All meals while on the mountain",
      "Emergency oxygen and comprehensive medical kits",
      "Safety monitoring including pulse oximeters"
    ],
    excluded: [
      "International flights and visa fees",
      "Mandatory travel and medical insurance",
      "Tips for the mountain crew (highly recommended)",
      "Personal trekking gear (available for rent)",
      "Lunch and dinner at the hotel in Moshi",
      "Portable mountain toilets",
      "Personal drinks and soft beverages"
    ]
  },
  "umbwe-6d": {
    slug: "umbwe-6d",
    title: "6 Day Umbwe Route Expedition",
    subtitle: "The Ultimate Mountaineering Challenge",
    description: "The 6 day Umbwe Route is the most demanding and direct version of the Kilimanjaro trek, designed for fit climbers seeking an intense wilderness experience. Known for its steep ridges and rapid altitude gain, this route traverses diverse landscapes from lush montane rainforest to the arctic conditions of Uhuru Peak. It merges with the southern circuit at Barranco Camp, where you'll tackle the iconic Barranco Wall before the final summit push from Barafu Camp.",
    image: "/6-days-umbwe.webp",
    duration: "6 Days",
    difficulty: "Expert",
    price: "$1,500",
    highlights: [
      "The shortest and most direct path to the roof of Africa",
      "Rapid elevation gain through five distinct climate zones",
      "Thrilling scramble up the famous Barranco Wall",
      "Quiet, less traveled trails for a true adventurous feel"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Landing in Moshi",
        description: "You will be met at Kilimanjaro International Airport and transferred to your hotel in Moshi. A detailed trek briefing and equipment check will be conducted by your guide to ensure you are fully prepared for the challenging ascent ahead.",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 1",
        title: "Umbwe Gate to Umbwe Camp",
        description: "The adventure begins through dense montane rainforest, filled with giant ferns and diverse birdlife. The narrow path winds up ridges, offering glimpses of Kilimanjaro. The rapid elevation gain makes this a challenging first day.",
        distance: "11 km",
        time: "5 to 6 hours",
        elevation: "1,600m to 2,850m",
        accommodation: "Umbwe Camp"
      },
      {
        day: "Day 2",
        title: "Umbwe Camp to Barranco Camp",
        description: "The trail continues steeply through moss covered trees into heath and moorland. The landscape transitions to rocky ridges with sweeping views of the towering cliffs of Kilimanjaro before reaching Barranco Camp.",
        distance: "6 km",
        time: "5 to 6 hours",
        elevation: "2,850m to 3,950m",
        accommodation: "Barranco Camp"
      },
      {
        day: "Day 3",
        title: "Barranco Camp to Karanga Camp",
        description: "Start with a thrilling ascent of the Barranco Wall. The trail then undulates across rocky terrain and alpine desert landscapes. This trek is relatively short but absolutely essential for acclimatization.",
        distance: "5 km",
        time: "4 to 5 hours",
        elevation: "3,950m to 4,035m",
        accommodation: "Karanga Camp"
      },
      {
        day: "Day 4",
        title: "Karanga Camp to Barafu Camp",
        description: "A steady climb through barren volcanic landscapes. temperatures drop and the air becomes thinner. Barafu Camp, meaning 'ice' in Swahili, is your final base before the midnight summit attempt.",
        distance: "4 km",
        time: "4 to 5 hours",
        elevation: "4,035m to 4,640m",
        accommodation: "Barafu Camp"
      },
      {
        day: "Day 5",
        title: "Summit Day: Uhuru Peak & Mweka Camp",
        description: "The summit push begins at midnight. Reach Stella Point at dawn, then push to Uhuru Peak the highest point in Africa. Celebrate your achievement before the long descent to Mweka Camp.",
        distance: "17 km",
        time: "12 to 14 hours",
        elevation: "4,640m to 5,895m",
        accommodation: "Mweka Camp"
      },
      {
        day: "Day 6",
        title: "Final Descent to Mweka Gate",
        description: "A gentle descent through lush rainforest to Mweka Gate. Receive your summit certificates and say goodbye to the mountain crew before your vehicle transfer back to Moshi for celebration.",
        distance: "10 km",
        time: "3 to 4 hours",
        elevation: "3,080m to 1,640m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation (before and after the hike)",
      "All national park fees and taxes",
      "Professional English speaking mountain guides and porters",
      "High quality camping equipment",
      "All meals while on the mountain",
      "Emergency oxygen and comprehensive medical kits",
      "Safety monitoring including pulse oximeters"
    ],
    excluded: [
      "International flights and visa fees",
      "Mandatory travel and medical insurance",
      "Tips for the mountain crew (highly recommended)",
      "Personal trekking gear (available for rent)",
      "Lunch and dinner at the hotel in Moshi",
      "Portable mountain toilets",
      "Personal drinks and soft beverages"
    ]
  },
  "marangu-5d": {
    slug: "marangu-5d",
    title: "5 Day Marangu Route Expedition",
    subtitle: "The 'Coca Cola Route' Classic Comfort",
    description: "The 5 day Marangu Route is the most established trail on Mount Kilimanjaro and unique for offering communal hut accommodations instead of camping. Known as the 'Coca Cola Route', it features a steady climb through lush rainforests and alpine deserts. It's the shortest route to the summit, making it a popular choice for those with limited time who still want to experience the majesty of the roof of Africa.",
    image: "/5-days-marangu .webp",
    duration: "5 Days",
    difficulty: "Moderate",
    price: "$1,500",
    highlights: [
      "Only route offering A frame hut accommodations",
      "Shortest and most direct path to the summit",
      "Scenic trek through the Maundi Crater",
      "Diverse ecological zones from rainforest to arctic desert"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Upon arrival at Kilimanjaro International Airport (JRO), you will be transferred to your hotel in Moshi. Meet your guides for a detailed briefing, safety protocols, and gear check. Enjoy a restful evening before starting your journey.",
        accommodation: "Kiliwonders Hotel Moshi (or equivalent)",
        accommodationUrl: "http://www.kiliwonders.com"
      },
      {
        day: "Day 1",
        title: "Marangu Gate to Mandara Hut",
        description: "After registration at Marangu Gate, begin your trek through a dense, lush rainforest. Watch for colobus monkeys and exotic birds. The trail is well maintained and gently ascends to Mandara Hut.",
        distance: "8 km",
        time: "4 to 5 hours",
        elevation: "1,860m to 2,720m",
        accommodation: "Mandara Hut"
      },
      {
        day: "Day 2",
        title: "Mandara Hut to Horombo Hut",
        description: "The trail leaves the forest and enters the moorland zone. You'll pass through impressive landscapes of giant lobelias and senecios. Enjoy spectacular views of Kibo and Mawenzi peaks as you approach Horombo Hut.",
        distance: "12 km",
        time: "6 to 8 hours",
        elevation: "2,720m to 3,720m",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 3",
        title: "Horombo Hut to Kibo Hut",
        description: "Trek into the alpine desert zone, crossing the barren 'Saddle' between Mawenzi and Kibo. The landscape is rocky and stark. Arrive at Kibo Hut early to eat and rest before the midnight summit push.",
        distance: "10 km",
        time: "5 to 7 hours",
        elevation: "3,720m to 4,703m",
        accommodation: "Kibo Hut"
      },
      {
        day: "Day 4",
        title: "Summit Day: Uhuru Peak & Horombo Hut",
        description: "Start at midnight for the steep ascent to Gilman’s Point and then Uhuru Peak. After celebrating at the highest point in Africa, descend back to Kibo Hut for a rest before continuing down to Horombo Hut.",
        distance: "20 km",
        time: "10 to 14 hours",
        elevation: "4,703m to 5,895m (then back to 3,720m)",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 5",
        title: "Final Descent: Marangu Gate",
        description: "The final descent takes you back through the moorlands and lush rainforest. At Marangu Gate, you'll receive your summit certificates before a vehicle transfers you back to Moshi for a well deserved shower and celebration.",
        distance: "20 km",
        time: "6 to 8 hours",
        elevation: "3,720m to 1,860m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation before and after the trek",
      "All national park fees and taxes",
      "Professional English speaking mountain guides",
      "Dedicated team of porters",
      "Hut accommodation on the mountain",
      "All meals while on the trek",
      "Emergency oxygen and medical kits",
      "Safety monitoring including pulse oximeters"
    ],
    excluded: [
      "International flights and visa fees",
      "Mandatory travel and medical insurance",
      "Tips for the mountain crew (highly recommended)",
      "Personal trekking gear (available for rent)",
      "Lunch and dinner at the hotel in Moshi",
      "Personal snacks and beverages"
    ]
  },
  "marangu-6d": {
    slug: "marangu-6d",
    title: "6 Day Marangu Route Expedition",
    subtitle: "Classic Path with Extra Acclimatization",
    description: "The 6 day Marangu Route is an enhanced version of the classic 'Coca Cola Route', adding an essential acclimatization day at Horombo Hut. This significantly increases success rates by allowing the body more time to adjust to the altitude. As the only route with comfortable A frame hut accommodations, it offers a historic and slightly more protected experience while still providing the thrill of climbing Africa's highest peak.",
    image: "/6-days-marangu.webp",
    duration: "6 Days",
    difficulty: "Moderate",
    price: "$1,700",
    highlights: [
      "Extra acclimatization day for a higher success rate",
      "Unique A frame hut accommodations throughout the trek",
      "Opportunity to see Zebra Rocks and Mawenzi Ridge",
      "Steady climb through diverse and scenic ecological zones"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Landing in Moshi",
        description: "Transfer from Kilimanjaro International Airport to your hotel in Moshi. Your guide will provide a detailed briefing and perform a gear check. Take time to relax and prepare for the 6 day adventure starting tomorrow.",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 1",
        title: "Marangu Gate to Mandara Hut",
        description: "Trek through lush rainforest filled with colobus monkeys and tropical birds. The trail is gentle and well maintained, leading you to the first of the mountain huts, Mandara, nestled in the forest clearing.",
        distance: "8 km",
        time: "4 to 5 hours",
        elevation: "1,860m to 2,700m",
        accommodation: "Mandara Hut"
      },
      {
        day: "Day 2",
        title: "Mandara Hut to Horombo Hut",
        description: "Leave the forest for the heather and moorland zone. The path offers clear views of Kibo and Mawenzi peaks. You'll traverse the high altitude landscape to reach Horombo Hut, your base for the next two nights.",
        distance: "12 km",
        time: "6 to 7 hours",
        elevation: "2,700m to 3,720m",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 3",
        title: "Acclimatization Day at Horombo Hut",
        description: "A vital day to help your body adapt. You can take an optional hike to Zebra Rocks (4,020m) for stunning geological formations and views. Spend the rest of the day resting and hydrating for the higher altitudes ahead.",
        distance: "5 to 10 km",
        time: "3 to 4 hours",
        elevation: "Stay at 3,720m",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 4",
        title: "Horombo Hut to Kibo Hut",
        description: "Cross the 'Saddle', an alpine desert connecting the peaks of Mawenzi and Kibo. The terrain is rocky and stark, with the summit of Kibo looming ahead. Arrive at Kibo Hut early to prepare for the midnight push.",
        distance: "10 km",
        time: "5 to 6 hours",
        elevation: "3,720m to 4,703m",
        accommodation: "Kibo Hut"
      },
      {
        day: "Day 5",
        title: "Summit Day: Uhuru Peak & Horombo Hut",
        description: "The ultimate challenge starts at midnight. Climb the steep scree slopes to Gilman’s Point and continue to Uhuru Peak for sunrise. Descend back to Kibo Hut for a short rest before continuing down to Horombo Hut.",
        distance: "22 km",
        time: "12 to 15 hours",
        elevation: "4,703m to 5,895m (then to 3,720m)",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 6",
        title: "Final Descent to Marangu Gate",
        description: "Descend through the moorlands and back into the lush rainforest to Marangu Gate. Receive your certificates and say goodbye to your crew before transferring back to Moshi for a celebratory meal.",
        distance: "20 km",
        time: "5 to 6 hours",
        elevation: "3,720m to 1,860m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All transfers included",
      "Hotel accommodation (2 nights)",
      "Park entry and rescue fees",
      "Professional mountain guides and crew",
      "Communal hut accommodation",
      "Nutritious mountain meals",
      "Emergency oxygen and first aid",
      "Acclimatization day included"
    ],
    excluded: [
      "International flights and visa fees",
      "Travel insurance",
      "Tips for the crew",
      "Gear rentals",
      "Personal items"
    ]
  },
  "northern-circuit-8d": {
    slug: "northern-circuit-8d",
    title: "8 Day Northern Circuit Expedition",
    subtitle: "The Longest and Most Scenic Route",
    description: "The Northern Circuit is the newest and longest route on Mount Kilimanjaro, offering the most comprehensive mountain experience. By circling north of the peak, it provides nearly 360 degrees of incredible scenery and the best possible acclimatization profile. This remote trail is perfect for those seeking solitude and a high success rate, as the extended time on the mountain allows your body to adapt naturally to the altitude.",
    image: "/8-day-northen.webp",
    duration: "8 Days",
    difficulty: "Expert",
    price: "$2,500",
    highlights: [
      "Nearly 360 degree views of the entire mountain",
      "Superior acclimatization with the longest time on the trail",
      "Remote northern slopes with very few other climbers",
      "Traverses the vast Shira Plateau and the high alpine desert"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Met at Kilimanjaro International Airport and transferred to your hotel. Meet your lead guide for a detailed briefing and gear check to ensure you're ready for the long trek ahead.",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 1",
        title: "Londorossi Gate to Mti Mkubwa Camp",
        description: "Drive to Londorossi Gate for registration before starting your trek in the lush rainforest. This zone is rich in wildlife, including colobus monkeys and diverse tropical birds.",
        distance: "6 km",
        time: "3 to 4 hours",
        elevation: "2,100m to 2,785m",
        accommodation: "Mti Mkubwa Camp"
      },
      {
        day: "Day 2",
        title: "Mti Mkubwa to Shira 1 Camp",
        description: "Leave the forest and enter the heath zone. Traverse Shira Ridge, offering stunning views of Mount Meru and the surrounding valleys, before arriving at the expansive Shira Plateau.",
        distance: "8 km",
        time: "5 to 6 hours",
        elevation: "2,785m to 3,505m",
        accommodation: "Shira 1 Camp"
      },
      {
        day: "Day 3",
        title: "Shira 1 Camp to Moir Hut",
        description: "A gradual ascent across the vast Shira Plateau, one of the highest plateaus in Africa. The landscape becomes rugged with volcanic formations as you move towards Kibo.",
        distance: "10 km",
        time: "5 to 7 hours",
        elevation: "3,505m to 4,206m",
        accommodation: "Moir Hut"
      },
      {
        day: "Day 4",
        title: "Moir Hut to Buffalo Camp",
        description: "Climb out of Moir Valley to a high ridge for panoramic views of the Great Rift Valley. The trail then descends toward the remote Buffalo Camp on the northern slopes.",
        distance: "12 km",
        time: "5 to 7 hours",
        elevation: "4,206m to 4,033m",
        accommodation: "Buffalo Camp"
      },
      {
        day: "Day 5",
        title: "Buffalo Camp to Third Cave",
        description: "Trek eastward across rolling terrain and small valleys. This section of the Northern Circuit offers incredible solitude and a chance to see the mountain's untouched beauty.",
        distance: "8 km",
        time: "5 to 6 hours",
        elevation: "4,033m to 3,870m",
        accommodation: "Third Cave"
      },
      {
        day: "Day 6",
        title: "Third Cave to School Hut",
        description: "The trail steepens as you ascend toward School Hut, the final base for your summit attempt. The landscape is stark and windswept as you prepare for the push to Uhuru Peak.",
        distance: "6 km",
        time: "4 to 5 hours",
        elevation: "3,870m to 4,750m",
        accommodation: "School Hut"
      },
      {
        day: "Day 7",
        title: "The Summit: Uhuru Peak & Mweka Camp",
        description: "The ultimate challenge starts before midnight. Push up the steep switchbacks to Gilman’s Point and then Uhuru Peak for sunrise. Descend via Stella Point and Barafu to Mweka Camp.",
        distance: "16 km",
        time: "12 14 hours",
        elevation: "4,750m to 5,895m (then to 3,100m)",
        accommodation: "Mweka Camp"
      },
      {
        day: "Day 8",
        title: "Final Descent to Mweka Gate",
        description: "A final descent through the beautiful rainforest to Mweka Gate. Receive your certificates and say goodbye to your crew before the transfer back to your hotel for celebration.",
        distance: "10 km",
        time: "3 to 4 hours",
        elevation: "3,100m to 1,640m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation (2 nights)",
      "Park entrance and camping fees",
      "Professional expert guides and porters",
      "High quality four season tents",
      "All meals on the mountain",
      "Emergency oxygen and safety equipment",
      "Daily health and pulse oximeter checks"
    ],
    excluded: [
      "International flights and visa fees",
      "Travel insurance",
      "Tips for the mountain crew",
      "Gear rentals",
      "Personal drinks and items"
    ]
  },
  "northern-circuit-10d": {
    slug: "northern-circuit-10d",
    title: "10 Day Northern Circuit Expedition",
    subtitle: "The Ultimate Kilimanjaro Experience",
    description: "The Northern Circuit Route is the longest and most scenic route on Mount Kilimanjaro, offering unparalleled panoramic views and high success rates for summit attempts. This 10 day trek allows for excellent acclimatization with gradual elevation gain, making it one of the best routes for climbers seeking a challenging yet rewarding experience. The journey takes trekkers through diverse landscapes, including lush rainforests, alpine meadows, and the stark, otherworldly Arctic summit zone.",
    image: "/10-days-northern.webp",
    duration: "10 Days",
    difficulty: "Expert",
    price: "$3,000",
    highlights: [
      "Nearly 360 degree views of the entire mountain",
      "Superior acclimatization with the longest time on the trail",
      "Remote northern slopes with very few other climbers",
      "Overnight at the stunning Crater Camp near the glaciers",
      "Traverses the vast Shira Plateau and high alpine desert"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Upon arrival at Kilimanjaro International Airport, you will be met and transferred to your hotel in Moshi. Enjoy a pre trek briefing with your lead guide, covering gear checks and safety protocols.",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 1",
        title: "Londorossi Gate to Mti Mkubwa Camp",
        description: "Drive to Londorossi Gate for registration. Trek through lush rainforest home to colobus monkeys and exotic birds to reach Mti Mkubwa (Big Tree) Camp.",
        distance: "6 km",
        time: "3 to 4 hours",
        elevation: "2,100m to 2,650m",
        accommodation: "Mti Mkubwa Camp"
      },
      {
        day: "Day 2",
        title: "Mti Mkubwa Camp to Shira 1 Camp",
        description: "Ascend into the heath and moorland zone. The trail becomes rockier with spectacular views of Mount Meru before reaching the high Shira Plateau.",
        distance: "8 km",
        time: "5 to 6 hours",
        elevation: "2,650m to 3,550m",
        accommodation: "Shira 1 Camp"
      },
      {
        day: "Day 3",
        title: "Shira 1 Camp to Shira 2 Camp",
        description: "A gentle trek across the Shira Plateau. Enjoy panoramic views of Kilimanjaro's peaks while acclimating at a steady rhythm.",
        distance: "7 km",
        time: "3 to 4 hours",
        elevation: "3,550m to 3,840m",
        accommodation: "Shira 2 Camp"
      },
      {
        day: "Day 4",
        title: "Shira 2 Camp to Moir Hut (via Lava Tower)",
        description: "Ascend to the iconic Lava Tower (4,630m) for crucial acclimatization before descending to the remote and peaceful Moir Hut.",
        distance: "14 km",
        time: "6 to 7 hours",
        elevation: "3,840m to 4,200m (via 4,630m)",
        accommodation: "Moir Hut"
      },
      {
        day: "Day 5",
        title: "Moir Hut to Buffalo Camp",
        description: "Trek along the rarely traveled Northern Slopes. Enjoy breathtaking views of the Kenyan plains and vast open landscapes.",
        distance: "12 km",
        time: "5 to 6 hours",
        elevation: "4,200m to 4,020m",
        accommodation: "Buffalo Camp"
      },
      {
        day: "Day 6",
        title: "Buffalo Camp to 3rd Cave Camp",
        description: "Continue through the remote wilderness of the Northern Circuit. The trail undulates with possible wildlife sightings before reaching 3rd Cave.",
        distance: "8 km",
        time: "4 to 5 hours",
        elevation: "4,020m to 3,800m",
        accommodation: "Third Cave Camp"
      },
      {
        day: "Day 7",
        title: "3rd Cave Camp to School Hut",
        description: "A steep ascent through increasingly rocky and barren terrain to School Hut, your final base before the summit push.",
        distance: "6 km",
        time: "4 to 5 hours",
        elevation: "3,800m to 4,800m",
        accommodation: "School Hut"
      },
      {
        day: "Day 8",
        title: "Summit Day: Uhuru Peak & Crater Camp",
        description: "The ultimate challenge. Start at midnight to reach Uhuru Peak (5,895m) for sunrise. Descend to the unique and breathtaking Crater Camp near the glaciers.",
        distance: "10 km",
        time: "7 to 9 hours",
        elevation: "4,800m to 5,895m (then to 5,750m)",
        accommodation: "Crater Camp"
      },
      {
        day: "Day 9",
        title: "Crater Camp to Millennium Camp",
        description: "A steep descent through alpine desert and moorlands. Feel the air get thicker as you head down to Millennium Camp for your final night on the mountain.",
        distance: "12 km",
        time: "6 to 7 hours",
        elevation: "5,750m to 3,820m",
        accommodation: "Millennium Camp"
      },
      {
        day: "Day 10",
        title: "Final Descent to Mweka Gate",
        description: "Trek through the lush rainforest to Mweka Gate to collect your certificates. Transfer back to your hotel in Moshi for a well deserved celebration.",
        distance: "10 km",
        time: "5 to 6 hours",
        elevation: "3,820m to 1,640m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation (2 nights)",
      "National Park entry, camping, and rescue fees",
      "Professional expert mountain guides and porters",
      "High quality four season camping equipment",
      "All meals while on the mountain",
      "Emergency oxygen and medical kits",
      "Safety monitoring including pulse oximeters"
    ],
    excluded: [
      "International flights and visa fees",
      "Mandatory travel and medical insurance",
      "Tips for the mountain crew (highly recommended)",
      "Personal trekking gear (available for rent)",
      "Lunch and dinner at the hotel in Moshi",
      "Personal snacks and beverages"
    ]
  },
  "rongai-6d": {
    slug: "rongai-6d",
    title: "6 Day Rongai Route Expedition",
    subtitle: "The Northern Approach Fast Track",
    description: "The Rongai Route is the only trail that approaches Mount Kilimanjaro from the north, near the Kenyan border. Known for its gradual ascent, fewer crowds, and unspoiled wilderness, this 6 day trek offers breathtaking landscapes, from lush forests to alpine desert and the glacier capped summit. The descent follows the Marangu Route, providing a diverse trekking experience.",
    image: "/6-days-rongai.webp",
    duration: "6 Days",
    difficulty: "Moderate",
    price: "$1,800",
    highlights: [
      "Only route approaching from the remote northern slopes",
      "Gradual ascent profile for excellent acclimatization",
      "Traversing through diverse landscapes from rainforests to alpine deserts",
      "Scenic descent via the Marangu Route on the southern side"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Upon arrival at Kilimanjaro International Airport, you will be met by our team and transferred to your hotel in Moshi. A briefing session with your guide will cover trekking details and equipment checks.",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 1",
        title: "Rongai Gate to Simba Camp",
        description: "The trek starts at Rongai Gate with a steady climb through dense rainforest, home to blue monkeys and colobus monkeys. The forest gives way to heathland before reaching Simba Camp.",
        distance: "8 km",
        time: "3 to 4 hours",
        elevation: "1,950m to 2,625m",
        accommodation: "Simba Camp"
      },
      {
        day: "Day 2",
        title: "Simba Camp to Kikelelwa Camp",
        description: "Ascend through the moorland zone with wide open views of Mawenzi Peak. The trail leads to Kikelelwa Camp, set in a scenic valley with breathtaking mountain views.",
        distance: "12 km",
        time: "6 to 7 hours",
        elevation: "2,625m to 3,600m",
        accommodation: "Kikelelwa Camp"
      },
      {
        day: "Day 3",
        title: "Kikelelwa Camp to Mawenzi Tarn Camp",
        description: "A short but steep trek takes you to Mawenzi Tarn Camp, nestled beneath the rugged Mawenzi Peak. This is a crucial day for acclimatization in a dramatic lunar like landscape.",
        distance: "5 km",
        time: "3 4 hours",
        elevation: "3,600m to 4,330m",
        accommodation: "Mawenzi Tarn Camp"
      },
      {
        day: "Day 4",
        title: "Mawenzi Tarn Camp to Kibo Hut",
        description: "Traverse the saddle between Mawenzi and Kibo Peaks, entering the alpine desert zone. Reach Kibo Hut for an early dinner and rest before the midnight summit attempt.",
        distance: "9 km",
        time: "5 to 6 hours",
        elevation: "4,330m to 4,700m",
        accommodation: "Kibo Hut"
      },
      {
        day: "Day 5",
        title: "Summit Day: Uhuru Peak & Horombo Hut",
        description: "The summit push begins at midnight. Reach Uhuru Peak (5,895m) for sunrise. After celebrating, descend to Kibo Hut and continue to Horombo Hut for the night.",
        distance: "21 km",
        time: "12 to 14 hours",
        elevation: "4,700m to 5,895m (then to 3,720m)",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 6",
        title: "Final Descent to Marangu Gate",
        description: "Pass through moorland and rainforest to Marangu Gate. Receive your summit certificate before transferring back to Moshi for a celebratory meal and well deserved rest.",
        distance: "19 km",
        time: "5 to 6 hours",
        elevation: "3,720m to 1,860m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation (2 nights)",
      "National Park entry, camping, and rescue fees",
      "Professional English speaking mountain guides",
      "Hardworking crew of porters and mountain chefs",
      "High quality four season mountain tents",
      "Nutritious, high energy mountain meals",
      "Emergency medical kits and bottled oxygen"
    ],
    excluded: [
      "International airfare and visa fees",
      "Tipping the mountain crew (highly recommended)",
      "Personal trekking gear and items",
      "Mandatory travel and medical insurance",
      "Meals at the hotel (except breakfast)",
      "Personal drinks and soft beverages"
    ]
  },
  "lemosho-6d": {
    slug: "lemosho-6d",
    title: "6 Day Lemosho Route Expedition",
    subtitle: "The Scenic Path Expert Pace",
    description: "The 6 day Lemosho Route is a scenic and relatively less crowded path to the summit of Mount Kilimanjaro. Crossing the Shira Plateau and ascending via the Barranco Wall, this route provides stunning landscapes and a moderate acclimatization profile, making it suitable for experienced trekkers seeking a faster ascent.",
    image: "/6-days-lemosho.webp",
    duration: "6 Days",
    difficulty: "Challenging",
    price: "$2,000",
    highlights: [
      "Unrivaled 360 degree views of the Shira Plateau",
      "Thrilling scramble up the famous Barranco Wall",
      "Witness the stunning sunrise from Africa's highest point",
      "Diverse ecological zones from rainforest to arctic desert"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Met at Kilimanjaro International Airport and transferred to your hotel in Moshi. A comprehensive briefing will follow with your head guide to ensure you are fully prepared.",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 1",
        title: "Londorossi Gate to Mti Mkubwa Camp",
        description: "Permits are issued at Londorossi Gate before entering the rainforest zone. The trail winds through lush vegetation with sightings of colobus monkeys and exotic birds.",
        distance: "6 km",
        time: "3 to 4 hours",
        elevation: "2,100m to 2,850m",
        accommodation: "Mti Mkubwa Camp"
      },
      {
        day: "Day 2",
        title: "Mti Mkubwa to Shira 2 Camp",
        description: "Transition into the moorland zone with views of Kibo Peak. Cross the Shira Ridge and traverse the expansive volcanic caldera of the Shira Plateau to reach Shira 2 Camp.",
        distance: "16 km",
        time: "7 to 8 hours",
        elevation: "2,850m to 3,850m",
        accommodation: "Shira 2 Camp"
      },
      {
        day: "Day 3",
        title: "Shira 2 to Barranco (via Lava Tower)",
        description: "Acclimatization climb to Lava Tower (4,630m) for lunch. Descend to Barranco Valley through unique giant Senecio trees, ending with stunning views of the Great Barranco Wall.",
        distance: "10 km",
        time: "7 to 8 hours",
        elevation: "3,850m to 3,976m (via 4,630m)",
        accommodation: "Barranco Camp"
      },
      {
        day: "Day 4",
        title: "Barranco Wall to Barafu Camp",
        description: "Scramble up the non technical but steep Barranco Wall. The trail descends into Karanga Valley before a final push to Barafu, the base camp for the summit push.",
        distance: "9 km",
        time: "8 to 9 hours",
        elevation: "3,976m to 4,673m",
        accommodation: "Barafu Camp"
      },
      {
        day: "Day 5",
        title: "Summit Day: Uhuru Peak & Mweka Camp",
        description: "The midnight summit push reaches Uhuru Peak (5,895m) for a spectacular sunrise over the glaciers. Descent follows the Mweka Route to Mweka Camp.",
        distance: "16 km",
        time: "12 to 14 hours",
        elevation: "4,673m to 5,895m (then to 3,100m)",
        accommodation: "Mweka Camp"
      },
      {
        day: "Day 6",
        title: "Final Descent to Mweka Gate",
        description: "Pass through lush rainforests on the final leg. Receive your summit certificate at Mweka Gate and transfer back to Moshi for a celebratory meal.",
        distance: "10 km",
        time: "3 to 4 hours",
        elevation: "3,100m to 1,640m",
        accommodation: "Hotel in Moshi"
      }
    ],
    included: [
      "All airport and trailhead transfers",
      "Quality hotel accommodation (2 nights)",
      "National Park entry, camping, and rescue fees",
      "Professional English speaking wilderness guides",
      "Hardworking crew of porters and mountain chefs",
      "High quality four season mountain tents",
      "Nutritious, high energy mountain meals",
      "Emergency medical kits and bottled oxygen"
    ],
    excluded: [
      "International airfare and visa fees",
      "Tipping the mountain crew (highly recommended)",
      "Personal trekking gear and items",
      "Mandatory travel and medical insurance",
      "Meals at the hotel (except breakfast)",
      "Personal drinks and soft beverages"
    ]
  },
  "ndutu-migration": {
    slug: "ndutu-migration",
    title: "6 Day Ndutu Great Migration Safari",
    subtitle: "Witness the Calving Season",
    description: "The Great Wildebeest Migration is one of nature’s most spectacular phenomena, and there’s no better spot to see it than Ndutu. Between December and March, the huge open plains of Ndutu provide an up close view of hundreds of thousands of wildebeest, zebras, and gazelles as they give birth to their offspring, attracting huge predators.",
    image: "/6-days-ndutu.avif",
    duration: "6 Days",
    difficulty: "Easy",
    price: "$1,500",
    highlights: [
      "Witness the Great Migration calving season in Ndutu",
      "Off road game drives for up close wildlife encounters",
      "The dramatic predator prey interactions on the open plains",
      "Explore the diverse ecosystems of Central Serengeti and Ngorongoro Crater"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Arusha",
        description: "Arrival at Kilimanjaro International Airport (JRO). Our representative will meet you and transfer you to your hotel in Arusha for a safari briefing and relaxation.",
        accommodation: "Arusha Planet Lodge",
        accommodationUrl: "https://www.planet-lodges.com"
      },
      {
        day: "Day 1",
        title: "Arusha to Ndutu Plains",
        description: "Your journey begins in Arusha. After a briefing, we drive to the Ndutu Plains, a popular migration destination. Upon arrival, an afternoon game drive provides your first glimpse of the Great Migration.",
        accommodation: "Ndutu Bush Camp"
      },
      {
        day: "Day 2",
        title: "Exploring the Ndutu Plains",
        description: "Full day safari in the Ndutu region. Off road game drives are permitted here, allowing you to get closer to the calving action and the predators it attracts.",
        accommodation: "Ndutu Bush Camp"
      },
      {
        day: "Day 3",
        title: "Ndutu to Central Serengeti",
        description: "After a final morning drive in Ndutu, we set off for the Central Serengeti, a location known for its remarkable biodiversity and famed kopjes.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 4",
        title: "Full Day Serengeti National Park",
        description: "Explore different habitats and view many species in their natural setting. From pride of lions to elusive leopards, every moment is filled with awe.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 5",
        title: "Ngorongoro Crater floor",
        description: "Descend into the crater, a 600 meter deep volcanic caldera home to an estimated 25,000 big species, including the endangered black rhino.",
        accommodation: "Embalakai Ngorongoro Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 6",
        title: "Departure",
        description: "A final breakfast and morning views before we ascend the crater walls and transfer back to Arusha or Kilimanjaro International Airport.",
        accommodation: "Departure"
      }
    ],
    included: [
      "All airport transfers and hotel pickups",
      "Professional, English speaking safari guides",
      "4x4 Safari Land Cruiser with pop up roof",
      "All national park fees and concession fees",
      "Full board accommodation while on safari",
      "Bottled water and soft drinks during game drives"
    ],
    excluded: [
      "International flights and visa fees",
      "Mandatory travel and medical insurance",
      "Tips for the safari crew (customary)",
      "Personal safari gear and items",
      "Alcoholic beverages"
    ]
  },
  "mara-river-crossing": {
    slug: "mara-river-crossing",
    title: "7 Day Mara River Crossing Safari",
    subtitle: "The Ultimate Survival Test",
    description: "Experience the peak of the Great Migration between July and October as massive herds face the ultimate challenge at the Mara River. This itinerary takes you from Tarangire through the Central Serengeti to the remote Northern Serengeti.",
    image: "/7-days-mara.webp",
    duration: "7 Days",
    difficulty: "Moderate",
    price: "$2,000",
    highlights: [
      "Witness the iconic Mara River wildebeest crossings",
      "Full day game drives in the remote Northern Serengeti",
      "Explore 'The Land of Giants' in Tarangire National Park",
      "High density of predators in the Seronera Valley"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Arrival at Kilimanjaro International Airport (JRO). You will be met by our representative and transferred to your hotel in Arusha for a detailed briefing about your migration safari.",
        accommodation: "Arusha Planet Lodge",
        accommodationUrl: "https://www.planet-lodges.com"
      },
      {
        day: "Day 1",
        title: "Arusha to Tarangire National Park",
        description: "Departure for Tarangire, famous for its vast elephant herds and ancient baobab trees. Full day game drive exploring forests and marshes.",
        accommodation: "Njia Panda Tented Lodge",
        accommodationUrl: "https://njiapandatentedlodge.com"
      },
      {
        day: "Day 2",
        title: "Tarangire to Central Serengeti",
        description: "Journey to the Central Serengeti, Africa's predator capital. Afternoon game drive in the Seronera Valley.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 3",
        title: "Central to Northern Serengeti",
        description: "Drive north to the remote Northern Serengeti. This is a migration hotspot where thousands of wildebeest congregate before the river crossing.",
        accommodation: "Mara Kati Kati Tented Camp",
        accommodationUrl: "https://tanganyikawildernesscamps.com/camps/marakatikati/"
      },
      {
        day: "Day 4",
        title: "Full Day Northern Serengeti",
        description: "Dedicated to visiting the Mara River area to witness the iconic crossings. Patience is key as we wait for the herds to leap.",
        accommodation: "Mara Kati Kati Tented Camp",
        accommodationUrl: "https://tanganyikawildernesscamps.com/camps/marakatikati/"
      },
      {
        day: "Day 5",
        title: "Northern to Central Serengeti",
        description: "Scenic journey back south to the Central Serengeti, pausing to observe rocky kopjes and riverbank wildlife.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 6",
        title: "Ngorongoro Crater Floor",
        description: "Descend into the Ngorongoro Crater for a world class game drive. Experience the unique contained ecosystem.",
        accommodation: "Embalakai Ngorongoro Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 7",
        title: "Departure",
        description: "Final morning views and transfer back to Arusha or Kilimanjaro International Airport.",
        accommodation: "Departure"
      }
    ],
    included: [
      "All park fees and emergency medical evacuation",
      "Private 4x4 Safari Land Cruiser",
      "Professional English speaking guide",
      "Full board accommodation",
      "All airport and trailhead transfers"
    ],
    excluded: [
      "International airfare",
      "Tipping the safari crew",
      "Travel insurance",
      "Personal laundry and drinks"
    ]
  },
  "grumeti-river-safari": {
    slug: "grumeti-river-safari",
    title: "7 Day Grumeti River Migration Safari",
    subtitle: "The West Corridor Adventure",
    description: "Follow the migration in May and June as herds attempt the crossing of the Grumeti River. This safari offers a more intimate experience away from the crowds.",
    image: "/7-days-grumeti.webp",
    duration: "7 Days",
    difficulty: "Moderate",
    price: "$2,000",
    highlights: [
      "Exclusive migration viewing at the Grumeti River",
      "Explore the unique Western Corridor of the Serengeti",
      "Sightings of rare Colobus monkeys and massive Nile crocodiles",
      "Intimate safari experience with fewer tourists"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Arusha",
        description: "Welcome at Kilimanjaro International Airport and transfer to your lodge. Briefing on the upcoming adventure.",
        accommodation: "Karama Lodge",
        accommodationUrl: "https://www.karama-lodge.com"
      },
      {
        day: "Day 2",
        title: "Arusha to Central Serengeti",
        description: "Journey to the heart of the Serengeti. Afternoon wildlife drive in the Seronera Valley.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 3",
        title: "Central to Western Serengeti",
        description: "Travel to the Western Corridor, a critical part of the migration path where herds assemble before crossing the Grumeti.",
        accommodation: "Mbalageti Tented Camp",
        accommodationUrl: "https://mbalageti.com"
      },
      {
        day: "Day 4",
        title: "Full Day Western Serengeti",
        description: "Dedicated to observing the migration and the predator prey interactions at the Grumeti River.",
        accommodation: "Mbalageti Tented Camp",
        accommodationUrl: "https://mbalageti.com"
      },
      {
        day: "Day 5",
        title: "Western to Central Serengeti",
        description: "Drive back to the Central Serengeti, exploring new tracks and identifying hidden big cats.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 6",
        title: "Ngorongoro Crater Floor",
        description: "Descend into the crater for a phenomenal wildlife display in one of the world's most unique calderas.",
        accommodation: "Embalakai Ngorongoro Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 7",
        title: "Departure",
        description: "Final sunrise and transfer back to Arusha for your onward journey.",
        accommodation: "Departure"
      }
    ],
    included: [
      "Professional safari guide and driver",
      "Private 4x4 vehicle with Wi Fi",
      "All meals and accommodation specified",
      "All park entry and concession fees"
    ],
    excluded: [
      "Tips and gratuities",
      "Personal items and insurance",
      "Alcoholic beverages"
    ]
  },
  "oluway-farms-day-trip": {
    slug: "oluway-farms-day-trip",
    title: "Day Trip To Oluway Farms",
    subtitle: "An Authentic Ranch Experience",
    description: "Enter the untamed interior of Tanzania's countryside for a once in a lifetime ranch experience. Become part of the land, the animals, and the wild rhythm of herding life.",
    image: "/ouluway.webp",
    duration: "1 Day",
    difficulty: "Easy",
    price: "$110",
    highlights: [
      "Walk alongside local herders with cattle, sheep, and goats",
      "Authentic farm to table lunch prepared on an open flame",
      "Learn traditional dairy farming and sustainable pastoral methods",
      "Guided nature walk on the pristine golden plains"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Ranch Pickup",
        description: "Transfer from your accommodation to the pristine plains of Oluway Farms.",
        accommodation: "N/A"
      },
      {
        day: "08:30 AM",
        title: "Welcome to the Wild",
        description: "Arrival at Oluway Farms. Welcome with warm Tanzanian tea as the sun illuminates the landscape."
      },
      {
        day: "09:00 AM",
        title: "Into the Herd",
        description: "Walk alongside herders as they lead livestock through open fields, experiencing the deep connection to the land."
      },
      {
        day: "10:30 AM",
        title: "Farm Life Experience",
        description: "Hands on activities: milking cows, gathering fresh eggs, and learning about pastoral sustainability."
      },
      {
        day: "12:30 PM",
        title: "The Ranch Feast",
        description: "Celebration of the land with fresh vegetables and grilled meats cooked over an open fire."
      },
      {
        day: "02:00 PM",
        title: "Nature Walk (Optional)",
        description: "Guided walk on the plains where the quiet of the land speaks louder than words."
      },
      {
        day: "03:30 PM",
        title: "Final Goodbye",
        description: "Tea under the acacia tree as the sun sets over the plains before departure."
      }
    ],
    included: [
      "All transfers as outlined",
      "Farm to table lunch and refreshments",
      "Guided ranch activities",
      "Services of an English speaking guide"
    ],
    excluded: [
      "Tips for the farm staff",
      "Personal items"
    ]
  },
  "maasai-mara-serengeti": {
    slug: "maasai-mara-serengeti",
    title: "9 Day Maasai Mara, Serengeti & Ngorongoro",
    subtitle: "The East Africa Highlights",
    description: "A cross border odyssey through the very best of Kenya and Tanzania. From the legendary plains of the Maasai Mara to the endless horizons of the Serengeti, this trip covers the world's most famous wildlife sanctuaries.",
    image: "/9-days-mara-serengeti.webp",
    duration: "9 Days",
    difficulty: "Moderate",
    price: "$3,000",
    highlights: [
      "Cross border safari covering both Kenya and Tanzania",
      "Visit the Sheldrick Elephant Orphanage and Giraffe Centre",
      "Full day exploration of the world famous Maasai Mara",
      "Track the Great Migration across the Isebania border"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Arusha/Nairobi Arrival",
        description: "Arrival and welcome. Depending on your entry point, we explore the local highlights of either Nairobi or Arusha.",
        accommodation: "Local Premium Hotel"
      },
      {
        day: "Day 2",
        title: "Journey to Maasai Mara",
        description: "Travel to the Maasai Mara National Reserve. Afternoon game drive in one of Africa's most popular wildlife destinations.",
        accommodation: "Ol Moran Tented Camp",
        accommodationUrl: "https://olmorantentedcamp.com"
      },
      {
        day: "Day 3",
        title: "Full Day Maasai Mara",
        description: "A full day of game viewing. Witness the vast herds and predators. Optional hot air balloon safari or Maasai village visit.",
        accommodation: "Ol Moran Tented Camp",
        accommodationUrl: "https://olmorantentedcamp.com"
      },
      {
        day: "Day 4",
        title: "Maasai Mara to Serengeti",
        description: "Travel south and cross the Isebania border into Tanzania's Serengeti National Park.",
        accommodation: "Serengeti Heritage Camp",
        accommodationUrl: "https://serengetiheritagecamp.com"
      },
      {
        day: "Day 5",
        title: "Serengeti Western Corridor",
        description: "Explore the Western Corridor and the Grumeti River, tracking the migration's progress.",
        accommodation: "Serengeti Heritage Camp",
        accommodationUrl: "https://serengetiheritagecamp.com"
      },
      {
        day: "Day 6",
        title: "Serengeti Central Plains",
        description: "Game drive in the Seronera Valley, the heart of the Serengeti, known for its high leopard and lion sightings.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 7",
        title: "Serengeti to Ngorongoro",
        description: "Morning game drive in Serengeti before heading towards the Ngorongoro Conservation Area.",
        accommodation: "Pamoja Farm Lodge",
        accommodationUrl: "https://pamojaafricatz.com"
      },
      {
        day: "Day 8",
        title: "Ngorongoro Crater Floor",
        description: "A full day inside the crater, observing the Big Five and the unique soda lake ecosystem.",
        accommodation: "Pamoja Farm Lodge",
        accommodationUrl: "https://pamojaafricatz.com"
      },
      {
        day: "Day 9",
        title: "Departure",
        description: "Final breakfast and transfer to Kilimanjaro International Airport for your flight home.",
        accommodation: "Departure"
      }
    ],
    included: [
      "All park and entry fees in Kenya and Tanzania",
      "High spec 4x4 Safari vehicles",
      "Professional safari guides",
      "Internal regional transfers",
      "Full board accommodation"
    ],
    excluded: [
      "Visas for Kenya and Tanzania",
      "International flights",
      "Personal travel insurance",
      "Tips and alcoholic drinks"
    ]
  },
  "ultimate-bush-beach": {
    slug: "ultimate-bush-beach",
    title: "10 Day Ultimate Tanzania Safari & Zanzibar",
    subtitle: "Adventure & Relaxation Combined",
    description: "The perfect balance of exhilarating wildlife tracking and luxurious beach relaxation. Explore Northern Tanzania's giants before flying to the white sands of Zanzibar.",
    image: "/10-days-bush-safari.avif",
    duration: "10 Days",
    difficulty: "Easy",
    price: "$3,500",
    highlights: [
      "Complete Big Five safari in Northern Tanzania",
      "Fly from the bush to the tropical paradise of Zanzibar",
      "Stay in premium tented lodges immersed in nature",
      "Unwind on the pristine, turquoise beaches of the Indian Ocean"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Arrival in Arusha",
        description: "Warm welcome and transfer to your lodge for pre safari relaxation.",
        accommodation: "Arusha Planet Lodge",
        accommodationUrl: "https://www.planet-lodges.com"
      },
      {
        day: "Day 2",
        title: "Tarangire National Park",
        description: "Full day in Tarangire, the land of giants and ancient baobab trees.",
        accommodation: "Sangaiwe Tented Lodge",
        accommodationUrl: "https://sangaiwe.com"
      },
      {
        day: "Day 3",
        title: "Tarangire to Serengeti",
        description: "Scenic drive through the Ngorongoro highlands into the vast Serengeti plains.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 4",
        title: "Serengeti Plains",
        description: "Full day of game drives tracking the Great Migration through the central plains.",
        accommodation: "Serengeti Embalakai Camp",
        accommodationUrl: "https://embalakaicamps.com"
      },
      {
        day: "Day 5",
        title: "Northern Serengeti",
        description: "Explore the northern reaches of the park near the Mara River.",
        accommodation: "Heritage Migration Camp",
        accommodationUrl: "https://heritagecampsandlodges.com"
      },
      {
        day: "Day 6",
        title: "Ngorongoro Crater",
        description: "Descend into the crater for a phenomenal final safari day before flying out.",
        accommodation: "Pamoja Farm Lodge",
        accommodationUrl: "https://pamojaafricatz.com"
      },
      {
        day: "Day 7",
        title: "Flight to Zanzibar",
        description: "Fly from Arusha/Manyara to Zanzibar. Transfer to your beach resort.",
        accommodation: "Zanzibar Beach Resort",
        accommodationUrl: "https://zanzibarbeachresort.co.tz"
      },
      {
        day: "Day 8 9",
        title: "Zanzibar Beach Bliss",
        description: "Days at leisure. Optional Stone Town tour, Spice farm visit, or snorkeling at Mnemba Atoll.",
        accommodation: "Zanzibar Beach Resort",
        accommodationUrl: "https://zanzibarbeachresort.co.tz"
      },
      {
        day: "Day 10",
        title: "Departure",
        description: "Transfer to Zanzibar International Airport for your departure flight.",
        accommodation: "Departure"
      }
    ],
    included: [
      "Domestic flight from Arusha to Zanzibar",
      "All land transfers and park fees",
      "Luxury tented lodge accommodation",
      "All meals on safari",
      "Beach resort on Zanzibar (Half Board)"
    ],
    excluded: [
      "International airfare",
      "Zanzibar infrastructure tax",
      "Tips for guides and hotel staff",
      "Laundry and premium drinks"
    ]
  },
  "ultimate-safari-5d": {
    slug: "ultimate-safari-5d",
    title: "5 Day The Ultimate Tanzania Wildlife Safari",
    subtitle: "Compact & Immersive",
    description: "A high impact journey through Tanzania's northern circuit. Witness elephant herds, the legendary Serengeti, and the unique cultural heritage of Lake Eyasi.",
    image: "/5-days-safari.webp",
    duration: "5 Days",
    difficulty: "Easy",
    price: "$1,000",
    highlights: [
      "Explore four distinct national parks in five days",
      "Cultural encounter with the Hadzabe and Datoga tribes",
      "Chance to see the tree climbing lions of Lake Manyara",
      "Descend into the UNESCO world heritage Ngorongoro Crater"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Arusha",
        description: "Arrival at Kilimanjaro International Airport (JRO). Transfer to your hotel for a briefing and rest before the ultimate safari begins.",
        accommodation: "Arusha Planet Lodge",
        accommodationUrl: "https://www.planet-lodges.com"
      },
      {
        day: "Day 1",
        title: "Tarangire National Park",
        description: "Game drive in Tarangire, famous for its high concentration of elephants and baobab trees.",
        accommodation: "Njia Panda Tented Lodge",
        accommodationUrl: "https://njiapandatentedlodge.com"
      },
      {
        day: "Day 2",
        title: "Serengeti National Park",
        description: "Drive to the Serengeti. Afternoon game drive in the Seronera Valley.",
        accommodation: "Pamoja Serengeti Camp",
        accommodationUrl: "https://pamojaafricatz.com/pamoja-serengeti-camp/"
      },
      {
        day: "Day 3",
        title: "Serengeti to Ngorongoro",
        description: "Morning safari in Serengeti before heading to the crater's rim.",
        accommodation: "Njia Panda Tented Lodge",
        accommodationUrl: "https://njiapandatentedlodge.com"
      },
      {
        day: "Day 4",
        title: "Lake Eyasi Culture",
        description: "Experience the traditional lifestyle of the Hadzabe hunter gatherers and Datoga blacksmiths.",
        accommodation: "Manyara Best View Lodge",
        accommodationUrl: "https://manyarabestview.com"
      },
      {
        day: "Day 5",
        title: "Lake Manyara National Park",
        description: "Morning game drive in Manyara before returning to Arusha/JRO.",
        accommodation: "Departure"
      }
    ],
    included: [
      "All park fees and tribal visit fees",
      "Safari vehicle with open roof",
      "Professional guide",
      "Full board lodge accommodation"
    ],
    excluded: [
      "Tips",
      "Personal items",
      "Insurance"
    ]
  },
  "wonderful-tanzania-4d": {
    slug: "wonderful-tanzania-4d",
    title: "4 Day Wonderful Tanzania Wildlife Safari",
    subtitle: "The Big Three Highlights",
    description: "Focus on the 'Big Three': Tarangire, Serengeti, and Ngorongoro. The most efficient route to see the Big Five and iconic landscapes.",
    image: "/4-day-tanzania.webp",
    duration: "4 Days",
    difficulty: "Easy",
    price: "$800",
    highlights: [
      "The most efficient route to see the Big Five",
      "Breathtaking views from the Ngorongoro Crater rim",
      "Sunset game drives in the Serengeti",
      "Giant Baobabs and Elephants of Tarangire"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Meet our team at the airport and transfer to your Arusha hotel. Pre safari briefing and final preparations.",
        accommodation: "Arusha Planet Lodge",
        accommodationUrl: "https://www.planet-lodges.com"
      },
      {
        day: "Day 1",
        title: "Tarangire National Park",
        description: "Game drive in the elephant paradise of Tarangire.",
        accommodation: "Pamoja Farm Lodge",
        accommodationUrl: "https://pamojaafricatz.com"
      },
      {
        day: "Day 2",
        title: "Serengeti National Park",
        description: "Travel to and explore the central plains of the Serengeti.",
        accommodation: "Serengeti Tortilis Camp",
        accommodationUrl: "https://tortiliscamps.com"
      },
      {
        day: "Day 3",
        title: "Serengeti to Ngorongoro",
        description: "Final Serengeti drive and journey to the Ngorongoro rim.",
        accommodation: "Rhino Lodge",
        accommodationUrl: "https://www.ngorongorocratertanzania.org/accommodation/rhino-lodge/"
      },
      {
        day: "Day 4",
        title: "Ngorongoro Crater Floor",
        description: "Descend into the crater for a morning of phenomenal wildlife viewing, then return to Arusha/JRO.",
        accommodation: "Departure"
      }
    ],
    included: [
      "Park fees and crater service fees",
      "4x4 Land Cruiser",
      "Unlimited mileage game drives",
      "Meals and accommodation"
    ],
    excluded: [
      "Optional activities",
      "Tips",
      "Personal insurance"
    ]
  },
  "amazing-wildlife-3d": {
    slug: "amazing-wildlife-3d",
    title: "3 Day Tanzania Amazing Wildlife Safari",
    subtitle: "The Best Short Safari",
    description: "Perfect for those with limited time or as an add on to a Kilimanjaro trek. Experience the elephant haven of Tarangire, the world famous Ngorongoro Crater, and the bird rich Lake Manyara.",
    image: "/3-day-wildlife.webp",
    duration: "3 Days",
    difficulty: "Easy",
    price: "$600",
    highlights: [
      "Compact tour of Tarangire, Ngorongoro, and Manyara",
      "Guaranteed sightings of the Big Five in the Crater",
      "Tree climbing lions and flamingos of Manyara"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Arusha",
        description: "Airport transfer to your hotel. Meet your guide for a brief overview of your 3 day wildlife tour.",
        accommodation: "Nsya Lodge",
        accommodationUrl: "https://nsyalodge.com"
      },
      {
        day: "Day 1",
        title: "Arusha to Tarangire National Park",
        description: "Full day game drive in Tarangire, known for its massive elephant herds and ancient baobab trees.",
        accommodation: "Nsya Lodge",
        accommodationUrl: "https://nsyalodge.com"
      },
      {
        day: "Day 2",
        title: "Ngorongoro Crater Floor",
        description: "A full day inside the Ngorongoro Crater, observing the Big Five in their natural amphitheater.",
        accommodation: "Nsya Lodge",
        accommodationUrl: "https://nsyalodge.com"
      },
      {
        day: "Day 3",
        title: "Lake Manyara National Park",
        description: "Final game drive in Manyara, famous for tree climbing lions and soda lake flamingos, before returning to Arusha/JRO.",
        accommodation: "Departure"
      }
    ],
    included: [
      "All park fees and crater fees",
      "Safari vehicle and guide",
      "Meals and accommodation as specified",
      "Bottled water on safari"
    ],
    excluded: [
      "Tips",
      "Personal items",
      "Drinks at the lodge"
    ]
  },
  "popular-wildlife-2d": {
    slug: "popular-wildlife-2d",
    title: "2 Day Popular Tanzania Wildlife Safari",
    subtitle: "Quick & Rewarding",
    description: "A weekend perfect safari covering the two most divergent ecosystems: the baobab studded Tarangire and the lush crater floor of Ngorongoro.",
    image: "/2-days-popular.avif",
    duration: "2 Days",
    difficulty: "Easy",
    price: "$500",
    highlights: [
      "Vast elephant herds of Tarangire",
      "Complete Big Five experience in the Ngorongoro Crater",
      "Ideal for travelers with very limited time"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Tanzania",
        description: "Meet and greet at the airport followed by a transfer to your Arusha accommodation. Final briefing for the weekend safari.",
        accommodation: "Arusha Planet Lodge"
      },
      {
        day: "Day 1",
        title: "Tarangire National Park",
        description: "Full day game drive in the land of giants.",
        accommodation: "Njia Panda Tented Lodge",
        accommodationUrl: "https://njiapandatentedlodge.com"
      },
      {
        day: "Day 2",
        title: "Ngorongoro Crater Floor",
        description: "Morning crater tour for a high density wildlife experience, then transfer to JRO/Arusha.",
        accommodation: "Departure"
      }
    ],
    included: [
      "Professional guide and 4x4 vehicle",
      "All park and entry fees",
      "Full board lodge accommodation",
      "Transfers to/from Arusha/Moshi"
    ],
    excluded: [
      "International flights",
      "Tips",
      "Personal travel insurance"
    ]
  },
  "lake-natron-adventure-2d": {
    slug: "lake-natron-adventure-2d",
    title: "2 Day Lake Natron Perfect Adventure",
    subtitle: "Alien Landscapes & Maasai Culture",
    description: "Venture off the beaten path to the mystical soda lake of Natron. A landscape lover's paradise at the foot of the Mountain of God.",
    image: "/2-days-natron.avif",
    duration: "2 Days",
    difficulty: "Moderate",
    price: "$600",
    highlights: [
      "Stunning crimson waters of Lake Natron",
      "Visit the Engare Sero Waterfalls and Gorge",
      "View the active Ol Doinyo Lengai volcano",
      "Breeding grounds for millions of Lesser Flamingos"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Arusha",
        description: "Arrival and transfer to your hotel. Briefing on the unique conditions and culture of the Lake Natron region.",
        accommodation: "Arusha Planet Lodge"
      },
      {
        day: "Day 1",
        title: "Arusha to Lake Natron",
        description: "Drive through the Rift Valley. Shoreline walk to see flamingos and a hike to the Engare Sero waterfalls.",
        accommodation: "Lake Natron Tented Camp",
        accommodationUrl: "https://lakenatroncamp.com"
      },
      {
        day: "Day 2",
        title: "Lake Natron to Arusha",
        description: "Early morning lake photography, visit to a Maasai Boma for cultural immersion, then return to Arusha.",
        accommodation: "Departure"
      }
    ],
    included: [
      "WMA fees and village fees",
      "Transfers and guide services",
      "All meals and accommodation",
      "Waterfall guide"
    ],
    excluded: [
      "Optional volcano climb fee",
      "Tips",
      "Personal items"
    ]
  },
  "lake-eyasi-cultural": {
    slug: "lake-eyasi-cultural",
    title: "Lake Eyasi Cultural Day Trip",
    subtitle: "Ancient Tribes & Hidden Lake",
    description: "Go beyond the wildlife and step back in time. Encounter the Hadzabe hunter gatherers and the Datoga blacksmiths on the shores of the mystical Lake Eyasi.",
    image: "/day-eyasi.webp",
    duration: "1 Day",
    difficulty: "Easy",
    price: "$125",
    highlights: [
      "Join the Hadzabe on a traditional hunt",
      "Witness Datoga blacksmiths at their open fire forges",
      "Stunning shores of the shallow soda lake",
      "Enriching cultural exchange with Tanzania's oldest tribes"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Morning Pickup",
        description: "Your guide will meet you at your Arusha or Karatu accommodation for a briefing before we head into the Rift Valley.",
        accommodation: "N/A"
      },
      {
          day: "Morning",
          title: "Drive to Lake Eyasi",
          description: "Depart from Arusha/Karatu early for the Rift Valley's hidden gem.",
          accommodation: "N/A"
      },
      {
          day: "Late Morning",
          title: "Hadzabe Encounter",
          description: "Learn tracking skills and see how the Hadzabe use handmade bows and honey gathering techniques.",
          accommodation: "N/A"
      },
      {
          day: "Afternoon",
          title: "Datoga Blacksmiths & Lake Walk",
          description: "See the craft of metalworking and enjoy a shoreline walk before returning to Arusha/Karatu.",
          accommodation: "N/A"
      }
    ],
    included: [
        "Private 4x4 safari vehicle",
        "Professional local guide",
        "Picnic lunch and mineral water",
        "WMA and village entry fees"
    ],
    excluded: [
        "Tips",
        "Personal items",
        "Activities not mentioned"
    ]
  },
  "materuni-coffee-waterfalls": {
    slug: "materuni-coffee-waterfalls",
    title: "Materuni Coffee & Waterfalls Day Trip",
    subtitle: "The Foothills of Kilimanjaro",
    description: "Hike through lush rainforests to the 80m high Materuni Waterfall, followed by a hands on organic coffee making experience with the local Chagga community.",
    image: "/day-materuni..webp",
    duration: "1 Day",
    difficulty: "Moderate",
    price: "$70",
    highlights: [
      "80 meter high cascading waterfall",
      "Authentic Chagga cultural experience",
      "Harvest, roast, and brew your own coffee",
      "Panoramic views of Mount Kilimanjaro"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Moshi/Arusha Pickup",
        description: "Morning pickup from your hotel followed by a short drive to the foothills of Mount Kilimanjaro.",
        accommodation: "N/A"
      },
      {
          day: "Morning",
          title: "Hike to Materuni Waterfall",
          description: "A scenic hike through banana and coffee plantations to the base of the waterfall.",
          accommodation: "N/A"
      },
      {
          day: "Lunch",
          title: "Traditional Chagga Meal",
          description: "Enjoy a locally prepared lunch in the heart of the village.",
          accommodation: "N/A"
      },
      {
          day: "Afternoon",
          title: "The Coffee Experience",
          description: "Learn the entire processing cycle of coffee from bean to cup.",
          accommodation: "N/A"
      }
    ],
    included: [
        "Professional village guide",
        "Traditional Chagga lunch",
        "Coffee tour and tasting",
        "Village entry fees"
    ],
    excluded: [
        "Tips",
        "Personal expenses",
        "Alcoholic beverages"
    ]
  },
  "tarangire-day-trip": {
      slug: "tarangire-day-trip",
      title: "Tarangire National Park day trip",
      subtitle: "Land of the Giants",
      description: "Short on time but want to see the Big Five? Tarangire is the best day trip destination in the north, famous for its elephants and baobab trees.",
      image: "/day-tarangire.webp",
      duration: "1 Day",
      difficulty: "Easy",
      price: "$180",
      highlights: [
        "Highest concentration of elephants in Tanzania",
        "Ancient Baobab trees 'The Trees of Life'",
        "Abundant birdlife (550+ species)",
        "Predators near the Tarangire River"
      ],
      itinerary: [
        {
          day: "Arrival",
          title: "Arusha Pickup",
          description: "Early morning meeting with your safari guide and departure for the land of giants.",
          accommodation: "N/A"
        },
        {
            day: "Morning",
            title: "Arusha to Tarangire",
            description: "2 hour drive through scenic landscapes to the park gate.",
            accommodation: "N/A"
        },
        {
            day: "Midday",
            title: "Game Drive & Picnic",
            description: "Intense wildlife viewing along the river followed by lunch at a scenic viewpoint.",
            accommodation: "N/A"
        },
        {
            day: "Afternoon",
            title: "Second Game Drive",
            description: "Explore the acacia woodlands and swamps before returning to Arusha in the evening.",
            accommodation: "N/A"
        }
      ],
      included: [
          "Professional safari guide",
          "Open roof 4x4 vehicle",
          "Park entry and conservation fees",
          "Boxed picnic lunch"
      ],
      excluded: [
          "Tips",
          "Insurance",
          "Drinks outside of water"
      ]
  },
  "arusha-national-park-day-trip": {
      slug: "arusha-national-park-day-trip",
      title: "Arusha National Park Day Trip",
      subtitle: "The Hidden Gem Next Door",
      description: "The most diverse park in the north, just 45 minutes from Arusha. Experience a unique walking safari and view the stunning Momella Lakes.",
      image: "/day-arusha.webp",
      duration: "1 Day",
      difficulty: "Average",
      price: "$200",
      highlights: [
        "Guided walking safari with an armed ranger",
        "Pink flamingos of the Momella Lakes",
        "Rare Black and White Colobus monkeys",
        "Stunning views of Mount Meru and Kilimanjaro"
      ],
      itinerary: [
        {
          day: "Arrival",
          title: "City Pickup",
          description: "Quick transfer from your Arusha hotel to the park gates, just 45 minutes away.",
          accommodation: "N/A"
        },
        {
            day: "Morning",
            title: "Forest Game Drive",
            description: "Explore the montane forest and the Ngurdoto Crater rim.",
            accommodation: "N/A"
        },
        {
            day: "Midday",
            title: "Walking Safari & Picnic",
            description: "Step out of the car for a 2 hour walk to the Tululusia Waterfalls.",
            accommodation: "N/A"
        },
        {
            day: "Afternoon",
            title: "Momella Lakes",
            description: "Canoeing (optional) or game drive around the lakes for birdlife and giraffes.",
            accommodation: "N/A"
        }
      ],
      included: [
          "Ranger fees for walking safari",
          "Park entrance fees",
          "English speaking guide",
          "Transfers to/from Arusha"
      ],
      excluded: [
          "Optional canoeing fee",
          "Tips",
          "Lunch (unless requested)"
      ]
  },
  "chemka-hot-springs-day-trip": {
      slug: "chemka-hot-springs-day-trip",
      title: "Chemka (Kikuletwa) Hot Springs Day Trip",
      subtitle: "A Tropical Oasis in the Desert",
      description: "Tucked away in the dry Maasai land lies a crystal clear oasis. Swim, relax, and swing into the turquoise waters of Chemka Hot Springs.",
      image: "/day-chemka.avif",
      duration: "1 Day",
      difficulty: "Very Easy",
      price: "$85",
      highlights: [
        "Pristine turquoise waters",
        "Surrounded by lush fig trees",
        "Rope swings into the deep pools",
        "Authentic local lunch in the bush"
      ],
      itinerary: [
        {
          day: "Arrival",
          title: "Moshi/Arusha Pickup",
          description: "Morning pickup and transfer through the Maasai scrublands towards the hidden oasis.",
          accommodation: "N/A"
        },
        {
            day: "Morning",
            title: "Drive to the Oasis",
            description: "Drive through dusty scrublands to the hidden underground springs.",
            accommodation: "N/A"
        },
        {
            day: "Midday",
            title: "Swim & Relax",
            description: "Free time for swimming, snorkeling, and the famous 'natural fish spa' pedicure.",
            accommodation: "N/A"
        },
        {
            day: "Afternoon",
            title: "Bush Lunch & Return",
            description: "Savor a local meal before heading back to Moshi/Arusha.",
            accommodation: "N/A"
        }
      ],
      included: [
          "Village entry fees",
          "Private transfers",
          "Hot local lunch",
          "Safety equipment if needed"
      ],
      excluded: [
          "Alcoholic drinks",
          "Tips",
          "Towel rental"
      ]
  },
  "arusha-night-tour": {
    slug: "arusha-night-tour",
    title: "Arusha Night Tour: City Lights & Local Nights",
    subtitle: "Feel the Pulse of Tanzania's Safari Capital",
    description: "Experience Arusha after dark! This guided evening tour visits the city's best bars, lounges, and music venues. Enjoy refreshing cocktails, locally brewed beers, and authentic Tanzanian snacks as you hop from rooftop viewpoints to hidden local pubs. The night vibrates with live Afrobeat and traditional music, karaoke fun, and warm local hospitality.",
    image: "/night-arushalife.webp",
    duration: "4 to 5 Hours",
    difficulty: "Easy",
    price: "$70",
    highlights: [
      "Authentic Arusha Vibe: Visit popular nightspots like local beer halls and hidden gems",
      "Live Music & Dancing: Dance to Afrobeat or Bongo Flava tunes at a local club",
      "Local Flavors: Sample Tanzanian craft beers and exotic cocktails",
      "Stunning Views: Rooftop lounges offering panoramic views of city lights and Mount Meru",
      "Safety & Comfort: Professional guide and private transport included"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Evening Briefing",
        description: "Meet your nightlife guide at your hotel for a safety overview and a preview of the evening's venues.",
      },
      {
        day: "18:00",
        title: "Hotel Pickup & Transfer",
        description: "Guests are picked up from their Arusha city hotel around sunset."
      },
      {
        day: "18:30",
        title: "Sundowner Drinks",
        description: "Enjoy a brief sunset sundowner with views of Mount Meru."
      },
      {
        day: "19:00",
        title: "Dinner at Local Restaurant",
        description: "Head to a local Tanzanian restaurant for dinner (think grilled meats or Samaki wa Kupaka)."
      },
      {
        day: "20:00",
        title: "Bar & Brewery Crawl",
        description: "Continue to a series of bars and lounges (craft brewery or shisha café) where you’ll mingle and sample specialties."
      },
      {
        day: "21:00",
        title: "Live Music & Dancing",
        description: "Stop at a live music venue or club, dancing to Afrobeat or Bongo Flava tunes."
      },
      {
        day: "22:00",
        title: "Nightcap & Return",
        description: "Final relaxed nightcap (perhaps a local tea or coffee) before returning to your drop off point."
      }
    ],
    included: [
      "Hotel/guesthouse pickup and drop off in central Arusha",
      "Professional, knowledgeable English speaking guide",
      "Private transportation between all venues",
      "Dinner at a local Tanzanian restaurant",
      "Standard bar entry fees",
      "Two complimentary drinks (Standard/Premium tiers)"
    ],
    excluded: [
      "Additional alcoholic beverages and snacks",
      "Tips and gratuities for guides and venue staff",
      "Personal items and souvenirs",
      "ID/Passport (required for entry to some venues)"
    ],
    seo: {
      title: "Arusha Night Tour Discover Arusha’s Vibrant Nightlife | Tanzania Unwrapped",
      description: "Experience Arusha after dark! Enjoy cocktails, craft beers, and live music on a guided evening tour of Arusha’s bars and clubs. Book your Arusha Night Tour today!",
      keywords: "Arusha Night Tour, Arusha nightlife, Arusha evening tour, Arusha bars and clubs, Tanzania night tour"
    },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": "Arusha Night Tour",
      "description": "A guided evening tour of Arusha exploring the city’s nightlife: rooftop cocktails, live music, local cuisine, and bar hopping for an authentic taste of Tanzanian culture.",
      "touristType": ["Adventure", "Culture"],
      "itinerary": [
        { "@type": "HowToStep", "name": "Hotel Pickup", "text": "Hotel pickup in Arusha city to start the evening tour."},
        { "@type": "HowToStep", "name": "Sunset Drinks", "text": "Enjoy sundowner cocktails with a view of Mount Meru."},
        { "@type": "HowToStep", "name": "Dinner at Local Restaurant", "text": "Taste traditional Tanzanian cuisine at a city restaurant."},
        { "@type": "HowToStep", "name": "Bar & Brewery Crawl", "text": "Visit craft bars and lounges to try local beers and cocktails."},
        { "@type": "HowToStep", "name": "Live Music & Dancing", "text": "Dance to Afrobeat and live DJ sets at a local nightclub."},
        { "@type": "HowToStep", "name": "Return to Hotel", "text": "Nightcap and safe return to your accommodation."}
      ],
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": 60.00,
        "highPrice": 150.00,
        "priceCurrency": "USD"
      }
    }
  },
  "forodhani-night-market": {
    slug: "forodhani-night-market",
    title: "Forodhani Night Market: Zanzibar Street Food Safari",
    subtitle: "A Melting Pot of Zanzibari Flavors",
    description: "In historic Stone Town, the Forodhani Gardens beside the old harbor comes alive at sunset as a world famous food market. Taste everything from fresh grilled seafood skewers and coconut nut breads to iconic local dishes like 'urojo' (Zanzibar mix soup) and the legendary 'Zanzibar pizza'.",
    image: "/night-forodhani.webp",
    duration: "2 to 3 Hours",
    difficulty: "Easy",
    price: "$45",
    highlights: [
      "Authentic Street Flavors: Try spicy urojo, sugarcane juice, and Zanzibar pizza",
      "Cultural Experience: Immerse yourself in Zanzibar's Arab, Persian, and African heritage",
      "Harbor Ambiance: Enjoy cool ocean breezes and views of the dhow filled harbor",
      "Local Interaction: Our guide introduces you to friendly vendors and explains the dishes' origins",
      "Family Friendly: All ages enjoy this vibrant, festive market atmosphere"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Stone Town Meeting",
        description: "Gather with your guide at a central historic landmark as the market begins to stir.",
      },
      {
        day: "18:00",
        title: "Meet in Stone Town",
        description: "Gather at a central spot in Stone Town (e.g., Old Fort square) as vendors light their grills."
      },
      {
        day: "18:15",
        title: "Walk to Forodhani",
        description: "Enjoy a short stroll through the historic streets to the Gardens."
      },
      {
        day: "18:30",
        title: "Street Food Tasting",
        description: "Sample a variety of dishes: start with tangy urojo soup with fritters and chutney."
      },
      {
        day: "19:30",
        title: "Zanzibar Pizza",
        description: "Watch a chef prepare your Zanzibar pizza, folded with savory or sweet toppings."
      },
      {
        day: "20:00",
        title: "Desserts & Drinks",
        description: "Indulge in freshly pressed ginger lime sugarcane juice and a sweet coconut bread."
      },
      {
        day: "20:30",
        title: "Market Tour Concludes",
        description: "End with a stroll by the sea wall before returning to your hotel."
      }
    ],
    included: [
      "Knowledgeable local Zanzibari food guide",
      "Tasting menu of 5 6 different street food samples",
      "Freshly pressed sugarcane juice or local soda",
      "Walking tour of Stone Town's historic market area",
      "Small souvenir (e.g., local spice packet)"
    ],
    excluded: [
      "Additional snacks or large seafood platters (e.g., lobster)",
      "Alcoholic beverages (not typically served in the market)",
      "Transportation from hotels outside Stone Town",
      "Tips for the market chefs and guide"
    ],
    seo: {
      title: "Forodhani Night Market Tour Zanzibar Street Food Feast | Tanzania Unwrapped",
      description: "Join our guided Forodhani Night Market tour in Stone Town. Taste Zanzibar pizza, spicy urojo soup, fresh seafood and more at this lively open air market. Book now!",
      keywords: "Forodhani Night Market, Zanzibar night market, Zanzibar street food, Stone Town food tour"
    },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": "Forodhani Night Market Experience",
      "description": "An evening food tour in Stone Town’s Forodhani Gardens. Taste Zanzibar pizza, fresh seafood, samosas, urojo soup and other local dishes at the famous open-air market.",
      "touristType": ["Food", "Culture"],
      "itinerary": [
        { "@type": "HowToStep", "name": "Meet in Stone Town", "text": "Gather at a central point in Stone Town early evening."},
        { "@type": "HowToStep", "name": "Walk to Forodhani Gardens", "text": "Enjoy a short stroll through historic streets to the market."},
        { "@type": "HowToStep", "name": "Street Food Tasting", "text": "Sample grilled seafood, Zanzibar pizza, falafel and fresh juices from various stalls."},
        { "@type": "HowToStep", "name": "Local Delicacies", "text": "Try Urojo soup with fritters and chutney, and finish with sweet coconut bread."},
        { "@type": "HowToStep", "name": "Evening Stroll", "text": "Relax by the sea wall and soak up the lively night market atmosphere before ending the tour."}
      ],
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": 30.00,
        "highPrice": 70.00,
        "priceCurrency": "USD"
      }
    }
  },
  "serengeti-star-gazing": {
    slug: "serengeti-star-gazing",
    title: "Serengeti Star Gazing: Safari of the Stars",
    subtitle: "A Celestial Safari Under the African Sky",
    description: "Leave the city lights behind for a celestial safari under the pristine Serengeti sky. In this exclusive overnight experience, venture into the park at dusk to witness the Milky Way and thousands of stars emerging over the endless savannah, accompanied by the sounds of the African night.",
    image: "/night-serengeti.webp",
    duration: "1 Night",
    difficulty: "Moderate",
    price: "$350",
    highlights: [
      "Pristine Night Sky: Zero light pollution reveals the Milky Way in vivid detail",
      "Professional Guidance: Learn about Southern Hemisphere constellations and planets",
      "Wildlife at Night: Experience the Serengeti's nocturnal side on a night game drive",
      "Luxury & Comfort: Stay in a premium tented camp with open ceilings for skywatching",
      "Campfire Moments: Sip hot cocoa by the fire while listening to lion roars"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Safari Transfer",
        description: "Pickup and transfer into the heart of the Serengeti as the sun begins to dip.",
      },
      {
        day: "16:00",
        title: "Departure to Serengeti",
        description: "Travel from Arusha or a local airstrip to the Serengeti region by 4x4 or light aircraft."
      },
      {
        day: "18:00",
        title: "Camp Setup & Sunset Sundowner",
        description: "Arrive at the camp, settle in, and enjoy a drink as the sun sets over the plains."
      },
      {
        day: "18:30",
        title: "Dinner at Camp",
        description: "Enjoy a gourmet dinner at the safari camp or lodge while the first stars appear."
      },
      {
        day: "19:30",
        title: "Stargazing Session",
        description: "Guided session with a telescope and red light torch to observe galaxies and star clusters."
      },
      {
        day: "21:00",
        title: "Night Wildlife Safari",
        description: "Optional night game drive to see lions, hyenas, and leopards with spotlights."
      },
      {
        day: "22:30",
        title: "Overnight Rest",
        description: "Return to camp for rest under the starry sky; depart the following morning."
      }
    ],
    included: [
      "One night luxury tented camp accommodation",
      "All meals (Dinner on Day 1, Breakfast on Day 2)",
      "Guided stargazing session with professional equipment",
      "Night game drive in a specialized 4x4 vehicle",
      "Serengeti National Park entry and camping fees",
      "Arusha Serengeti transfers (Standard/Premium tiers)"
    ],
    excluded: [
      "International airfare and visas",
      "Personal items and insurance",
      "Tips for the astronomy guide and camp staff",
      "Alcoholic beverages beyond sundowner drinks",
      "Optional hot air balloon flight for the next morning"
    ],
    seo: {
      title: "Serengeti Star Gazing Tour Sleep Under the African Sky | Tanzania Unwrapped",
      description: "Spend a night under the Serengeti stars! Our stargazing safari includes dinner, a guided sky tour with telescopes, and optional night game drive. Book now!",
      keywords: "Serengeti star gazing, Serengeti night safari, Tanzania stargazing, Africa night sky"
    },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": "Serengeti Star Gazing Experience",
      "description": "An overnight Serengeti safari focusing on the night sky. Includes dinner at camp, guided stargazing with telescope under the Milky Way, and an optional night game drive to see nocturnal wildlife.",
      "touristType": ["Adventure", "Luxury"],
      "itinerary": [
        { "@type": "HowToStep", "name": "Depart to Serengeti", "text": "Travel from Arusha to the Serengeti by road or air in late afternoon."},
        { "@type": "HowToStep", "name": "Camp Dinner", "text": "Enjoy a hot dinner at the safari camp while the sun sets."},
        { "@type": "HowToStep", "name": "Stargazing Session", "text": "Observe stars and planets through a telescope with our guide after dark."},
        { "@type": "HowToStep", "name": "Night Wildlife Drive", "text": "Optional guided night game drive to spot lions, hyenas and other nocturnal animals."},
        { "@type": "HowToStep", "name": "Overnight Rest", "text": "Return to camp to sleep under the Serengeti sky; depart next morning."}
      ],
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": 300.00,
        "highPrice": 800.00,
        "priceCurrency": "USD"
      }
    }
  },
  "safari-kilimanjaro-8d": {
    slug: "safari-kilimanjaro-8d",
    title: "8 Day Safari & Kilimanjaro Adventure",
    subtitle: "Conquer the Peak & Explore the Plains",
    description: "The ultimate Tanzanian challenge and reward. This 8 day expedition combines a 6 day trek on Mount Kilimanjaro via the Marangu Route with a premier 2 day safari in Tarangire and the Ngorongoro Crater. Witness the sunrise from the Roof of Africa and then recover among the giants of the Serengeti and the Big Five of the caldera.",
    image:"/8-day-safari-kilimanjaro.webp",
    duration: "8 Days",
    difficulty: "Challenging",
    price: "$3,850",
    highlights: [
      "Conquer Mount Kilimanjaro via the classic 'Coca Cola' Marangu Route",
      "Stand on Uhuru Peak, the highest point in Africa (5,895m)",
      "Acclimatize with comfortable A frame hut accommodations on the mountain",
      "Witness the legendary elephant herds of Tarangire National Park",
      "Descend into the Ngorongoro Crater to find the Big Five in a single day",
      "Seamless adventure combining high altitude trekking and wildlife safari"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Welcome to Moshi",
        description: "Arrive in Moshi and transfer to your hotel. Meet your guides for a detailed trek briefing, gear check, and final preparations for the climb.",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 1",
        title: "Marangu Gate to Mandara Hut",
        description: "Start with a drive to Marangu Gate (1,860m). Hike through the lush rainforest, home to blue monkeys and vibrant birdlife, to reach Mandara Hut.",
        distance: "8 km",
        time: "4 to 5 hours",
        elevation: "2,700m",
        accommodation: "Mandara Hut"
      },
      {
        day: "Day 2",
        title: "Mandara Hut to Horombo Hut",
        description: "The trail leaves the forest and enters the moorland zone. Enjoy clear views of the Kibo and Mawenzi peaks as you climb to Horombo Hut.",
        distance: "12 km",
        time: "6 to 7 hours",
        elevation: "3,720m",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 3",
        title: "Acclimatization Day at Horombo",
        description: "A crucial rest day. Take an optional hike to Zebra Rocks (4,020m) to help your body adjust to the altitude while enjoying the alpine scenery.",
        distance: "5 to 10 km",
        time: "Varies",
        elevation: "3,720m",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 4",
        title: "Horombo Hut to Kibo Hut",
        description: "Trek across the 'Saddle' a lunar landscape of alpine desert between the peaks. Reach Kibo Hut and rest early for the midnight summit push.",
        distance: "10 km",
        time: "5 to 6 hours",
        elevation: "4,703m",
        accommodation: "Kibo Hut"
      },
      {
        day: "Day 5",
        title: "Summit Day: Uhuru Peak",
        description: "The final ascent begins at midnight. Reach Gilman’s Point at dawn, then push to Uhuru Peak (5,895m). Descent back to Horombo Hut for celebration.",
        distance: "22 km",
        time: "12 to 15 hours",
        elevation: "5,895m",
        accommodation: "Horombo Hut"
      },
      {
        day: "Day 6",
        title: "Descent to Gate & Moshi",
        description: "A final descent through the forest to Marangu Gate to receive your certificates. Transfer back to Moshi for a hot shower and well deserved rest.",
        distance: "20 km",
        time: "5 to 6 hours",
        accommodation: "Kiliwonders Hotel Moshi"
      },
      {
        day: "Day 7",
        title: "Tarangire National Park Safari",
        description: "Drive to Tarangire, famous for its massive baobab trees and huge elephant herds. Enjoy a full day game drive in the golden savannah.",
        accommodation: "Njia Panda Tented Lodge"
      },
      {
        day: "Day 8",
        title: "Ngorongoro Crater & Departure",
        description: "Descend into the world's largest volcanic caldera. Track lions, leopards, and rhinos on the crater floor before transferring to JRO for your flight.",
        accommodation: "Departure"
      }
    ],
    included: [
      "All airport and park transfers",
      "Hotel accommodation in Moshi before and after the trek",
      "Park entry fees, hut fees, and rescue fees",
      "Professional mountain and safari guides",
      "Porters and mountain chef",
      "All meals on the trek and safari",
      "Safety equipment including oxygen and pulse oximeters"
    ],
    excluded: [
      "International flights and visas",
      "Travel insurance",
      "Tips for the mountain and safari crew",
      "Personal trekking gear (available for rent)",
      "Alcoholic beverages"
    ],
    seo: {
      title: "8 Day Kilimanjaro Trek & Wildlife Safari Tanzania Unwrapped",
      description: "Combine the Marangu Route trek on Mt. Kilimanjaro with a 2 day safari in Tarangire and Ngorongoro Crater. Conquer the peak and see the Big Five.",
      keywords: "Kilimanjaro and safari combo, 8 day Tanzania tour, Marangu route trek, Ngorongoro crater safari, Tarangire national park"
    },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": "8 Day Safari & Kilimanjaro Adventure",
      "description": "A combination tour featuring a 6 day trek of Mount Kilimanjaro via the Marangu Route followed by a 2 day wildlife safari in Tarangire and Ngorongoro Crater.",
      "touristType": ["Mountaineering", "Wildlife Safari"],
      "itinerary": [
        { "@type": "HowToStep", "name": "Arrival in Moshi", "text": "Preparation and briefing for the Kilimanjaro trek."},
        { "@type": "HowToStep", "name": "Marangu Route Trek", "text": "6 days of trekking to reach Uhuru Peak and descend."},
        { "@type": "HowToStep", "name": "Tarangire Safari", "text": "Full day wildlife viewing in the park of giants."},
        { "@type": "HowToStep", "name": "Ngorongoro Crater", "text": "Big Five safari in the volcanic caldera before departure."}
      ],
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": 3200.00,
        "highPrice": 4500.00,
        "priceCurrency": "USD"
      }
    }
  },
  "honeymoon-escape-10d": {
    slug: "honeymoon-escape-10d",
    title: "10 Day Honeymoon Escape",
    subtitle: "Romance on the Spice Island & Serengeti Plains",
    description: "Escape into romance with a luxury 10 day honeymoon blending secluded Zanzibar beaches with a heart pounding Serengeti safari. From private beachfront villas to candlelit dinners and personalized surprises, every moment is crafted for love.",
    image: "/10-days-honeyman.webp",
    duration: "10 Days",
    difficulty: "Easy",
    price: "$3,000",
    highlights: [
      "Private beachfront villas and candlelit dinners",
      "UNESCO listed Stone Town cultural walking tour",
      "Serengeti National Park safari with potential Great Migration viewing",
      "Romantic sunset dhow cruise with champagne"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Arrive in Zanzibar",
        description: "Transfer to Stone Town. Evening walking tour of Stone Town’s UNESCO listed alleys and historic sites. Welcome dinner at a rooftop restaurant.",
        accommodation: "Stone Town Luxury Hotel"
      },
      {
        day: "Day 1",
        title: "Spice Farm & Beach Transfer",
        description: "Spice Farm tour (touch, taste and smell exotic spices). Afternoon transfer to Nungwi/Kendwa beach resort. Sunset swim and private beachfront dinner.",
        accommodation: "Beachfront Resort Villa"
      },
      {
        day: "Day 2",
        title: "Leisure & Sunset Dhow Cruise",
        description: "Leisure day by the ocean snorkeling, swimming, or spa. Evening sunset dhow cruise with champagne.",
        accommodation: "Beachfront Resort Villa"
      },
      {
        day: "Day 3",
        title: "Fly to the Mainland",
        description: "Transfer to Zanzibar airport for your flight to Arusha. Afternoon in a luxury lodge near Tarangire, famous for baobabs and elephant herds. Game drive at sunset.",
        accommodation: "Tarangire Luxury Lodge",
        accommodationUrl: "https://pamojaafricatz.com/tarangire-luxury-hideaway"
      },
      {
        day: "Day 4",
        title: "Tarangire Safari",
        description: "Tarangire National Park safari with picnic lunch among elephants. Return to lodge for a romantic dinner under the stars.",
        accommodation: "Tarangire Luxury Lodge",
        accommodationUrl: "https://pamojaafricatz.com/tarangire-luxury-hideaway"
      },
      {
        day: "Day 5",
        title: "Lake Manyara Safari",
        description: "Drive to Lake Manyara; game drive in lush forests and lakes (look for tree climbing lions and flamingos). Overnight in tented luxury camp near Ngorongoro.",
        accommodation: "Ngorongoro Tented Luxury Camp",
        accommodationUrl: "https://heritagecampsandlodges.com"
      },
      {
        day: "Day 6",
        title: "Into the Serengeti",
        description: "Morning Serengeti safari: explore vast savannas (seasonal Great Migration viewing possible). Afternoon leisure at a private camp.",
        accommodation: "Serengeti Private Camp",
        accommodationUrl: "https://heritagecampsandlodges.com"
      },
      {
        day: "Day 7",
        title: "Full Day Serengeti",
        description: "Full day Serengeti drives (optional balloon safari at dawn). Relaxing sundowners overlooking the plains.",
        accommodation: "Serengeti Private Camp",
        accommodationUrl: "https://heritagecampsandlodges.com"
      },
      {
        day: "Day 8",
        title: "Ngorongoro Crater Floor",
        description: "Ngorongoro Crater rim tour: morning game drive at the crater floor (Big Five). Afternoon drive back toward Arusha.",
        accommodation: "Arusha Luxury Lodge",
        accommodationUrl: "https://www.planet-lodges.com"
      },
      {
        day: "Day 9",
        title: "Departure",
        description: "Leisure morning or optional Maasai village visit before your flight back home.",
        accommodation: "Departure"
      }
    ],
    included: [
      "All airport and inter island transfers",
      "4×4 safari vehicle with professional guide",
      "Accommodations in luxury lodges and beach villas",
      "Most meals (Half or Full Board)",
      "All national park fees and dhow cruise"
    ],
    excluded: [
      "International flights and visas",
      "Travel insurance",
      "Personal tips and alcoholic drinks",
      "Optional balloon safari"
    ],
    seo: {
      title: "10 Day Zanzibar Honeymoon Escape Romantic Safari & Beach",
      description: "Celebrate love with a luxury 10 day Zanzibar honeymoon. Package blends Serengeti safari, UNESCO Stone Town, spice tours, and pristine beaches.",
      keywords: "Zanzibar honeymoon packages, romantic Zanzibar resorts, Zanzibar honeymoon safari combo, luxury honeymoon Zanzibar"
    },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      "name": "10 Day Zanzibar Honeymoon Escape",
      "description": "A 10 day romantic safari and beach journey for couples, featuring Serengeti game drives, Ngorongoro Crater, and luxury beach resorts in Zanzibar.",
      "touristType": "Couples",
      "offers": {
        "@type": "Offer",
        "priceCurrency": "USD",
        "price": "3000.00",
        "availability": "https://schema.org/InStock"
      }
    }
  },
  "zanzibar-safari-extension-6d": {
    slug: "zanzibar-safari-extension-6d",
    title: "6 Day Safari Extension",
    subtitle: "The Perfect Beach Wrap up",
    description: "Swap the Serengeti for Seychelles like waters. Designed for guests who crave a blissful beach escape after their safari. Lounge on white sands, snorkel among tropical fish, and discover historic Stone Town.",
    image: "/6-days-safari.webp",
    duration: "6 Days",
    difficulty: "Easy",
    price: "$1,200",
    highlights: [
      "Seamless flight from safari to paradise",
      "Safari Blue full day dhow excursion",
      "Stone Town & Prison Island cultural tours",
      "Authentic spice plantation experience"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Fly to Paradise",
        description: "Fly from Arusha/Kilimanjaro to Zanzibar. Transfer to your beach resort on the East or North Coast. Evening free to relax by the pool or beach.",
        accommodation: "Beach Resort"
      },
      {
        day: "Day 1",
        title: "Beach Bliss",
        description: "Leisure day at the beach. Morning snorkeling or paddle boarding in turquoise waters. Sunset stroll on the sand.",
        accommodation: "Beach Resort"
      },
      {
        day: "Day 2",
        title: "Stone Town & Prison Island",
        description: "Morning guided tour of Stone Town. Afternoon boat ride to Prison (Changuu) Island to meet giant tortoises and snorkel.",
        accommodation: "Stone Town Boutique Hotel"
      },
      {
        day: "Day 3",
        title: "Spice & Culture",
        description: "Half day spice plantation tour followed by an afternoon at leisure. Evening sunset dhow cruise with snacks.",
        accommodation: "Beach Resort"
      },
      {
        day: "Day 4",
        title: "Safari Blue Excursion",
        description: "Full day dhow trip: snorkeling in coral reefs, a sandbank BBQ picnic, and potential dolphin watching.",
        accommodation: "Beach Resort"
      },
      {
        day: "Day 5",
        title: "Farewell",
        description: "Morning beach time or optional nature walk in Jozani Forest before your departure flight.",
        accommodation: "Departure"
      }
    ],
    included: [
      "Airport and inter island transfers",
      "4 nights beach resort accommodation",
      "Guided Stone Town and Spice tours",
      "Safari Blue excursion and equipment",
      "All taxes and professional guide"
    ],
    excluded: [
      "International flights and visas",
      "Optional sports (diving, kitesurf)",
      "Gratuities and personal expenses",
      "Travel insurance"
    ],
    seo: {
      title: "6 Day Zanzibar Island Extension Beach After Safari",
      description: "Extend your Tanzanian safari with a 6 day Zanzibar beach escape. Relax on white sand beaches, tour Stone Town, spice farms and snorkel.",
      keywords: "Zanzibar safari extension, Zanzibar post safari beach, 6 day Zanzibar itinerary, Safari Blue Zanzibar"
    }
  },
  "zanzibar-family-adventure-7d": {
    slug: "zanzibar-family-adventure-7d",
    title: "7 Day Family Adventure",
    subtitle: "Fun for All Ages",
    description: "Tailored for families, this 7 day adventure balances beach time with kid friendly excursions. Build sandcastles on calm shores, encounter rare monkeys, and discover underwater wonders together.",
    image: "/7-days-family.webp",
    duration: "7 Days",
    difficulty: "Easy",
    price: "$3,500",
    highlights: [
      "Rare red colobus monkey spotting in Jozani Forest",
      "Interactive spice farm and village tour",
      "Safari Blue family dhow trip with snorkeling",
      "Family friendly suites and beach villas"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Island Welcome",
        description: "Arrive Zanzibar; transfer to family friendly resort in Nungwi. Relax on the beach and enjoy a family dinner.",
        accommodation: "Family Beach Resort"
      },
      {
        day: "Day 1",
        title: "Monkey Spotting & Pool Fun",
        description: "Morning visit to Jozani Forest to see the rare red colobus monkeys. Afternoon at the resort pool.",
        accommodation: "Family Beach Resort"
      },
      {
        day: "Day 2",
        title: "Spice Farm & Village Tour",
        description: "Kids touch and taste exotic spices. Afternoon beach time and coconut climbing demonstration.",
        accommodation: "Family Beach Resort"
      },
      {
        day: "Day 3",
        title: "Stone Town Scavenger Hunt",
        description: "Visit historic sites with a kid friendly scavenger hunt in Stone Town's alleys. Ice cream treat included!",
        accommodation: "Family Beach Resort"
      },
      {
        day: "Day 4",
        title: "Safari Blue Family Trip",
        description: "Snorkeling with guides, sandbank picnic, and optional dolphin spotting. Sunset BBQ beach dinner.",
        accommodation: "Family Beach Resort"
      },
      {
        day: "Day 5",
        title: "Beach Leisure at Paje",
        description: "Windsurfing lessons for teens or sandcastle building for younger kids at Paje Beach. Evening folklore dance show.",
        accommodation: "Family Beach Resort"
      },
      {
        day: "Day 6",
        title: "Departure",
        description: "Leisure morning for one last dip before your transfer to the airport or ferry.",
        accommodation: "Departure"
      }
    ],
    included: [
      "Airport transfers in child seat equipped vehicles",
      "6 nights in family suites or connecting rooms",
      "Daily breakfast and specified lunches",
      "All guided family excursions and gear"
    ],
    excluded: [
      "International flights and visas",
      "Optional adventure sports",
      "Gratuities and personal items"
    ],
    seo: {
      title: "7 Day Zanzibar Family Beach Adventure Kid Friendly Fun",
      description: "A 7 day Zanzibar family holiday with beaches, wildlife, and cultural tours. Family friendly resorts, Jozani monkeys, and Safari Blue.",
      keywords: "Zanzibar family vacation, Zanzibar kids friendly tours, family Zanzibar resort, Jozani Forest family trip"
    }
  },
  "zanzibar-spice-culture-5d": {
    slug: "zanzibar-spice-culture-5d",
    title: "5 Day Spice & Culture",
    subtitle: "Heritage & Tropical Shores",
    description: "Ideal for culture enthusiasts and couples seeking an active island break. Weave together historic Stone Town, lush spice plantations, and Swahili cooking with a taste of the Indian Ocean.",
    image: "/5-days-spice-culture.webp",
    duration: "5 Days",
    difficulty: "Moderate",
    price: "$900",
    highlights: [
      "Authentic Swahili cooking class with a local chef",
      "Guided Stone Town architectural walking tour",
      "Snorkeling trip to Mnemba/Kwale reefs",
      "Historic Stone Town and beach resort stays"
    ],
    itinerary: [
      {
        day: "Arrival",
        title: "Stone Town Immersion",
        description: "Arrive Zanzibar; transfer to Stone Town. Afternoon walking tour of the Old Fort and famous carved doors. Rooftop dinner.",
        accommodation: "Stone Town Boutique Hotel"
      },
      {
        day: "Day 1",
        title: "Spice, Jozani & Cooking",
        description: "Spice plantation tour followed by Jozani Forest monkeys. Evening Swahili cooking class with a local chef.",
        accommodation: "Stone Town Boutique Hotel"
      },
      {
        day: "Day 2",
        title: "Mnemba Reef Snorkeling",
        description: "Dhow trip to a sandbank for snorkeling on vibrant coral reefs. Picnic lunch and potential dolphin spotting.",
        accommodation: "Beach Resort"
      },
      {
        day: "Day 3",
        title: "Northern Coast & Fishing Village",
        description: "Visit the colorful Nungwi fishing village. Afternoon leisure for spa or boutique shopping. Sunset dhow cruise.",
        accommodation: "Beach Resort"
      },
      {
        day: "Day 4",
        title: "Farewell",
        description: "Leisure morning for one last swim before your transfer back to the airport or ferry.",
        accommodation: "Departure"
      }
    ],
    included: [
      "Airport transfers and ground transport",
      "Mixed boutique hotel and beach resort stay",
      "All specified tours and Swahili cooking class",
      "Snorkeling equipment and guides"
    ],
    excluded: [
      "International airfare and visas",
      "Gratuities and personal insurance",
      "Optional evening entertainment"
    ],
    seo: {
      title: "5 Day Zanzibar Spice & Culture Escape Beach & Heritage",
      description: "Immerse yourself in Zanzibar's history and beaches. 5 day tour includes Stone Town, spice farm, Jozani Forest, and cooking class.",
      keywords: "Zanzibar culture tours, Stone Town walking tour, Zanzibar spice tour, Zanzibar cooking class"
    }
  }
};
