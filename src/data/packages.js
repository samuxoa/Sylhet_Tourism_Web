export const packages = [
  {
    id: 1,
    name: "2-Day Sylhet City Explorer",
    slug: "2-day-sylhet-explorer",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    duration: "2 Days / 1 Night",
    price: 8500,
    currency: "BDT",
    maxGuests: 8,
    rating: 4.7,
    reviews: 342,
    badge: "Popular",
    badgeColor: "emerald",
    highlights: ["Ratargul Swamp Forest", "Jaflong", "Lalakhal"],
    description: "A perfect quick escape covering the most iconic natural wonders of Sylhet in just 2 days. Ideal for those with limited time who want to experience the best.",
    inclusions: [
      "1-night hotel accommodation",
      "All transport (AC vehicle)",
      "Experienced guide",
      "Entry fees included",
      "Daily breakfast",
      "Boat rides at Ratargul & Lalakhal"
    ],
    exclusions: ["Lunch and dinner", "Personal expenses", "Tips"],
    itinerary: [
      { day: 1, title: "Ratargul & Jaflong", activities: ["Morning: Ratargul Swamp Forest boat ride", "Afternoon: Jaflong river & stone collection", "Evening: Reach Sylhet hotel"] },
      { day: 2, title: "Lalakhal & Departure", activities: ["Morning: Lalakhal blue river cruise", "Afternoon: Sightseeing & shopping", "Evening: Departure"] }
    ]
  },
  {
    id: 2,
    name: "3-Day Adventure Tour",
    slug: "3-day-adventure-tour",
    image: "https://images.unsplash.com/photo-1546587348-d12660c30c50?w=800&q=80",
    duration: "3 Days / 2 Nights",
    price: 14500,
    currency: "BDT",
    maxGuests: 6,
    rating: 4.9,
    reviews: 215,
    badge: "Best Value",
    badgeColor: "blue",
    highlights: ["Ham Ham Waterfall", "Bisnakandi", "Jaflong", "Ratargul"],
    description: "For the adventure seekers — trek through jungle to reach hidden waterfalls, explore river confluences, and boat through swamp forests.",
    inclusions: [
      "2-night hotel accommodation",
      "All transport (4WD vehicle)",
      "Professional trekking guide",
      "Entry & trekking fees",
      "Daily breakfast",
      "Emergency first aid kit",
      "Trekking poles rental"
    ],
    exclusions: ["Lunch and dinner", "Personal insurance", "Personal expenses"],
    itinerary: [
      { day: 1, title: "Bisnakandi & Jaflong", activities: ["Morning: Bisnakandi stone river", "Afternoon: Jaflong crystal river", "Evening: Check-in Sylhet"] },
      { day: 2, title: "Ham Ham Waterfall Trek", activities: ["Early morning: Drive to trailhead", "Full day: Ham Ham waterfall trek", "Evening: Rest at hotel"] },
      { day: 3, title: "Ratargul & Departure", activities: ["Morning: Ratargul boat ride", "Afternoon: Souvenir shopping", "Departure"] }
    ]
  },
  {
    id: 3,
    name: "Tea Garden Experience",
    slug: "tea-garden-experience",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    duration: "2 Days / 1 Night",
    price: 9500,
    currency: "BDT",
    maxGuests: 10,
    rating: 4.8,
    reviews: 428,
    badge: "Relaxing",
    badgeColor: "amber",
    highlights: ["Srimangal Tea Gardens", "Lawachara National Park", "7-Layer Tea Tasting", "Tea Factory Visit"],
    description: "Immerse yourself in the world's most beautiful tea gardens. Stay in a resort surrounded by emerald green tea estates and experience authentic tea culture.",
    inclusions: [
      "1-night tea resort stay",
      "Tea garden tour",
      "Tea factory visit",
      "Famous 7-layer tea tasting",
      "Lawachara forest walk",
      "All transport",
      "Breakfast & tea snacks"
    ],
    exclusions: ["Lunch and dinner", "Personal expenses"],
    itinerary: [
      { day: 1, title: "Arrival & Tea Gardens", activities: ["Check-in tea resort", "Guided tea garden walk", "Tea factory tour", "7-layer tea tasting", "Sunset photography"] },
      { day: 2, title: "Forest & Departure", activities: ["Morning: Lawachara National Park walk", "Birdwatching", "Checkout & departure"] }
    ]
  },
  {
    id: 4,
    name: "Waterfall Expedition",
    slug: "waterfall-expedition",
    image: "https://images.unsplash.com/photo-1432685887651-38b23cd72fb3?w=800&q=80",
    duration: "3 Days / 2 Nights",
    price: 13500,
    currency: "BDT",
    maxGuests: 8,
    rating: 4.8,
    reviews: 187,
    badge: "Adventure",
    badgeColor: "rose",
    highlights: ["Madhabkunda", "Ham Ham", "Local waterfalls", "Forest trekking"],
    description: "Chase Sylhet's most spectacular waterfalls across the Moulvibazar forests. A nature lover's dream expedition covering Bangladesh's finest cascades.",
    inclusions: [
      "2-night accommodation",
      "All transport (4WD)",
      "Expert nature guide",
      "All entry & boat fees",
      "Daily breakfast",
      "Rain gear provided",
      "Waterfall photography spots guide"
    ],
    exclusions: ["Lunch and dinner", "Personal expenses", "Travel insurance"],
    itinerary: [
      { day: 1, title: "Madhabkunda", activities: ["Drive to Moulvibazar", "Madhabkunda waterfall visit", "Temple tour", "Overnight stay"] },
      { day: 2, title: "Ham Ham Trek", activities: ["Early departure for Ham Ham", "Full-day trek", "Waterfall swimming", "Evening return"] },
      { day: 3, title: "Lesser-known falls & Departure", activities: ["Local hidden waterfalls", "Lunch in forest village", "Return to Sylhet"] }
    ]
  },
  {
    id: 5,
    name: "Family Tour Package",
    slug: "family-tour-package",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
    duration: "4 Days / 3 Nights",
    price: 28000,
    currency: "BDT",
    maxGuests: 12,
    rating: 4.7,
    reviews: 312,
    badge: "Family Friendly",
    badgeColor: "purple",
    highlights: ["Tanguar Haor", "Srimangal", "Jaflong", "Ratargul", "Madhabkunda"],
    description: "The perfect family holiday covering all of Sylhet's top family-friendly destinations. Comfortable accommodations, easy activities, and unforgettable memories for all ages.",
    inclusions: [
      "3-night family hotel accommodation",
      "Private microbus transport",
      "Family-friendly guide",
      "All entry fees",
      "Daily breakfast",
      "Boat rides (Tanguar Haor, Ratargul)",
      "Children's activity kits",
      "Travel insurance included"
    ],
    exclusions: ["Lunch and dinner", "Personal expenses"],
    itinerary: [
      { day: 1, title: "Sylhet City & Ratargul", activities: ["Check-in Sylhet hotel", "City sightseeing", "Ratargul boat ride", "Dinner together"] },
      { day: 2, title: "Jaflong & Bisnakandi", activities: ["Morning: Jaflong stone collection", "Afternoon: Bisnakandi river", "Family dinner"] },
      { day: 3, title: "Tanguar Haor", activities: ["Drive to Sunamganj", "Houseboat experience", "Bird watching", "Overnight on haor"] },
      { day: 4, title: "Srimangal & Departure", activities: ["Morning: Tea garden walk", "7-layer tea tasting", "Souvenir shopping", "Departure"] }
    ]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    country: "United Kingdom",
    flag: "🇬🇧",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
    text: "Sylhet absolutely blew my mind. Ratargul Swamp Forest feels like something from a fairy tale — a real-life version of a flooded Amazon. The local guides were incredibly knowledgeable and warm. I'll be back!",
    tour: "3-Day Adventure Tour",
    date: "December 2024"
  },
  {
    id: 2,
    name: "Marco Rossi",
    country: "Italy",
    flag: "🇮🇹",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    rating: 5,
    text: "The tea gardens of Srimangal are unlike anything I've seen in Tuscany. Rolling green hills, fresh misty air, and the most amazing tea. The 7-layer tea was a theatrical experience I'd never forget!",
    tour: "Tea Garden Experience",
    date: "November 2024"
  },
  {
    id: 3,
    name: "Yuki Tanaka",
    country: "Japan",
    flag: "🇯🇵",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    rating: 5,
    text: "Jaflong's crystal clear river is even more beautiful than the Shirakawa river in Japan. The stone-collecting tradition is charming. Bangladesh's natural beauty is severely underrated — more travelers should come here!",
    tour: "2-Day Sylhet Explorer",
    date: "February 2025"
  },
  {
    id: 4,
    name: "Amelia Johnson",
    country: "USA",
    flag: "🇺🇸",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    rating: 5,
    text: "Ham Ham Waterfall trek was the adventure of a lifetime. Six hours through dense jungle to reach a 25-meter cascade — worth every step! Tanguar Haor at sunrise with thousands of birds is something I'll treasure forever.",
    tour: "Waterfall Expedition",
    date: "January 2025"
  },
  {
    id: 5,
    name: "Ahmed Al-Rashid",
    country: "UAE",
    flag: "🇦🇪",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&q=80",
    rating: 4,
    text: "Brought my whole family for the 4-day package and everyone loved it. The children were fascinated by the swamp forest boat ride and the haor birds. Excellent service and comfortable arrangements throughout.",
    tour: "Family Tour Package",
    date: "March 2025"
  },
  {
    id: 6,
    name: "Emma Schneider",
    country: "Germany",
    flag: "🇩🇪",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&q=80",
    rating: 5,
    text: "As a landscape photographer, Bisnakandi and Lalakhal gave me the most stunning images of my career. The turquoise water against the green hills is visually extraordinary. This region deserves global recognition!",
    tour: "3-Day Adventure Tour",
    date: "October 2024"
  }
];
