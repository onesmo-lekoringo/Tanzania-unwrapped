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
    date: "December 29, 2026",
    readTime: "15 min read",
    title: "Tanzania Safari and Zanzibar: How to Plan the Perfect Trip",
    excerpt: "Plan your Tanzania safari and Zanzibar trip: how many days, north vs south, why beach comes last, plus visas, insurance and health tips.",
    image: "/blog/blog-wildlife-safari.webp",
    slug: "tanzania-safari-and-zanzibar-how-to-plan-the-perfect-trip",
    featured: true,
    metaTitle: "Tanzania Safari and Zanzibar: How to Plan the Perfect Trip – Tanzania Unwrapped",
    metaDescription: "Plan your Tanzania safari and Zanzibar trip: how many days, north vs south, why beach comes last, plus visas, insurance and health tips.",
    keywords: "Tanzania safari and Zanzibar, Tanzania safari planning, northern vs southern safari circuit, Zanzibar beach holiday, Tanzania visa, Tanzania visitor insurance",
    content: `
      <p>So, you’re dreaming of lions at breakfast and ocean waves by the weekend. Great choice! A Tanzania safari and Zanzibar trip gives you two holidays in one. The tricky part is deciding how to split your time, but still Tanzania safari and Zanzibar is a best choice.</p>
      <p>Should you chase elephants for a week or flop on the sand instead? Don’t worry. You don’t need a math’s degree or a crystal ball. You just need to know what kind of traveller you are.</p>

      <h2>Start the Tanzania safari and Zanzibar with Your Magic Number</h2>
      <p>For most people, ten days is a lovely place to start. You could spend six days on safari and four days by the sea. That gives you time for adventure without coming home more tired than before.</p>
      <p>Think of the safari as the exciting part of your story. You’ll wake early, bounce along dusty tracks and scan the grass for twitching ears. It’s thrilling, but it can also wear you out.</p>
      <p>Zanzibar is your happy ending. Here, your biggest decision might be whether to swim before lunch or after it.</p>
      <p>Remember to count travel time too. Your first and last days may disappear into airports, transfers and check-ins. A “ten-day holiday” can feel much shorter if you forget this.</p>

      <h2>Short on Time? Try Seven or Eight Days for the Tanzania safari and Zanzibar</h2>
      <p>Only have a week? You can still enjoy both, as long as you keep things simple. Try four days on safari and three or four at the beach.</p>
      <p>Pick one safari area or two parks that sit close together. For example, you could explore Tarangire and the Ngorongoro Crater from the north. You’ll spend more time spotting animals and less time watching the road.</p>
      <p>It’s tempting to squeeze in every famous name. Resist! Your holiday isn’t a supermarket sweep.</p>
      <p>A short flight can take you toward the coast and save precious hours. Check the schedules early, because connections can shape your whole plan.</p>

      <h2>Got Ten to Twelve Days? Lucky You!</h2>
      <p>This is the sweet spot for many first-time visitors. You can give the bush six or seven days and keep four or five for the island.</p>
      <p>With this much time, you can add the Serengeti without rushing quite so much. Its wide plains deserve more than a quick wave from your jeep. Stay at least two or three nights if you can.</p>
      <p>Wildlife doesn’t follow your diary. A leopard may nap all morning, then suddenly decide to show off. Extra time gives you more chances to catch those special moments.</p>
      <p>On the beach side, you can mix lazy days with a little exploring. Wander through Stone Town, join a spice tour or take a boat trip. You can also do absolutely nothing. That counts as an activity on holiday.</p>

      <h2>Two Weeks: Slow Down and Savor It</h2>
      <p>With 14 days, you get the delicious gift of breathing space. Consider eight nights on safari and five or six in Zanzibar.</p>
      <p>You can linger at a waterhole, chat with your guide and enjoy a slow breakfast. You might even finish that book you’ve carried across three countries.</p>
      <p>Could you stay longer in the bush? Of course! Wildlife lovers may happily choose ten safari days and three beach days. Sun seekers can flip the balance. There are no holiday police waiting to inspect your plan.</p>

      <h2>Which Traveller Are You?</h2>
      <p>Still scratching your head? Ask yourself what would disappoint you most. Would it be missing a big cat or leaving the beach too soon?</p>
      <p>If animals make your heart race, give the bush more time. If work has left you running on fumes, protect your beach days. If you’re traveling with children, plan fewer hotel changes and more time to rest.</p>
      <p>Your budget matters too. Safari nights often cost more than beach nights, so adjusting the split can help.</p>

      <h2>Your Simple Planning Recipe</h2>
      <p>Start with your total number of nights. Next, set aside time for flights and transfers. Then choose your safari areas before filling the remaining days with beach time.</p>
      <p>Most importantly, leave a little room to enjoy where you are. Your best Tanzania safari and Zanzibar memory may not be on your checklist. It could be a giraffe peeking over a tree or a warm evening beside the ocean.</p>
      <p>So, how many days should you give each one? Enough to feel excited in the bush and relaxed on the beach. Ten to twelve days is a brilliant target, but your perfect trip is the one that fits you.</p>

      <h2>Northern Versus Southern Safari Circuits</h2>
      <p>You’ve decided on a Tanzania safari and Zanzibar holiday. High five! Now comes another delicious decision: should you head north or south?</p>
      <p>The north is the famous one with the star-studded cast. The south is the quieter cousin who knows all the secret spots. Both can give you goosebumps, so there’s no wrong answer. There’s only the circuit that suits you best.</p>

      <h3>Head North for the Big Names</h3>
      <figure>
        <img src="/blog/head-north-kilimanjaro.webp" alt="Trekkers heading north toward Mount Kilimanjaro in northern Tanzania" />
        <figcaption>Most northern Tanzania adventures begin near Arusha or Mount Kilimanjaro.</figcaption>
      </figure>
      <p>If you’ve watched wildlife documentaries, you’ve probably seen northern Tanzania. This circuit includes the Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara. Most trips begin in Arusha or near Kilimanjaro.</p>
      <p>The Serengeti is where your eyes may struggle to find the edge. Golden plains stretch far into the distance. You might see lions lounging on rocks or cheetahs scanning for lunch. The Great Migration also moves through this ecosystem during the year.</p>
      <p>Next, you can peer into the Ngorongoro Crater. It’s like a giant natural bowl filled with wildlife. Buffalo, zebras, hippos and elephants all share the neighbourhood.</p>
      <p>Tarangire brings huge baobab trees and impressive elephant herds. Lake Manyara adds forests, birds and cheeky baboons. You get plenty of variety without repeating the same view each day.</p>
      <p>The catch? You’ll have company. Popular sightings can attract several vehicles, especially during busy months. A lion may look calm, but your camera-clicking neighbours might not.</p>

      <h3>Go South for Space and Surprises</h3>
      <p>Do you like the idea of fewer vehicles and a wilder feel? Point your compass south. The main stars here are Nyerere National Park and Ruaha National Park. Mikumi is another handy option.</p>
      <p>Nyerere is wonderful if you enjoy mixing things up. You can explore by vehicle, boat or on foot with trained guides. Drifting along the Rufiji River gives you a fresh view of safari life. Watch for hippos, crocodiles and colorful birds.</p>
      <p>Ruaha feels rugged and grand. Picture baobabs, rocky hills and sandy riverbeds. It’s known for elephants, big cats and the chance of spotting wild dogs.</p>
      <p>Those dogs don’t take bookings, though. You’ll need patience and a little luck.</p>
      <p>The south often costs extra to reach, especially if you fly between parks. Some camps also close during the long rains. Check this before you start packing your favourite hat.</p>

      <h3>Which One Works with the Beach?</h3>
      <p>Here’s the good news: both circuits pair happily with Zanzibar. You can usually fly from safari airstrips to the island, sometimes with a stop or connection.</p>
      <p>From the north, your journey may take you through Arusha or directly from a Serengeti airstrip. From the south, Dar es Salaam is a useful gateway. Nyerere is especially convenient if you want a shorter hop.</p>
      <p>Still, don’t judge the journey by the map alone. Flight times, connections and luggage limits all matter. A simple route gives you more time for sunshine and fewer chances to study airport chairs.</p>

      <h3>North or South: Your Quick Match</h3>
      <p>Choose the north if this is your first safari and you want classic scenes. It’s also a strong pick if the Serengeti has lived on your wish list for years.</p>
      <p>Choose the south if you’ve been on safari before or love peaceful surroundings. It suits you if a boat trip sounds as exciting as a game drive.</p>
      <p>First-timers can absolutely enjoy the south, too. You don’t need a special safari badge. You simply need curiosity and realistic expectations.</p>
      <p>Traveling in the greener months? Ask which roads, camps and activities will be open. For many travellers, June to October is a lovely time for either circuit.</p>

      <h3>Can You Have Both?</h3>
      <p>Yes, if you have plenty of time and a flexible budget. About two weeks or more gives you a comfortable start. However, squeezing both into one short trip can feel like speed dating with national parks.</p>
      <p>You’ll enjoy more by choosing one circuit and giving it your full attention. Save the other for next time. See how sneakily you’ve planned a second holiday?</p>
      <p>Your perfect Tanzania safari and Zanzibar adventure doesn’t need every famous stop. It needs moments that make you grin, gasp and forget your emails. Whether you turn north or south, keep your eyes open. That “rock” beside the river might just yawn.</p>

      <h2>Why the Beach Usually Works Best Last</h2>
      <figure>
        <img src="/blog/blog-zanzibar-tz-beach.webp" alt="White sand beach and turquoise ocean waters in Zanzibar" />
        <figcaption>Soft white sand and turquoise Indian Ocean waters make Zanzibar the ideal finale.</figcaption>
      </figure>
      <p>Picture this. You’ve spent days bouncing along dusty tracks and waking before the birds. Now your toes are sinking into soft white sand. Someone hands you a cold coconut. Bliss!</p>
      <p>That’s why many travellers planning a Tanzania safari and Zanzibar holiday save the beach for last. It isn’t a strict rule, but it usually makes wonderful sense. Here’s why your sun lounger deserves to wait.</p>

      <h3>Your Body Will Thank You</h3>
      <p>Safari sounds relaxing because you spend lots of time sitting down. Then you meet your alarm clock. It may ring before sunrise, while your pillow begs you to stay.</p>
      <p>Game drives can be long, bumpy and dusty. Your brain stays busy too. Is that a lion? Was that an ear in the grass? Why is that zebra staring at you?</p>
      <p>It’s exciting stuff, but it takes energy. By the final drive, you’ll probably welcome a slower pace.</p>
      <p>Zanzibar gives you space to recover. You can sleep a little later, wander to breakfast and ignore your watch. Your toughest climb might be getting into a hammock.</p>
      <p>Go to the beach first, and you may only just relax before the early starts begin. That’s a rude surprise for your holiday brain.</p>

      <h3>Save the Soft Landing for the End</h3>
      <p>Every good holiday has a rhythm. Starting with safari lets you dive into adventure while you’re fresh and curious. You’re ready for wildlife, new sounds and surprise sightings.</p>
      <p>Afterward, the beach gives those memories room to sink in. You can scroll through your photos and relive your favourite moments. You may discover 47 pictures of one giraffe. No judgment here.</p>
      <p>You can also swap stories over dinner. Remember the elephant that blocked the road? How about the monkey with his eye on your snack?</p>
      <p>Ending by the ocean means you’re less likely to head home feeling frazzled. You get time to breathe before real life starts calling again.</p>

      <h3>Your Suitcase Gets an Easier Ride</h3>
      <p>Safari leaves its mark. Dust finds your socks, your hair and pockets you forgot existed. A beach break feels extra sweet after that.</p>
      <p>Pack your beachwear where you won’t need to dig for it. Keep a clean outfit handy for your arrival. Your future self will want to hug you.</p>
      <p>Small bush flights often have tight baggage limits, so pack lightly. Check the rules for every flight before you go. Some lodges offer laundry, which means you can bring fewer clothes.</p>
      <p>You can also leave island souvenir shopping until the end. That way, you won’t haul spices and carvings across the savannah.</p>

      <h3>A Smoother Journey from Bush to Blue</h3>
      <p>Many routes let you fly from a safari airstrip to Zanzibar. Some are direct, while others include stops or connections. Either way, you’re heading toward a delicious change of scenery.</p>
      <p>In the morning, you might watch wildlife from your vehicle. Later, you could be watching wooden dhows glide across the water. That’s quite a glow-up for one day!</p>
      <p>Don’t plan too much for arrival afternoon. Flights can run late, and road transfers vary. Give yourself time to check in, freshen up and find the sea.</p>
      <p>Check your journey home as well. An international connection may require an extra flight or an overnight stay. Leave a comfortable gap, especially when your flights are booked separately.</p>

      <h3>When Beach First Makes Sense</h3>
      <p>Sometimes, flipping the plan is the smarter move. Are you arriving after a very long journey? A couple of beach days can help you recover.</p>
      <p>Flight schedules, lodge availability or special events may also shape your route. If your dream safari camp only has space later, start by the sea. You won’t lose your adventure badge.</p>
      <p>Beach first can work nicely if you want your holiday to build toward a big wildlife finale. Just remember that safari mornings will arrive with enthusiasm.</p>

      <h3>Your Happy Holiday Order</h3>
      <p>So, what should you choose? For most first-time visitors, safari followed by sand is a winning combination. You begin with wonder and finish with rest.</p>
      <p>Your Tanzania safari and Zanzibar plan should still match your energy, budget and travel times. Ask yourself how you want to feel when you head home.</p>
      <p>If your answer is “happy, rested and full of stories,” put the beach at the end. The lions can handle the excitement first. Then the ocean can take care of the slow goodbye.</p>

      <h2>Entry Paperwork: Visas, Health Advice and Visitor Insurance</h2>
      <p>Paperwork may not roar like a lion, but it can certainly bite. One missing document can turn your holiday buzz into an airport headache. Luckily, you can sort most of it from your sofa. Grab your passport and a cup of something nice. Let’s get your Tanzania safari and Zanzibar adventure ready.</p>

      <h3>Check Your Passport First</h3>
      <p>Your passport is your golden ticket, so give it a quick health check. You need at least six months of validity beyond your arrival date, plus a blank visa page. Is yours looking tired or nearly expired? Renew it before you apply for anything else.</p>

      <h3>Sort Your Visa</h3>
      <p>Many visitors need a visa, while some nationalities can enter without one. Check the rule for your own passport before you pay.</p>
      <p>For many travellers, the ordinary tourist visa costs US$50 and allows a single entry for up to 90 days. Good news: it covers both the mainland and Zanzibar.</p>
      <p>Are you traveling on a US passport? Your rule is different. You’ll need a multiple-entry visa, currently listed at US$100.</p>
      <p>Apply online at the official website, <a href="https://visa.immigration.go.tz" target="_blank" rel="noopener noreferrer">visa.immigration.go.tz</a>. Give yourself a few weeks, just in case. Watch out for lookalike websites that add extra fees. Your money is much happier buying fresh mango juice.</p>

      <h3>Buy the Right Visitor Insurance</h3>
      <p>Here’s the part many older travel blogs miss. Visitor insurance is no longer only a Zanzibar thing. Mainland Tanzania began requiring it on 1 October 2026.</p>
      <p>Where you buy depends on where you first enter:</p>
      <ul>
        <li><strong>Mainland first:</strong> Buy from the National Insurance Corporation (NIC) at <a href="https://inbound.nicinsurance.co.tz" target="_blank" rel="noopener noreferrer">inbound.nicinsurance.co.tz</a>.</li>
        <li><strong>Zanzibar first:</strong> Buy from the Zanzibar Insurance Corporation (ZIC) at <a href="https://inbound.visitzanzibar.go.tz" target="_blank" rel="noopener noreferrer">inbound.visitzanzibar.go.tz</a>.</li>
      </ul>
      <p>The adult price is US$44, with cover lasting up to 92 days. Better still, you don’t have to buy it twice when visiting both places. Some travelers are exempt or pay different rates, so check your category.</p>
      <p><a href="https://inbound.nicinsurance.co.tz" target="_blank" rel="noopener noreferrer">Read more about the insurances here</a></p>
      <p>Should you skip your usual travel insurance? Please don’t! Your own policy can protect things the required cover may not. Think cancellations, lost bags or emergency evacuation from a remote camp. Read the small print, even if it makes you yawn.</p>

      <h3>Give Your Health Some Love</h3>
      <p>Book a travel clinic visit six to eight weeks before you fly. Your nurse or doctor can match advice to your age, health and route.</p>
      <p>Malaria deserves your attention. The CDC recommends preventive prescription medicine for certain areas of Tanzania. Ask which option suits you. Pack repellent, and cover your arms and legs in the evenings. Mosquitoes don’t care that you’re on holiday.</p>
      <p>Yellow fever rules can sound confusing. You may need a certificate if you arrive from a country with transmission risk. This also applies to some airport layovers of 12 hours or more in those countries. Check your whole route, including that sneaky stopover. Zanzibar checks can matter when you travel from the mainland, so ask your clinic.</p>
      <p>You should also ask about routine vaccines, typhoid and hepatitis A. Carry enough of your regular medicines, along with copies of prescriptions.</p>

      <h3>Your Stress-Free Checklist</h3>
      <p>Before you zip your suitcase, make sure you have:</p>
      <ul>
        <li>A valid passport with a blank page</li>
        <li>Your visa approval, if you need one</li>
        <li>The correct visitor insurance</li>
        <li>Your own travel insurance</li>
        <li>Any required health certificates</li>
        <li>Return or onward flight details</li>
      </ul>
      <p>Save digital copies on your phone and keep printed copies in your hand luggage. Phones love running out of battery at dramatic moments.</p>
      <p>Rules can change, so check official sources again shortly before departure. Then you can turn your attention to the fun stuff. Which hat will look best beside an elephant? Now that’s a serious travel question.</p>
    `,
    socialCaptions: [
      "Dreaming of lions at breakfast and ocean waves by the weekend? Read our complete guide to planning the perfect Tanzania safari and Zanzibar trip.",
      "Northern vs Southern safari circuits, how many days to split between bush and beach, plus 2026 visa & visitor insurance rules — all in one guide."
    ]
  }
];
