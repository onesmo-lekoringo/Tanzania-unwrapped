export interface Destination {
  slug: string;
  title: string;
  eyebrow: string;
  image: string;
  description: string;
  fullDescription: string;
  badge?: string;
  highlights: string[];
  wildlife: string[];
  activities: string[];
  bestTime: {
    period: string;
    description: string;
  };
  geography: string;
}

export const destinations: Destination[] = [
  {
    slug: "serengeti",
    title: "Serengeti National Park",
    eyebrow: "Northern Circuit",
    image: "/serengeti.webp",
    description: "Witness the Great Migration on the most legendary plains on Earth.",
    fullDescription: "The Serengeti is arguably the most famous wildlife sanctuary in the world. Its name comes from the Maasai word 'Siringet', meaning 'endless plains'. Spanning over 14,000 square kilometers, it hosts the largest terrestrial mammal migration on the planet, where over 1.5 million wildebeest and hundreds of thousands of zebras and gazelles follow the rains in a never-ending cycle of life and death.",
    badge: "Most Iconic",
    highlights: ["The Great Migration", "Big Five Sightings", "Hot Air Balloon Safari", "Lion King Landscapes"],
    wildlife: ["Lion", "Leopard", "Elephant", "African Buffalo", "Cheetah", "Wildebeest", "Zebra"],
    activities: ["Morning & Evening Game Drives", "Walking Safaris", "Community Visits", "Bush Breakfasts"],
    bestTime: {
      period: "June to October",
      description: "Ideal for general wildlife viewing and witnessing the Mara River crossings (July September). January February is best for the calving season in the south."
    },
    geography: "Vast open grasslands, rocky kopjes, and riverine forests."
  },
  {
    slug: "zanzibar",
    title: "Zanzibar Archipelago",
    eyebrow: "Indian Ocean",
    image: "/zanzibar.webp",
    description: "Spice markets, dhow sails and powder soft beaches.",
    fullDescription: "Zanzibar is a tropical paradise steeped in history and culture. Known as the 'Spice Islands', it was once a major trading hub for cloves, nutmeg, and cinnamon. Today, it offers a perfect blend of white sand beaches, turquoise waters, and the historic charm of Stone Town a UNESCO World Heritage site with labyrinthine alleys and carved wooden doors.",
    badge: "Tropical Escape",
    highlights: ["Stone Town Heritage", "Pristine Beaches", "Spice Tours", "Snorkeling & Diving"],
    wildlife: ["Red Colobus Monkeys", "Giant Tortoises", "Dolphins", "Green Sea Turtles"],
    activities: ["Dhow Sunset Cruises", "Kitesurfing", "Swimming with Whale Sharks in Mafia", "Food tours"],
    bestTime: {
      period: "June to October",
      description: "The long dry season offers clear skies and perfect beach weather. December to February is also popular for its heat and scuba diving conditions."
    },
    geography: "Coral islands, palm fringed beaches, and lush inland spice plantations."
  },
  {
    slug: "ngorongoro",
    title: "Ngorongoro Crater",
    eyebrow: "UNESCO Heritage",
    image: "/ngorongoro-crater.webp",
    description: "A wildlife amphitheatre cradled in an ancient caldera.",
    fullDescription: "The Ngorongoro Crater is a natural wonder—the world's largest intact volcanic caldera. Often called the 'Eighth Wonder of the World', this 260 square kilometer crater floor is home to over 25,000 large animals, including one of the densest lion populations in Africa and the critically endangered black rhino.",
    badge: "Nature's Eden",
    highlights: ["The Big Five in One Day", "Black Rhino Sightings", "Crater Rim Views", "Maasai Bomas"],
    wildlife: ["Black Rhino", "Lion", "Elephant", "Hippo", "Flamingos", "Golden Jackals"],
    activities: ["Crater Floor Game Drives", "Rim Hiking", "Cultural Visits to Maasai Villages", "Picnics at Lerai Forest"],
    bestTime: {
      period: "Year Round",
      description: "Wildlife is resident in the crater all year. The dry season (June–October) makes spotting easier, while the wet season (November–May) is lush and great for birding."
    },
    geography: "A 600m deep volcanic caldera with grasslands, forests, and a soda lake."
  },
  {
    slug: "kilimanjaro",
    title: "Mount Kilimanjaro",
    eyebrow: "The Roof of Africa",
    image: "/mount-kilimanjaro.webp",
    description: "Climb the highest free standing mountain in the world.",
    fullDescription: "Mount Kilimanjaro is Africa's highest peak and the tallest free standing mountain in the world. Rising 5,895 meters above the sea, it is a dormant volcano with three cones: Kibo, Mawenzi, and Shira. Climbing 'Kili' is a journey through five distinct climate zones from tropical rainforest to arctic ice cap at the summit.",
    badge: "Ultimate Challenge",
    highlights: ["Summiting Uhuru Peak", "Stargazing at High Altitude", "Climbing Through 5 Climate Zones", "Glacial Views"],
    wildlife: ["Colobus Monkeys", "Blue Monkeys", "Mountain Elephants (rarely seen)", "Abundant Birdlife"],
    activities: ["Trekking & Hiking", "Photography Tours", "Materuni Waterfall Visits", "Coffee Plantation Tours"],
    bestTime: {
      period: "January to March & June to October",
      description: "These are the driest and clearest months, providing the best conditions for a successful climb. Full moons are particularly popular for summit attempts."
    },
    geography: "A massive stratovolcano with rainforests, moorlands, alpine deserts, and glaciers."
  },
  {
    slug: "maasai-steppe",
    title: "Maasai Steppe",
    eyebrow: "Culture & Connection",
    image: "/maasai-steepe.webp",
    description: "Spend time with the warriors and storytellers of the savanna.",
    fullDescription: "The Maasai Steppe is a vast, semi arid landscape that serves as the ancestral heartland of the Maasai people. Beyond its cultural significance, it is a crucial wildlife corridor connecting Tarangire and Lake Manyara. Here, cattle and wildlife coexist in a delicate balance that has lasted for centuries.",
    badge: "Cultural Heart",
    highlights: ["Authentic Maasai Interaction", "Ancient Baobab Forests", "Elephant Migration Patterns", "Traditional Storytelling"],
    wildlife: ["Elephant", "Giraffe", "Oryx", "Lesser Kudu", "Tree climbing Lions", "African Wild Dogs"],
    activities: ["Village Homestays", "Warrior Walking Safaris", "Beadwork Workshops", "Cattle Herding with Maasai"],
    bestTime: {
      period: "June to October",
      description: "The dry season sees massive herds of elephants and other wildlife gather around the Tarangire River. Cultural experiences are rewarding year round."
    },
    geography: "Open grasslands, acacia woodlands, and iconic, giant baobab trees."
  },
  {
    slug: "southern-circuit",
    title: "Ruaha & Selous",
    eyebrow: "Untamed Wild",
    image: "/ruaha-selous.webp",
    description: "Tanzania's wild south vast, untamed and wonderfully crowd free.",
    fullDescription: "For those seeking the 'real' Africa away from the crowds, the Southern Circuit is the answer. Ruaha National Park and the Selous (Nyerere National Park) offer raw, rugged wilderness. Ruaha is known for its large elephant herds and predator action, while the Selous is famous for its intricate river systems and unique boat safaris.",
    badge: "Off the Beaten Path",
    highlights: ["Rufiji River Boat Safaris", "Absolute Solitude", "Largest Elephant Populations", "Rare Wild Dog Sightings"],
    wildlife: ["African Wild Dog", "Lion", "Leopard", "Hippo", "Crocodiles", "Eland", "Sable Antelope"],
    activities: ["Boat Safaris", "Walking Safaris", "Fly Camping", "Private 4x4 Exploration"],
    bestTime: {
      period: "June to October",
      description: "The peak dry season is unbeatable for wildlife viewing as animals congregate along the Great Ruaha and Rufiji rivers."
    },
    geography: "Miombo woodlands, rugged river valleys, and vast flooded plains."
  }
];
