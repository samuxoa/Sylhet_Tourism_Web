// ============================================
// SYLHET TOURISM - Main Application
// ============================================

// ---- DATA ----
const destinations = [
  {
    id: 1, name: "Ratargul Swamp Forest", slug: "ratargul-swamp-forest", category: "Forests",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=80","https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1200&q=80","https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=1200&q=80","https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&q=80"],
    shortDesc: "Bangladesh's only freshwater swamp forest — a magical boat ride destination.",
    description: "Ratargul Swamp Forest is Bangladesh's only freshwater swamp forest and one of the few freshwater swamp forests in the world. Located in Gowainghat Upazila of Sylhet, this enchanting forest is submerged under water for about 4–5 months during monsoon season, creating a mystical flooded jungle that feels like something from another world. The dense canopy of Murta trees rising from still, dark water creates an atmosphere unlike anything else in South Asia.",
    location: "Gowainghat, Sylhet", rating: 4.8, reviews: 2840, bestSeason: "June – October",
    entryFee: "BDT 20", duration: "3–4 hours", difficulty: "Easy",
    highlights: ["Boat rides through flooded forest","Unique biodiversity","Bird watching","Photography paradise"],
    travelGuide: "Take a CNG auto-rickshaw from Sylhet city to Gowainghat (about 1 hour). Then hire a wooden boat to explore the forest. Wear light clothes and sunscreen. Best visited in the morning for calm water and golden light.",
    tags: ["Forest","Boat","Nature","Photography"]
  },
  {
    id: 2, name: "Jaflong", slug: "jaflong", category: "Rivers",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80","https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80","https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&q=80","https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80"],
    shortDesc: "Scenic hill station at the border with India — famous for crystal-clear rivers.",
    description: "Jaflong is one of the most beautiful tourist spots in Bangladesh, located at the border of Sylhet and India's Meghalaya state. The area is famous for its crystal-clear rivers carrying colorful pebbles from the Khasi Hills, lush green tea gardens, waterfalls, and the breathtaking view of the Indian mountains. Visitors can collect colorful stones from the riverbed, visit Khasi indigenous villages, and witness the stunning confluence of multiple streams.",
    location: "Gowainghat, Sylhet", rating: 4.9, reviews: 4521, bestSeason: "November – March",
    entryFee: "BDT 20", duration: "4–6 hours", difficulty: "Easy",
    highlights: ["Crystal-clear rivers","Colorful stone collection","Indian border view","Tea gardens"],
    travelGuide: "From Sylhet city, take a bus or CNG to Jaflong (about 55 km, 1.5 hours). Enjoy stone-collecting on the riverbank. Visit the Khasi village nearby. Best in winter for clear skies.",
    tags: ["River","Hills","Scenic","Border"]
  },
  {
    id: 3, name: "Lalakhal", slug: "lalakhal", category: "Rivers",
    image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1200&q=80","https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80","https://images.unsplash.com/photo-1459478309853-2c33a60058e7?w=1200&q=80","https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&q=80"],
    shortDesc: "Mesmerizing turquoise river — the Blue River of Sylhet.",
    description: "Lalakhal is famous for its stunningly clear, turquoise-blue water that earns it the nickname 'Blue River of Sylhet'. Surrounded by lush green hills and tea estates, Lalakhal offers a magical experience of drifting through emerald-colored water. The area is part of the Saree River system connecting to the Jaflong region. At certain times of year, the water appears almost neon-turquoise, making it one of the most photogenic destinations in all of Bangladesh.",
    location: "Jaintiapur, Sylhet", rating: 4.7, reviews: 3102, bestSeason: "October – February",
    entryFee: "BDT 30", duration: "3–5 hours", difficulty: "Easy",
    highlights: ["Turquoise blue water","Boat cruises","Tea garden views","Sunset photography"],
    travelGuide: "Reach Lalakhal from Sylhet via Jaintiapur road (~35 km). Hire a speed boat or engine boat. Early morning offers the clearest water. Avoid monsoon season for best color.",
    tags: ["River","Blue water","Boat","Scenic"]
  },
  {
    id: 4, name: "Bisnakandi", slug: "bisnakandi", category: "Rivers",
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80","https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200&q=80","https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80"],
    shortDesc: "Confluence of mountains, rivers and stones — Sylhet's most photogenic spot.",
    description: "Bisnakandi is often called the most beautiful place in Sylhet. Located in Kompaniganj Upazila, it is where the crystal-clear Piyain River meets the hills of the Khasi-Jaintia mountains. The landscape features massive boulders and pebbles forming natural formations surrounded by mountain streams and lush green hills, creating vistas that rival the finest natural scenery anywhere in Asia.",
    location: "Kompaniganj, Sylhet", rating: 4.8, reviews: 2756, bestSeason: "October – March",
    entryFee: "Free", duration: "4–6 hours", difficulty: "Moderate",
    highlights: ["Mountain-river confluence","Stone formations","Crystal water","Mountain views"],
    travelGuide: "From Sylhet take a CNG to Hadakata (~45 min), then a boat to Bisnakandi (~30 min). Wear water shoes. Go early to avoid crowds. Stunning at sunrise.",
    tags: ["River","Mountains","Stones","Adventure"]
  },
  {
    id: 5, name: "Bholaganj White Stone", slug: "bholaganj-white-stone", category: "Rivers",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80","https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1200&q=80","https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200&q=80","https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200&q=80"],
    shortDesc: "A vast landscape of white stones and clear water — truly surreal.",
    description: "Bholaganj is known for its unique landscape of thousands of white stones stretching across the riverbed, brought down by the rivers from the Meghalayan hills. The contrast of sparkling white stones against the blue river water and green hills creates a surreal, almost otherworldly panorama that photographers adore.",
    location: "Companiganj, Sylhet", rating: 4.6, reviews: 1893, bestSeason: "November – February",
    entryFee: "Free", duration: "3–4 hours", difficulty: "Easy",
    highlights: ["White stone landscape","River crossing","India border views","Unique geology"],
    travelGuide: "From Sylhet city, travel to Companiganj (~30 km). Hire a local guide for the stone fields. Best in dry season when water levels are low exposing the stones.",
    tags: ["River","Stones","Photography","Nature"]
  },
  {
    id: 6, name: "Ham Ham Waterfall", slug: "ham-ham-waterfall", category: "Waterfalls",
    image: "https://images.unsplash.com/photo-1546587348-d12660c30c50?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1546587348-d12660c30c50?w=1200&q=80","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80","https://images.unsplash.com/photo-1432685887651-38b23cd72fb3?w=1200&q=80","https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1200&q=80"],
    shortDesc: "Hidden jungle waterfall requiring a thrilling trek to discover.",
    description: "Ham Ham Waterfall, also known as Choturanga Waterfall, is a hidden gem deep within the Rajkandi Forest Reserve in Moulvibazar. This magnificent multi-tiered waterfall cascades about 25 meters and can only be reached after an exciting 3+ hour jungle trek through dense forest, making the discovery feel truly rewarding.",
    location: "Moulvibazar, Sylhet", rating: 4.7, reviews: 2134, bestSeason: "July – September",
    entryFee: "BDT 100", duration: "Full day (8–10 hours)", difficulty: "Challenging",
    highlights: ["25-meter waterfall","Dense jungle trek","Wildlife spotting","Refreshing swimming"],
    travelGuide: "From Kulaura station, take a CNG to Shatgaon, then trek 7 km through Rajkandi forest. Hire a local guide (mandatory). Wear trekking shoes. Start early at 7 AM.",
    tags: ["Waterfall","Trekking","Adventure","Jungle"]
  },
  {
    id: 7, name: "Madhabkunda Waterfall", slug: "madhabkunda-waterfall", category: "Waterfalls",
    image: "https://images.unsplash.com/photo-1432685887651-38b23cd72fb3?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1432685887651-38b23cd72fb3?w=1200&q=80","https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200&q=80","https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1200&q=80","https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1200&q=80"],
    shortDesc: "Bangladesh's largest waterfall with a sacred Hindu temple complex.",
    description: "Madhabkunda is Bangladesh's largest and most famous waterfall, located in Moulvibazar district. Standing at about 162 feet, it is a spectacular sight surrounded by lush green forest. The area also contains the sacred Madhabkunda temple, making it a site of both natural beauty and religious significance, especially during Baisakhi festival.",
    location: "Moulvibazar, Sylhet", rating: 4.7, reviews: 3890, bestSeason: "June – November",
    entryFee: "BDT 30", duration: "3–5 hours", difficulty: "Easy",
    highlights: ["162-foot waterfall","Madhabkunda temple","Eco park","Swimming pool"],
    travelGuide: "From Sylhet, take a bus to Barlekha (2.5 hours) then CNG to Madhabkunda. The forest department maintains nice trails. Best visited in monsoon for full waterfall flow.",
    tags: ["Waterfall","Temple","Eco-park","Culture"]
  },
  {
    id: 8, name: "Tea Gardens of Srimangal", slug: "tea-gardens-srimangal", category: "Tea Gardens",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80","https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?w=1200&q=80","https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1200&q=80","https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=1200&q=80"],
    shortDesc: "The Tea Capital of Bangladesh — rolling green hills as far as the eye can see.",
    description: "Srimangal, known as the Tea Capital of Bangladesh, hosts over 150 tea estates covering vast stretches of gently rolling hills. The sight of emerald-green tea plants stretching to the horizon is simply breathtaking. Visitors can tour the tea estates, watch tea production, taste the famous 7-layer tea, and explore the Lawachara National Park nearby.",
    location: "Srimangal, Moulvibazar", rating: 4.9, reviews: 5234, bestSeason: "October – March",
    entryFee: "BDT 50", duration: "Full day", difficulty: "Easy",
    highlights: ["150+ tea estates","7-layer tea tasting","Lawachara National Park","Tea factory tours"],
    travelGuide: "From Sylhet, take a train to Srimangal (2 hours) or bus (2.5 hours). Rent a bicycle to explore the tea gardens. Visit Nilkantha Tea Cabin for famous 7-layer tea. Stay overnight for sunrise views.",
    tags: ["Tea","Nature","Culture","Photography"]
  },
  {
    id: 9, name: "Tanguar Haor", slug: "tanguar-haor", category: "Rivers",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200&q=80","https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80","https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80","https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1200&q=80"],
    shortDesc: "A UNESCO Ramsar wetland — the 'Hakaluki of the North' with migratory birds.",
    description: "Tanguar Haor is a unique wetland ecosystem and a Ramsar site (internationally recognized wetland) in Sunamganj district. Spanning about 100 square kilometers, it is home to over 200 species of birds, 141 species of fish, and diverse aquatic flora. In winter, millions of migratory birds from Siberia descend here, creating a spectacular natural spectacle.",
    location: "Sunamganj, Sylhet", rating: 4.8, reviews: 2087, bestSeason: "November – January",
    entryFee: "BDT 100", duration: "2 days", difficulty: "Easy",
    highlights: ["Migratory birds","Houseboat overnight","Fishing villages","Sunset haor views"],
    travelGuide: "From Sunamganj town, hire a boat to Tanguar Haor (~2 hours). Arrange houseboat accommodation in advance for overnight stay. Best experienced during winter bird migration season.",
    tags: ["Wetland","Birds","Boat","Nature"]
  }
];

const hotels = [
  { id:1, name:"Rose View Hotel", type:"Luxury", image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80", location:"Sylhet City", stars:5, rating:4.7, reviews:1823, price:8500, amenities:["Free WiFi","Swimming Pool","Gym","Restaurant","Spa"], description:"Sylhet's premier 5-star hotel with panoramic views and world-class amenities.", available:true, breakfastIncluded:true },
  { id:2, name:"Noorjahan Grand Hotel", type:"Luxury", image:"https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80", location:"Zindabazar, Sylhet", stars:4, rating:4.5, reviews:2341, price:5500, amenities:["Free WiFi","Restaurant","Room Service","Parking","Meeting Rooms"], description:"A grand heritage hotel in the commercial heart of Sylhet.", available:true, breakfastIncluded:false },
  { id:3, name:"Grand Palace Hotel", type:"Budget", image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", location:"Ambarkhana, Sylhet", stars:3, rating:4.1, reviews:876, price:2500, amenities:["Free WiFi","Restaurant","Parking"], description:"Comfortable and affordable accommodation in Sylhet's busy Ambarkhana area.", available:true, breakfastIncluded:false },
  { id:4, name:"Tea Garden Resort", type:"Resort", image:"https://images.unsplash.com/photo-1506059612708-99d6c258160e?w=800&q=80", location:"Srimangal, Moulvibazar", stars:4, rating:4.8, reviews:1243, price:6500, amenities:["Free WiFi","Swimming Pool","Spa","Restaurant","Tea Tour","Cycling"], description:"Set amidst rolling tea gardens, offering an immersive tea country experience.", available:true, breakfastIncluded:true },
  { id:5, name:"Parjatan Motel Jaflong", type:"Near Tourist Spots", image:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80", location:"Jaflong, Sylhet", stars:3, rating:4.3, reviews:654, price:3500, amenities:["Free WiFi","Restaurant","River View","Parking"], description:"Located right next to the river at Jaflong, perfect for early morning visits.", available:true, breakfastIncluded:true },
  { id:6, name:"Haor Family Inn", type:"Family", image:"https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80", location:"Sunamganj", stars:3, rating:4.2, reviews:432, price:3000, amenities:["Free WiFi","Family Rooms","Restaurant","Children Play Area"], description:"Family-friendly hotel near Tanguar Haor with spacious rooms.", available:false, breakfastIncluded:false }
];

const cars = [
  { id:1, type:"Economy Car", model:"Toyota Axio", image:"https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80", price:2500, capacity:4, fuel:"CNG/Petrol", ac:true, driver:true, features:["AC","Music System","USB Charging","GPS"], description:"Perfect for city tours and short trips. Fuel-efficient and comfortable.", available:true },
  { id:2, type:"Sedan", model:"Toyota Allion", image:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80", price:3500, capacity:4, fuel:"Petrol", ac:true, driver:true, features:["AC","Leather Seats","Music System","GPS"], description:"Premium sedan for comfortable travel to all tourist destinations.", available:true },
  { id:3, type:"SUV", model:"Land Cruiser Prado", image:"https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80", price:6500, capacity:7, fuel:"Diesel", ac:true, driver:true, features:["4WD","AC","Leather Seats","Sunroof","GPS"], description:"Ideal for off-road adventures to Ham Ham Waterfall and remote destinations.", available:true },
  { id:4, type:"Luxury Car", model:"BMW 7 Series", image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80", price:12000, capacity:4, fuel:"Petrol", ac:true, driver:true, features:["Premium AC","Leather Seats","Panoramic Roof","Smart Entertainment"], description:"Ultimate luxury travel experience for discerning visitors to Sylhet.", available:true },
  { id:5, type:"Microbus", model:"Toyota Hiace", image:"https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80", price:5500, capacity:12, fuel:"Diesel", ac:true, driver:true, features:["AC","Large Luggage Space","USB Charging"], description:"Perfect for group travel and family tours across Sylhet's attractions.", available:true },
  { id:6, type:"Economy Car", model:"Honda City", image:"https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80", price:2800, capacity:4, fuel:"Petrol", ac:true, driver:false, features:["AC","Music System","GPS"], description:"Self-drive option for experienced drivers who want to explore at their own pace.", available:false }
];

const restaurants = [
  { id:1, name:"Panshi Restaurant", image:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", cuisine:"Traditional Bangladeshi", category:"Traditional Bangladeshi", rating:4.7, reviews:3201, avgCost:500, openHours:"10:00 AM – 11:00 PM", location:"Zindabazar, Sylhet", description:"Sylhet's most iconic restaurant, famous for authentic Bangladeshi cuisine since 1985.", specialties:["Hilsha Curry","Beef Bhuna","Panta Rice","Shutki Bhorta"] },
  { id:2, name:"Nilkantha Tea Cabin", image:"https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80", cuisine:"Cafe", category:"Cafe", rating:4.9, reviews:4502, avgCost:200, openHours:"8:00 AM – 10:00 PM", location:"Srimangal", description:"Home of the world-famous 7-layer tea! The most charming cabin in the tea gardens.", specialties:["7-layer Tea","Green Tea","Milk Tea","Tea Cakes"] },
  { id:3, name:"Haji Karim Biryani House", image:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80", cuisine:"Local Sylheti Cuisine", category:"Local Sylheti Cuisine", rating:4.8, reviews:2876, avgCost:350, openHours:"11:00 AM – 10:00 PM", location:"Ambarkhana, Sylhet", description:"A legendary local institution serving authentic Sylheti biryani for over 40 years.", specialties:["Sylheti Biryani","Mutton Rezala","Chicken Roast","Firni"] },
  { id:4, name:"River View Seafood", image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", cuisine:"Seafood", category:"Seafood", rating:4.6, reviews:1234, avgCost:800, openHours:"12:00 PM – 11:00 PM", location:"Lalakhal, Sylhet", description:"Dine over the turquoise waters of Lalakhal with fresh fish caught daily.", specialties:["River Fish Curry","Prawn Bhuna","Steamed Fish","Freshwater Lobster"] },
  { id:5, name:"Green Garden Fine Dining", image:"https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80", cuisine:"Fine Dining", category:"Fine Dining", rating:4.5, reviews:876, avgCost:2500, openHours:"1:00 PM – 11:00 PM", location:"Srimangal Resort Area", description:"An elegant fine dining experience set amidst Srimangal's tea gardens.", specialties:["Tea-smoked Chicken","Continental Platters","Tea Garden Salad"] },
  { id:6, name:"BBQ Tonight Sylhet", image:"https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80", cuisine:"BBQ", category:"BBQ", rating:4.4, reviews:1567, avgCost:700, openHours:"5:00 PM – 12:00 AM", location:"Tilagarh, Sylhet", description:"Open-air rooftop BBQ with panoramic city views and live cooking every evening.", specialties:["Mixed BBQ Platter","Tandoori Chicken","Grilled Fish","BBQ Ribs"] }
];

const packages = [
  { id:1, name:"2-Day Sylhet City Explorer", image:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", duration:"2 Days / 1 Night", price:8500, rating:4.7, reviews:342, badge:"Popular", badgeColor:"emerald", highlights:["Ratargul Swamp Forest","Jaflong","Lalakhal"], description:"A perfect quick escape covering the most iconic natural wonders of Sylhet in just 2 days.", inclusions:["1-night hotel accommodation","All transport (AC vehicle)","Experienced guide","Entry fees included","Daily breakfast","Boat rides"] },
  { id:2, name:"3-Day Adventure Tour", image:"https://images.unsplash.com/photo-1546587348-d12660c30c50?w=800&q=80", duration:"3 Days / 2 Nights", price:14500, rating:4.9, reviews:215, badge:"Best Value", badgeColor:"blue", highlights:["Ham Ham Waterfall","Bisnakandi","Jaflong","Ratargul"], description:"For the adventure seekers — trek to hidden waterfalls, explore river confluences, and boat through swamp forests.", inclusions:["2-night hotel accommodation","4WD transport","Professional trekking guide","All entry fees","Daily breakfast","Emergency first aid kit"] },
  { id:3, name:"Tea Garden Experience", image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", duration:"2 Days / 1 Night", price:9500, rating:4.8, reviews:428, badge:"Relaxing", badgeColor:"amber", highlights:["Srimangal Tea Gardens","Lawachara National Park","7-Layer Tea Tasting","Tea Factory Visit"], description:"Immerse yourself in the world's most beautiful tea gardens. Stay in a resort surrounded by emerald green tea estates.", inclusions:["1-night tea resort stay","Tea garden tour","Tea factory visit","7-layer tea tasting","Lawachara forest walk","All transport"] },
  { id:4, name:"Waterfall Expedition", image:"https://images.unsplash.com/photo-1432685887651-38b23cd72fb3?w=800&q=80", duration:"3 Days / 2 Nights", price:13500, rating:4.8, reviews:187, badge:"Adventure", badgeColor:"rose", highlights:["Madhabkunda","Ham Ham","Local waterfalls","Forest trekking"], description:"Chase Sylhet's most spectacular waterfalls across the Moulvibazar forests.", inclusions:["2-night accommodation","4WD transport","Expert nature guide","All entry fees","Daily breakfast","Rain gear provided"] },
  { id:5, name:"Family Tour Package", image:"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80", duration:"4 Days / 3 Nights", price:28000, rating:4.7, reviews:312, badge:"Family Friendly", badgeColor:"purple", highlights:["Tanguar Haor","Srimangal","Jaflong","Ratargul","Madhabkunda"], description:"The perfect family holiday covering all of Sylhet's top family-friendly destinations.", inclusions:["3-night family hotel accommodation","Private microbus transport","Family guide","All entry fees","Daily breakfast","Boat rides","Children activity kits","Travel insurance"] }
];

const testimonials = [
  { id:1, name:"Sarah Mitchell", country:"United Kingdom", flag:"🇬🇧", avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80", rating:5, text:"Sylhet absolutely blew my mind. Ratargul Swamp Forest feels like something from a fairy tale — a real-life version of a flooded Amazon. The local guides were incredibly knowledgeable and warm. I'll be back!", tour:"3-Day Adventure Tour", date:"December 2024" },
  { id:2, name:"Marco Rossi", country:"Italy", flag:"🇮🇹", avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80", rating:5, text:"The tea gardens of Srimangal are unlike anything I've seen in Tuscany. Rolling green hills, fresh misty air, and the most amazing tea. The 7-layer tea was a theatrical experience I'd never forget!", tour:"Tea Garden Experience", date:"November 2024" },
  { id:3, name:"Yuki Tanaka", country:"Japan", flag:"🇯🇵", avatar:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80", rating:5, text:"Jaflong's crystal clear river is even more beautiful than I imagined. The stone-collecting tradition is charming. Bangladesh's natural beauty is severely underrated — more travelers should come here!", tour:"2-Day Sylhet Explorer", date:"February 2025" },
  { id:4, name:"Amelia Johnson", country:"USA", flag:"🇺🇸", avatar:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80", rating:5, text:"Ham Ham Waterfall trek was the adventure of a lifetime. Six hours through dense jungle to reach a 25-meter cascade — worth every step! Tanguar Haor at sunrise with thousands of birds is something I'll treasure forever.", tour:"Waterfall Expedition", date:"January 2025" },
  { id:5, name:"Ahmed Al-Rashid", country:"UAE", flag:"🇦🇪", avatar:"https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&q=80", rating:4, text:"Brought my whole family for the 4-day package and everyone loved it. The children were fascinated by the swamp forest boat ride and the haor birds. Excellent service and comfortable arrangements throughout.", tour:"Family Tour Package", date:"March 2025" },
  { id:6, name:"Emma Schneider", country:"Germany", flag:"🇩🇪", avatar:"https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&q=80", rating:5, text:"As a landscape photographer, Bisnakandi and Lalakhal gave me the most stunning images of my career. The turquoise water against the green hills is visually extraordinary. This region deserves global recognition!", tour:"3-Day Adventure Tour", date:"October 2024" }
];

// ---- STATE ----
let currentPage = 'home';
let isDark = localStorage.getItem('theme') === 'dark';
let isEnglish = true;
let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
let currentDestination = null;
let isChatbotOpen = false;
let gallerySwiper = null;
let testimonialSwiper = null;
let heroSwiper = null;
let compareList = [];

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  updateWishlistCount();
  navigate('home');
  setupScrollListeners();
  AOS.init({ duration: 800, once: true, offset: 80 });
});

// ---- THEME ----
function applyTheme() {
  if (isDark) {
    document.body.classList.add('dark');
    document.getElementById('themeIcon').className = 'fa-solid fa-sun';
  } else {
    document.body.classList.remove('dark');
    document.getElementById('themeIcon').className = 'fa-solid fa-moon';
  }
}

function toggleTheme() {
  isDark = !isDark;
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  applyTheme();
  showToast(isDark ? '🌙 Dark mode enabled' : '☀️ Light mode enabled', 'info');
}

// ---- LANGUAGE ----
function toggleLanguage() {
  isEnglish = !isEnglish;
  document.getElementById('langToggle').textContent = isEnglish ? 'EN' : 'বাং';
  showToast(isEnglish ? '🇬🇧 Language: English' : '🇧🇩 ভাষা: বাংলা', 'info');
}

// ---- NAVIGATION ----
function navigate(page, data) {
  currentPage = page;
  const main = document.getElementById('mainContent');

  // Update navbar style based on page
  updateNavbarForPage(page);

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  switch(page) {
    case 'home': main.innerHTML = renderHome(); break;
    case 'destinations': main.innerHTML = renderDestinations(); break;
    case 'destination-detail': main.innerHTML = renderDestinationDetail(data); break;
    case 'hotels': main.innerHTML = renderHotels(); break;
    case 'cars': main.innerHTML = renderCars(); break;
    case 'restaurants': main.innerHTML = renderRestaurants(); break;
    case 'packages': main.innerHTML = renderPackages(); break;
    case 'about': main.innerHTML = renderAbout(); break;
    case 'contact': main.innerHTML = renderContact(); break;
    case 'wishlist': main.innerHTML = renderWishlist(); break;
    default: main.innerHTML = renderHome();
  }

  // Re-init AOS on every navigate
  AOS.refresh();

  // Post-render initializations
  setTimeout(() => {
    if (page === 'home') initHomeSwiper();
    if (page === 'destination-detail') initGallerySwiper();
    initCounters();
    updateNavLinks();
  }, 100);
}

function navigateToDestination(id) {
  const dest = destinations.find(d => d.id === id);
  if (!dest) return;
  // Track recently viewed
  recentlyViewed = recentlyViewed.filter(r => r.id !== id);
  recentlyViewed.unshift(dest);
  if (recentlyViewed.length > 5) recentlyViewed = recentlyViewed.slice(0, 5);
  localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  navigate('destination-detail', dest);
}

function updateNavLinks() {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('text-emerald-400'));
}

function updateNavbarForPage(page) {
  const nav = document.getElementById('navbar');
  const brand = document.querySelector('.nav-brand');
  const links = document.querySelectorAll('.nav-link');
  const controls = document.querySelectorAll('#themeToggle, #langToggle, .wishlist-nav');

  if (page === 'home') {
    nav.style.background = 'transparent';
    brand.style.color = 'white';
    links.forEach(l => { l.style.color = 'rgba(255,255,255,0.9)'; });
  } else {
    nav.style.background = isDark ? 'rgba(10,15,10,0.97)' : 'rgba(255,255,255,0.97)';
    nav.style.backdropFilter = 'blur(20px)';
    nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    brand.style.color = isDark ? 'white' : '#111';
    links.forEach(l => { l.style.color = isDark ? 'rgba(255,255,255,0.85)' : '#4b5563'; });
  }
}

// ---- SCROLL LISTENERS ----
function setupScrollListeners() {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const btn = document.getElementById('scrollToTop');
    const nav = document.getElementById('navbar');

    // Scroll to top visibility
    if (scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');

    // Navbar scroll effect (only on home)
    if (currentPage === 'home') {
      if (scrollY > 80) {
        nav.style.background = isDark ? 'rgba(10,15,10,0.97)' : 'rgba(255,255,255,0.97)';
        nav.style.backdropFilter = 'blur(20px)';
        nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        document.querySelectorAll('.nav-link').forEach(l => { l.style.color = isDark ? 'rgba(255,255,255,0.85)' : '#4b5563'; });
        document.querySelector('.nav-brand').style.color = isDark ? 'white' : '#111';
      } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'none';
        nav.style.boxShadow = 'none';
        document.querySelectorAll('.nav-link').forEach(l => { l.style.color = 'rgba(255,255,255,0.9)'; });
        document.querySelector('.nav-brand').style.color = 'white';
      }
    }
  });
}

// ---- STARS ----
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star star-filled text-xs"></i>';
  if (half) html += '<i class="fa-solid fa-star-half-stroke star-filled text-xs"></i>';
  for (let i = full + (half?1:0); i < 5; i++) html += '<i class="fa-regular fa-star star-empty text-xs"></i>';
  return html;
}

// ---- WISHLIST ----
function toggleWishlist(id) {
  const dest = destinations.find(d => d.id === id);
  if (!dest) return;
  const idx = wishlist.findIndex(w => w.id === id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast(`💔 Removed ${dest.name} from wishlist`, 'info');
  } else {
    wishlist.push(dest);
    showToast(`❤️ Added ${dest.name} to wishlist!`, 'success');
  }
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  // Update heart button UI
  const btn = document.getElementById(`wish-${id}`);
  if (btn) {
    btn.classList.toggle('active', wishlist.some(w => w.id === id));
    btn.querySelector('i').style.color = wishlist.some(w => w.id === id) ? '#ef4444' : '';
  }
}

function isWishlisted(id) {
  return wishlist.some(w => w.id === id);
}

function updateWishlistCount() {
  const el = document.getElementById('wishlistCount');
  if (el) {
    el.textContent = wishlist.length;
    el.style.display = wishlist.length > 0 ? 'flex' : 'none';
  }
}

// ---- TOAST ----
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `show ${type}`;
  setTimeout(() => { toast.className = type; }, 3000);
}

// ---- CHATBOT ----
function toggleChatbot() {
  isChatbotOpen = !isChatbotOpen;
  document.getElementById('chatbot').classList.toggle('visible', isChatbotOpen);
}

const chatResponses = {
  'ratargul': 'Ratargul Swamp Forest is Bangladesh\'s only freshwater swamp forest! Best visited June–October. Entry fee: BDT 20. It\'s about 1 hour from Sylhet city by CNG.',
  'jaflong': 'Jaflong is stunning! Located on the India border with crystal-clear rivers. Best in November–March. Only BDT 20 entry. About 55km from Sylhet city.',
  'tea': 'Srimangal is the Tea Capital! Try the famous 7-layer tea at Nilkantha Tea Cabin. Best season: October–March. 2-hour train ride from Sylhet.',
  'hotel': 'I recommend Rose View Hotel (5-star, BDT 8500/night) for luxury or Grand Palace Hotel (budget, BDT 2500/night). Tea Garden Resort in Srimangal is magical!',
  'waterfall': 'Ham Ham Waterfall requires a challenging 3-hour trek but is absolutely worth it! Madhabkunda (162 feet) is easier to access. Best in monsoon season.',
  'best': 'The best season to visit Sylhet is October to March for pleasant weather. June–September is monsoon season, great for waterfalls and Ratargul.',
  'car': 'We offer Economy cars from BDT 2,500/day, SUVs from BDT 6,500/day, and luxury options. All cars come with experienced drivers who know the region.',
  'food': 'Try Panshi Restaurant for authentic Sylheti cuisine, Nilkantha Tea Cabin for 7-layer tea, and Haji Karim for legendary Sylheti biryani!',
  'package': 'Our most popular package is the 2-Day Sylhet Explorer (BDT 8,500) or the 3-Day Adventure Tour (BDT 14,500) for thrill-seekers!',
  'weather': 'Current weather in Sylhet: 🌤️ 28°C, Partly cloudy. Best travel months are November–March for clear skies and comfortable temperatures.',
  'default': 'I\'d love to help you plan your Sylhet trip! You can ask me about destinations like Ratargul, Jaflong, Lalakhal, hotels, restaurants, car rentals, or tour packages. What would you like to know?'
};

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;

  const messages = document.getElementById('chatMessages');

  // User message
  messages.innerHTML += `
    <div class="flex gap-2 justify-end">
      <div class="bg-emerald-600 rounded-2xl rounded-tr-sm px-3 py-2 text-sm text-white max-w-xs">${msg}</div>
    </div>`;

  // Bot response
  const lower = msg.toLowerCase();
  let response = chatResponses.default;
  for (const [key, val] of Object.entries(chatResponses)) {
    if (lower.includes(key)) { response = val; break; }
  }

  setTimeout(() => {
    messages.innerHTML += `
      <div class="flex gap-2">
        <div class="w-7 h-7 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
          <i class="fa-solid fa-robot text-white text-xs"></i>
        </div>
        <div class="bg-white/10 rounded-2xl rounded-tl-sm px-3 py-2 text-sm text-green-100 max-w-xs">${response}</div>
      </div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 600);

  input.value = '';
  messages.scrollTop = messages.scrollHeight;
}

// ---- MODAL ----
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

function openBookingModal(type, item) {
  const modal = document.getElementById('bookingModal');
  const title = document.getElementById('modalTitle');
  const subtitle = document.getElementById('modalSubtitle');
  const body = document.getElementById('modalBody');

  if (type === 'hotel') {
    title.textContent = `Book ${item.name}`;
    subtitle.textContent = `${item.stars}⭐ • ${item.location} • BDT ${item.price.toLocaleString()}/night`;
    body.innerHTML = `
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Check-in Date</label>
          <input type="date" class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}" min="${new Date().toISOString().split('T')[0]}">
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Check-out Date</label>
          <input type="date" class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Guests</label>
          <select class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
            ${[1,2,3,4,5,6].map(n=>`<option>${n} Guest${n>1?'s':''}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Rooms</label>
          <select class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
            ${[1,2,3,4,5].map(n=>`<option>${n} Room${n>1?'s':''}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="p-4 rounded-xl" style="background:linear-gradient(135deg,rgba(5,150,105,0.1),rgba(13,148,136,0.1));border:1px solid rgba(5,150,105,0.2)">
        <div class="flex justify-between text-sm ${isDark?'text-gray-300':'text-gray-600'}">
          <span>Room Rate:</span><span class="font-semibold">BDT ${item.price.toLocaleString()}/night</span>
        </div>
        ${item.breakfastIncluded ? '<p class="text-xs text-emerald-600 mt-1"><i class="fa-solid fa-check"></i> Breakfast Included</p>' : ''}
      </div>`;
  } else if (type === 'car') {
    title.textContent = `Rent ${item.model}`;
    subtitle.textContent = `${item.type} • BDT ${item.price.toLocaleString()}/day`;
    body.innerHTML = `
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Pickup Date</label>
          <input type="date" class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}" min="${new Date().toISOString().split('T')[0]}">
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Return Date</label>
          <input type="date" class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Pickup Location</label>
        <select class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
          <option>Sylhet Osmani Airport</option>
          <option>Sylhet Railway Station</option>
          <option>Sylhet City Center</option>
          <option>Jaflong</option>
          <option>Srimangal Railway Station</option>
          <option>Sunamganj</option>
        </select>
      </div>
      <div class="p-4 rounded-xl" style="background:linear-gradient(135deg,rgba(5,150,105,0.1),rgba(13,148,136,0.1));border:1px solid rgba(5,150,105,0.2)">
        <div class="flex justify-between text-sm ${isDark?'text-gray-300':'text-gray-600'}">
          <span>Daily Rate:</span><span class="font-semibold">BDT ${item.price.toLocaleString()}/day</span>
        </div>
        <p class="text-xs text-emerald-600 mt-1"><i class="fa-solid fa-user"></i> ${item.driver ? 'Driver Included' : 'Self-drive'}</p>
      </div>`;
  } else if (type === 'restaurant') {
    title.textContent = `Reserve at ${item.name}`;
    subtitle.textContent = `${item.cuisine} • ${item.location}`;
    body.innerHTML = `
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Date</label>
          <input type="date" class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}" min="${new Date().toISOString().split('T')[0]}">
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Time</label>
          <select class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
            ${['12:00 PM','1:00 PM','2:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM'].map(t=>`<option>${t}</option>`).join('')}
          </select>
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Number of Guests</label>
        <select class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
          ${[1,2,3,4,5,6,7,8,10,12].map(n=>`<option>${n} Guest${n>1?'s':''}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Special Requests</label>
        <textarea class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}" rows="2" placeholder="Dietary requirements, special occasions..."></textarea>
      </div>`;
  } else if (type === 'package') {
    title.textContent = `Book ${item.name}`;
    subtitle.textContent = `${item.duration} • BDT ${item.price.toLocaleString()} per person`;
    body.innerHTML = `
      <div>
        <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Start Date</label>
        <input type="date" class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}" min="${new Date().toISOString().split('T')[0]}">
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Number of Adults</label>
          <select class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
            ${[1,2,3,4,5,6,7,8].map(n=>`<option>${n}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Children (0–12)</label>
          <select class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}">
            ${[0,1,2,3,4,5].map(n=>`<option>${n}</option>`).join('')}
          </select>
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Your Name</label>
        <input type="text" class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}" placeholder="Full name">
      </div>
      <div>
        <label class="block text-sm font-medium mb-2 ${isDark?'text-gray-200':'text-gray-700'}">Email / Phone</label>
        <input type="text" class="input-field ${isDark?'text-white bg-gray-700 border-gray-600':''}" placeholder="Contact information">
      </div>`;
  }
  openModal('bookingModal');
}

function submitBooking() {
  closeModal('bookingModal');
  showToast('🎉 Booking confirmed! Check your email for details.', 'success');
}

// ---- GALLERY ----
function openGallery(images) {
  const slides = document.getElementById('gallerySlides');
  slides.innerHTML = images.map(img => `
    <div class="swiper-slide">
      <img src="${img}" alt="Gallery" class="w-full h-96 object-cover">
    </div>`).join('');
  openModal('galleryModal');
  if (gallerySwiper) gallerySwiper.destroy(true, true);
  setTimeout(() => {
    gallerySwiper = new Swiper('.gallery-swiper', { loop: true, navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }, pagination: { el: '.swiper-pagination', clickable: true } });
  }, 100);
}

// ---- MOBILE MENU ----
function toggleMobileMenu() {
  const links = document.querySelector('.nav-links');
  links.classList.toggle('open');
}

// ---- COUNTER ANIMATION ----
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      counter.textContent = Math.floor(current).toLocaleString() + suffix;
    }, 30);
  });
}

// ---- SWIPER INITS ----
function initHomeSwiper() {
  // Testimonial
  if (document.querySelector('.testimonial-swiper')) {
    new Swiper('.testimonial-swiper', {
      loop: true, autoplay: { delay: 4000, disableOnInteraction: false },
      slidesPerView: 1, spaceBetween: 24,
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
    });
  }
}

function initGallerySwiper() {
  if (document.querySelector('.detail-gallery-swiper')) {
    new Swiper('.detail-gallery-swiper', {
      loop: true,
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      pagination: { el: '.swiper-pagination', clickable: true },
      effect: 'fade', fadeEffect: { crossFade: true }
    });
  }
}

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
  e.preventDefault();
  showToast('📧 Thank you for subscribing! Welcome to the Sylhet Tourism community.', 'success');
  e.target.reset();
}

// ---- FILTER ----
function filterDestinations(category) {
  const cards = document.querySelectorAll('[data-category]');
  const pills = document.querySelectorAll('.filter-pill');
  pills.forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');

  cards.forEach(card => {
    if (category === 'All' || card.getAttribute('data-category') === category) {
      card.style.display = '';
      card.style.animation = 'fadeInUp 0.4s ease-out';
    } else {
      card.style.display = 'none';
    }
  });
}

function filterHotels(type) {
  const cards = document.querySelectorAll('[data-type]');
  const pills = document.querySelectorAll('.filter-pill');
  pills.forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');
  cards.forEach(card => {
    if (type === 'All' || card.getAttribute('data-type') === type) card.style.display = '';
    else card.style.display = 'none';
  });
}

function filterRestaurants(cat) {
  const cards = document.querySelectorAll('[data-cuisine]');
  const pills = document.querySelectorAll('.filter-pill');
  pills.forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');
  cards.forEach(card => {
    if (cat === 'All' || card.getAttribute('data-cuisine') === cat) card.style.display = '';
    else card.style.display = 'none';
  });
}

function filterCars(type) {
  const cards = document.querySelectorAll('[data-cartype]');
  const pills = document.querySelectorAll('.filter-pill');
  pills.forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');
  cards.forEach(card => {
    if (type === 'All' || card.getAttribute('data-cartype') === type) card.style.display = '';
    else card.style.display = 'none';
  });
}

function searchDestinations() {
  const query = document.getElementById('destSearch').value.toLowerCase();
  const cards = document.querySelectorAll('[data-name]');
  cards.forEach(card => {
    const name = card.getAttribute('data-name').toLowerCase();
    card.style.display = name.includes(query) ? '' : 'none';
  });
}

// ---- FAQ ----
function toggleFaq(id) {
  const answer = document.getElementById(`faq-${id}`);
  const icon = document.getElementById(`faq-icon-${id}`);
  answer.classList.toggle('open');
  if (answer.classList.contains('open')) {
    icon.style.transform = 'rotate(180deg)';
  } else {
    icon.style.transform = 'rotate(0)';
  }
}

// ---- COMPARE ----
function toggleCompare(id) {
  const idx = compareList.indexOf(id);
  if (idx > -1) {
    compareList.splice(idx, 1);
    showToast('Removed from comparison', 'info');
  } else {
    if (compareList.length >= 3) { showToast('You can compare up to 3 destinations', 'info'); return; }
    compareList.push(id);
    showToast('Added to comparison! Select up to 3.', 'success');
  }
  // Update compare bar
  const bar = document.getElementById('compareBar');
  if (bar) {
    if (compareList.length > 0) {
      bar.style.display = 'flex';
      bar.innerHTML = `
        <span class="text-sm font-medium">${compareList.length} selected</span>
        <button onclick="showComparison()" class="btn-primary py-2 text-sm">Compare Now</button>
        <button onclick="compareList=[];document.getElementById('compareBar').style.display='none'" class="text-gray-500 hover:text-gray-700 text-sm">Clear</button>`;
    } else {
      bar.style.display = 'none';
    }
  }
}

function showComparison() {
  const selected = compareList.map(id => destinations.find(d => d.id === id)).filter(Boolean);
  if (selected.length < 2) { showToast('Select at least 2 destinations to compare', 'info'); return; }

  const headers = selected.map(d => `<th class="p-4 text-center">${d.name}</th>`).join('');
  const rows = [
    ['Rating', d => `${d.rating} ⭐ (${d.reviews.toLocaleString()} reviews)`],
    ['Category', d => d.category],
    ['Location', d => d.location],
    ['Best Season', d => d.bestSeason],
    ['Entry Fee', d => d.entryFee],
    ['Duration', d => d.duration],
    ['Difficulty', d => d.difficulty],
  ].map(([label, fn]) => `<tr><td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">${label}</td>${selected.map(d => `<td class="p-4 text-center text-sm">${fn(d)}</td>`).join('')}</tr>`).join('');

  document.getElementById('modalTitle').textContent = 'Destination Comparison';
  document.getElementById('modalSubtitle').textContent = 'Side-by-side comparison of selected destinations';
  document.getElementById('modalBody').innerHTML = `
    <div class="overflow-x-auto">
      <table class="w-full compare-table rounded-xl overflow-hidden text-sm">
        <thead><tr><th class="p-4 text-left">Feature</th>${headers}</tr></thead>
        <tbody class="divide-y divide-gray-100">${rows}</tbody>
      </table>
    </div>`;
  document.getElementById('bookingModal').querySelector('.px-6.pb-6').style.display = 'none';
  openModal('bookingModal');
}

// ============================================
// PAGE RENDERERS
// ============================================

// ---- HOME PAGE ----
function renderHome() {
  return `
  <!-- HERO -->
  <section class="hero-bg relative flex items-center justify-center" style="min-height:100vh">
    <!-- Animated background overlay -->
    <div class="absolute inset-0" style="background:linear-gradient(135deg,rgba(5,90,60,0.75) 0%,rgba(13,100,90,0.6) 50%,rgba(2,80,140,0.65) 100%)"></div>

    <!-- Floating particles -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      ${[...Array(6)].map((_,i) => `<div class="absolute w-2 h-2 rounded-full bg-white/20 animate-float" style="left:${10+i*15}%;top:${20+i*10}%;animation-delay:${i*0.8}s;animation-duration:${5+i}s"></div>`).join('')}
    </div>

    <div class="relative z-10 text-center max-w-5xl mx-auto px-4">
      <!-- Badge -->
      <div class="inline-flex items-center gap-2 glass px-5 py-2 rounded-full mb-8 animate-fade-in-up" style="animation-delay:0.2s">
        <span class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
        <span class="text-white/90 text-sm font-medium">🇧🇩 Bangladesh's Hidden Gem</span>
      </div>

      <h1 class="font-display font-bold text-5xl md:text-7xl text-white mb-6 leading-tight animate-fade-in-up" style="animation-delay:0.4s;text-shadow:0 4px 30px rgba(0,0,0,0.3)">
        Discover the<br><span class="text-emerald-300">Beauty</span> of Sylhet
      </h1>

      <p class="text-xl md:text-2xl text-white/85 mb-10 max-w-3xl mx-auto font-light animate-fade-in-up" style="animation-delay:0.6s">
        Explore tea gardens, waterfalls, mountains, rivers,<br class="hidden md:block"> and unforgettable experiences.
      </p>

      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style="animation-delay:0.8s">
        <button onclick="navigate('destinations')" class="btn-primary text-lg px-8 py-4">
          <i class="fa-solid fa-compass"></i> Explore Destinations
        </button>
        <button onclick="navigate('packages')" class="btn-outline text-lg px-8 py-4">
          <i class="fa-solid fa-map"></i> Plan Your Trip
        </button>
      </div>

      <!-- Quick stats -->
      <div class="flex flex-wrap justify-center gap-8 mt-16 animate-fade-in-up" style="animation-delay:1s">
        ${[
          { icon: 'fa-mountain-sun', num: '9+', label: 'Top Attractions' },
          { icon: 'fa-hotel', num: '50+', label: 'Hotels' },
          { icon: 'fa-star', num: '4.8', label: 'Average Rating' },
          { icon: 'fa-users', num: '100K+', label: 'Happy Visitors' }
        ].map(s => `
          <div class="text-center glass px-5 py-3 rounded-2xl">
            <i class="fa-solid ${s.icon} text-emerald-300 text-xl mb-1"></i>
            <div class="text-white font-bold text-xl">${s.num}</div>
            <div class="text-white/70 text-xs">${s.label}</div>
          </div>`).join('')}
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="scroll-indicator text-white/60">
      <i class="fa-solid fa-chevron-down text-2xl"></i>
    </div>
  </section>

  <!-- QUICK SEARCH BAR -->
  <section class="relative -mt-8 z-20 max-w-5xl mx-auto px-4">
    <div class="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6" style="box-shadow:0 20px 60px rgba(0,0,0,0.15)">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Where</label>
          <select class="input-field text-sm">
            <option>All of Sylhet</option>
            <option>Jaflong</option>
            <option>Srimangal</option>
            <option>Sunamganj</option>
            <option>Moulvibazar</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Category</label>
          <select class="input-field text-sm">
            <option>All Types</option>
            <option>Waterfalls</option>
            <option>Forests</option>
            <option>Rivers</option>
            <option>Tea Gardens</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Duration</label>
          <select class="input-field text-sm">
            <option>Any Duration</option>
            <option>Half Day</option>
            <option>Full Day</option>
            <option>2+ Days</option>
          </select>
        </div>
        <div class="flex items-end">
          <button onclick="navigate('destinations')" class="btn-primary w-full justify-center">
            <i class="fa-solid fa-search"></i> Search
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- FEATURED DESTINATIONS -->
  <section class="py-24 px-4 max-w-7xl mx-auto">
    <div class="text-center mb-14" data-aos="fade-up">
      <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Explore Sylhet</p>
      <h2 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">Featured Destinations</h2>
      <div class="section-divider mx-auto mb-4"></div>
      <p class="text-gray-500 max-w-2xl mx-auto">From mystical swamp forests to crystal-clear rivers — discover the most breathtaking natural wonders of Sylhet.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      ${destinations.map((d, i) => `
      <div class="card bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg" data-aos="fade-up" data-aos-delay="${i * 80}">
        <div class="img-zoom relative h-56">
          <img src="${d.image}" alt="${d.name}" class="w-full h-full object-cover">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div class="absolute top-4 left-4">
            <span class="badge bg-white/90 text-emerald-700 text-xs">${d.category}</span>
          </div>
          <button id="wish-${d.id}" onclick="toggleWishlist(${d.id})" class="wishlist-btn absolute top-4 right-4 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg ${isWishlisted(d.id)?'active':''}">
            <i class="fa-${isWishlisted(d.id)?'solid':'regular'} fa-heart text-sm" style="color:${isWishlisted(d.id)?'#ef4444':'#9ca3af'}"></i>
          </button>
          <div class="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <span class="text-white font-semibold text-sm"><i class="fa-solid fa-location-dot mr-1"></i>${d.location}</span>
            <div class="flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
              <i class="fa-solid fa-star text-amber-400 text-xs"></i>
              <span class="text-gray-800 font-bold text-xs">${d.rating}</span>
            </div>
          </div>
        </div>
        <div class="p-6">
          <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'} mb-2">${d.name}</h3>
          <p class="text-gray-500 text-sm mb-4 leading-relaxed">${d.shortDesc}</p>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 text-xs text-gray-400">
              <span><i class="fa-solid fa-clock mr-1"></i>${d.duration}</span>
              <span>•</span>
              <span class="text-${d.difficulty==='Easy'?'emerald':d.difficulty==='Moderate'?'amber':'rose'}-500 font-medium">${d.difficulty}</span>
            </div>
            <button onclick="navigateToDestination(${d.id})" class="btn-primary py-2 px-5 text-sm">
              View Details <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>`).join('')}
    </div>

    <div class="text-center mt-12">
      <button onclick="navigate('destinations')" class="btn-primary px-10 py-4 text-lg">
        <i class="fa-solid fa-compass"></i> View All Destinations
      </button>
    </div>
  </section>

  <!-- WHY VISIT SYLHET -->
  <section class="py-24 px-4" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16" data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Why Sylhet?</p>
        <h2 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">6 Reasons to Visit</h2>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500 max-w-2xl mx-auto">Sylhet offers a rare combination of pristine nature, rich culture, and warm hospitality found nowhere else in the world.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${[
          { icon:'fa-tree', color:'emerald', title:'Natural Beauty', desc:'From swamp forests and turquoise rivers to misty waterfalls and rolling tea hills — Sylhet is nature\'s masterpiece.' },
          { icon:'fa-mountain', color:'blue', title:'Adventure Tourism', desc:'Trek to hidden waterfalls, navigate swamp forests by boat, and explore ancient river confluences.' },
          { icon:'fa-mug-hot', color:'amber', title:'Tea Gardens', desc:'Walk through endless rolling hills of emerald-green tea plants and taste world-famous Sylheti tea.' },
          { icon:'fa-mosque', color:'purple', title:'Rich Culture', desc:'Discover Sylheti heritage, ancient mosques, Khasi villages, and the spiritual heart of Bangladesh.' },
          { icon:'fa-leaf', color:'teal', title:'Eco Tourism', desc:'Bangladesh\'s most important wetlands, forests, and biodiversity hotspots are all in Sylhet.' },
          { icon:'fa-sailboat', color:'cyan', title:'River Cruises', desc:'Drift through turquoise Lalakhal, boat across Tanguar Haor at sunrise, and navigate Ratargul\'s forest canals.' }
        ].map((r, i) => `
          <div class="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg card" data-aos="fade-up" data-aos-delay="${i*100}">
            <div class="w-16 h-16 rounded-2xl bg-${r.color}-100 dark:bg-${r.color}-900/30 flex items-center justify-center mb-6">
              <i class="fa-solid ${r.icon} text-${r.color}-600 text-2xl"></i>
            </div>
            <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'} mb-3">${r.title}</h3>
            <p class="text-gray-500 text-sm leading-relaxed">${r.desc}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- STATISTICS -->
  <section class="py-24 px-4" style="background:linear-gradient(135deg,#059669 0%,#0d9488 50%,#0284c7 100%)">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-12" data-aos="fade-up">
        <h2 class="font-display font-bold text-4xl text-white mb-4">Sylhet by Numbers</h2>
        <p class="text-green-100 max-w-xl mx-auto">Join hundreds of thousands of visitors who have already fallen in love with Sylhet</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        ${[
          { icon:'fa-users', target:500000, suffix:'+', label:'Annual Visitors' },
          { icon:'fa-map-marker-alt', target:9, suffix:'+', label:'Top Attractions' },
          { icon:'fa-hotel', target:50, suffix:'+', label:'Hotels & Resorts' },
          { icon:'fa-suitcase', target:15, suffix:'+', label:'Tour Packages' }
        ].map((s, i) => `
          <div class="text-center glass p-8 rounded-3xl" data-aos="zoom-in" data-aos-delay="${i*150}">
            <i class="fa-solid ${s.icon} text-white/80 text-4xl mb-4"></i>
            <div class="font-display font-bold text-5xl text-white mb-2 counter-num" data-target="${s.target}" data-suffix="${s.suffix}">0${s.suffix}</div>
            <p class="text-green-100 font-medium">${s.label}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="py-24 px-4 ${isDark?'bg-gray-900':'bg-white'}">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-14" data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">What Travelers Say</p>
        <h2 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">Visitor Stories</h2>
        <div class="section-divider mx-auto mb-4"></div>
      </div>
      <div class="swiper testimonial-swiper pb-12">
        <div class="swiper-wrapper">
          ${testimonials.map(t => `
          <div class="swiper-slide">
            <div class="testimonial-card mx-2 dark:bg-gray-800">
              <div class="flex items-center gap-1 mb-4">${renderStars(t.rating)}</div>
              <p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 italic">"${t.text}"</p>
              <div class="flex items-center gap-3">
                <img src="${t.avatar}" alt="${t.name}" class="w-12 h-12 rounded-full object-cover">
                <div>
                  <p class="font-semibold ${isDark?'text-white':'text-gray-900'} text-sm">${t.name} ${t.flag}</p>
                  <p class="text-gray-400 text-xs">${t.country} • ${t.tour}</p>
                </div>
              </div>
            </div>
          </div>`).join('')}
        </div>
        <div class="swiper-pagination mt-6"></div>
      </div>
    </div>
  </section>

  <!-- CTA SECTION -->
  <section class="py-20 px-4" data-aos="fade-up">
    <div class="max-w-4xl mx-auto text-center">
      <div class="rounded-3xl p-12" style="background:linear-gradient(135deg,rgba(5,150,105,0.08),rgba(13,148,136,0.08));border:1px solid rgba(5,150,105,0.2)">
        <h2 class="font-display font-bold text-4xl ${isDark?'text-white':'text-gray-900'} mb-4">Ready to Discover Sylhet?</h2>
        <p class="text-gray-500 text-lg mb-8">Start planning your dream Bangladesh adventure today. We'll handle all the details.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button onclick="navigate('packages')" class="btn-primary text-lg px-10 py-4">
            <i class="fa-solid fa-suitcase"></i> Browse Tour Packages
          </button>
          <button onclick="navigate('contact')" class="btn-outline" style="color:#059669;border-color:#059669;padding:12px 40px;font-size:18px">
            <i class="fa-solid fa-phone"></i> Contact Us
          </button>
        </div>
      </div>
    </div>
  </section>`;
}

// ---- DESTINATIONS PAGE ----
function renderDestinations() {
  const cats = ['All', 'Waterfalls', 'Forests', 'Rivers', 'Tea Gardens'];
  return `
  <div class="pt-24 pb-16 min-h-screen">
    <!-- Page Header -->
    <div class="py-20 px-4 text-center" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
      <div data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">All Destinations</p>
        <h1 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">Explore Sylhet's Wonders</h1>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500 max-w-2xl mx-auto">Discover ${destinations.length} incredible destinations across the Sylhet division of Bangladesh</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 mt-10">
      <!-- Search & Filter Bar -->
      <div class="flex flex-col md:flex-row gap-4 mb-10 items-center" data-aos="fade-up">
        <div class="relative flex-1">
          <i class="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input id="destSearch" type="text" placeholder="Search destinations..." class="input-field pl-12 py-3 text-sm" oninput="searchDestinations()">
        </div>
        <div class="flex flex-wrap gap-2">
          ${cats.map((c, i) => `<button class="filter-pill ${i===0?'active':''}" onclick="filterDestinations('${c}')">${c}</button>`).join('')}
        </div>
      </div>

      <!-- Compare Bar -->
      <div id="compareBar" class="hidden flex items-center justify-between bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-2xl p-4 mb-6 gap-4"></div>

      <!-- Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${destinations.map((d, i) => `
        <div class="card bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg" data-category="${d.category}" data-name="${d.name}" data-aos="fade-up" data-aos-delay="${i*60}">
          <div class="img-zoom relative h-56">
            <img src="${d.image}" alt="${d.name}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div class="absolute top-4 left-4 flex gap-2">
              <span class="badge bg-white/90 text-emerald-700 text-xs">${d.category}</span>
              <span class="badge text-xs ${d.difficulty==='Easy'?'bg-green-100 text-green-700':d.difficulty==='Moderate'?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}">${d.difficulty}</span>
            </div>
            <button id="wish-${d.id}" onclick="toggleWishlist(${d.id})" class="wishlist-btn absolute top-4 right-4 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg ${isWishlisted(d.id)?'active':''}">
              <i class="fa-${isWishlisted(d.id)?'solid':'regular'} fa-heart text-sm" style="color:${isWishlisted(d.id)?'#ef4444':'#9ca3af'}"></i>
            </button>
          </div>
          <div class="p-6">
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'}">${d.name}</h3>
              <div class="flex items-center gap-1">
                <i class="fa-solid fa-star text-amber-400 text-xs"></i>
                <span class="font-bold text-sm ${isDark?'text-white':'text-gray-800'}">${d.rating}</span>
              </div>
            </div>
            <p class="text-emerald-600 text-xs mb-3"><i class="fa-solid fa-location-dot"></i> ${d.location}</p>
            <p class="text-gray-500 text-sm mb-4 leading-relaxed">${d.shortDesc}</p>

            <div class="grid grid-cols-3 gap-2 mb-5 p-3 rounded-xl ${isDark?'bg-gray-700/50':'bg-gray-50'}">
              <div class="text-center">
                <p class="text-xs text-gray-400">Best Season</p>
                <p class="text-xs font-semibold ${isDark?'text-white':'text-gray-700'} mt-1">${d.bestSeason.split('–')[0]}–${d.bestSeason.split('–')[1]||''}</p>
              </div>
              <div class="text-center border-x ${isDark?'border-gray-600':'border-gray-200'}">
                <p class="text-xs text-gray-400">Entry Fee</p>
                <p class="text-xs font-semibold ${isDark?'text-white':'text-gray-700'} mt-1">${d.entryFee}</p>
              </div>
              <div class="text-center">
                <p class="text-xs text-gray-400">Duration</p>
                <p class="text-xs font-semibold ${isDark?'text-white':'text-gray-700'} mt-1">${d.duration.split('(')[0]}</p>
              </div>
            </div>

            <div class="flex gap-2">
              <button onclick="navigateToDestination(${d.id})" class="btn-primary flex-1 justify-center py-2.5 text-sm">
                View Details
              </button>
              <button onclick="toggleCompare(${d.id})" class="w-10 h-10 border-2 ${isDark?'border-gray-600 text-gray-400 hover:border-emerald-500 hover:text-emerald-500':'border-gray-200 text-gray-400 hover:border-emerald-500 hover:text-emerald-500'} rounded-xl flex items-center justify-center transition text-sm" title="Add to compare">
                <i class="fa-solid fa-code-compare"></i>
              </button>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

// ---- DESTINATION DETAIL PAGE ----
function renderDestinationDetail(d) {
  if (!d) { navigate('destinations'); return; }
  return `
  <div class="pt-20 min-h-screen">
    <!-- Gallery -->
    <div class="relative h-80 md:h-[500px] overflow-hidden">
      <div class="swiper detail-gallery-swiper h-full">
        <div class="swiper-wrapper">
          ${d.gallery.map(img => `
          <div class="swiper-slide">
            <img src="${img}" alt="${d.name}" class="w-full h-full object-cover">
          </div>`).join('')}
        </div>
        <div class="swiper-pagination"></div>
        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>
      <!-- Back button -->
      <button onclick="navigate('destinations')" class="absolute top-6 left-6 z-10 glass px-4 py-2 rounded-full text-white text-sm hover:bg-white/20 transition">
        <i class="fa-solid fa-arrow-left mr-2"></i>Back
      </button>
      <!-- Gallery button -->
      <button onclick="openGallery(${JSON.stringify(d.gallery).replace(/'/g,'&#39;')})" class="absolute bottom-6 right-6 z-10 glass px-4 py-2 rounded-full text-white text-sm hover:bg-white/20 transition">
        <i class="fa-solid fa-images mr-2"></i>View Gallery
      </button>
      <!-- Wishlist on hero -->
      <button id="wish-${d.id}" onclick="toggleWishlist(${d.id})" class="wishlist-btn absolute top-6 right-6 z-10 w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-lg ${isWishlisted(d.id)?'active':''}">
        <i class="fa-${isWishlisted(d.id)?'solid':'regular'} fa-heart" style="color:${isWishlisted(d.id)?'#ef4444':'#9ca3af'}"></i>
      </button>
    </div>

    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Header -->
          <div data-aos="fade-up">
            <div class="flex flex-wrap gap-2 mb-3">
              <span class="badge bg-emerald-100 text-emerald-700">${d.category}</span>
              <span class="badge text-xs ${d.difficulty==='Easy'?'bg-green-100 text-green-700':d.difficulty==='Moderate'?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}">${d.difficulty}</span>
            </div>
            <h1 class="font-display font-bold text-4xl ${isDark?'text-white':'text-gray-900'} mb-2">${d.name}</h1>
            <div class="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span><i class="fa-solid fa-location-dot text-emerald-500 mr-1"></i>${d.location}</span>
              <span class="flex items-center gap-1">${renderStars(d.rating)} <span class="font-bold ${isDark?'text-white':'text-gray-800'}">${d.rating}</span> (${d.reviews.toLocaleString()} reviews)</span>
            </div>
          </div>

          <!-- Quick Info -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4" data-aos="fade-up" data-aos-delay="100">
            ${[
              { icon:'fa-calendar-days', label:'Best Season', val:d.bestSeason },
              { icon:'fa-ticket', label:'Entry Fee', val:d.entryFee },
              { icon:'fa-clock', label:'Duration', val:d.duration },
              { icon:'fa-chart-line', label:'Difficulty', val:d.difficulty }
            ].map(i => `
              <div class="p-4 rounded-2xl text-center ${isDark?'bg-gray-800':'bg-gray-50'}">
                <i class="fa-solid ${i.icon} text-emerald-500 text-lg mb-2"></i>
                <p class="text-xs text-gray-400 mb-1">${i.label}</p>
                <p class="font-semibold text-sm ${isDark?'text-white':'text-gray-800'}">${i.val}</p>
              </div>`).join('')}
          </div>

          <!-- Overview -->
          <div class="${isDark?'bg-gray-800':'bg-white'} rounded-3xl p-8 shadow-sm" data-aos="fade-up">
            <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} mb-4">Overview</h2>
            <p class="text-gray-500 leading-relaxed">${d.description}</p>
          </div>

          <!-- Highlights -->
          <div class="${isDark?'bg-gray-800':'bg-white'} rounded-3xl p-8 shadow-sm" data-aos="fade-up">
            <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} mb-4">Highlights</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${d.highlights.map(h => `
              <div class="flex items-center gap-3 p-3 rounded-xl ${isDark?'bg-gray-700':'bg-emerald-50'}">
                <div class="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <i class="fa-solid fa-check text-emerald-600 text-xs"></i>
                </div>
                <span class="text-sm font-medium ${isDark?'text-white':'text-gray-700'}">${h}</span>
              </div>`).join('')}
            </div>
          </div>

          <!-- Travel Guide -->
          <div class="${isDark?'bg-gray-800':'bg-white'} rounded-3xl p-8 shadow-sm" data-aos="fade-up">
            <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} mb-4">
              <i class="fa-solid fa-compass text-emerald-500 mr-2"></i>Travel Guide
            </h2>
            <p class="text-gray-500 leading-relaxed">${d.travelGuide}</p>
          </div>

          <!-- Map Placeholder -->
          <div class="${isDark?'bg-gray-800':'bg-white'} rounded-3xl p-8 shadow-sm" data-aos="fade-up">
            <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} mb-4">
              <i class="fa-solid fa-map text-emerald-500 mr-2"></i>Location Map
            </h2>
            <div class="h-48 rounded-2xl flex items-center justify-center" style="background:linear-gradient(135deg,rgba(5,150,105,0.1),rgba(13,148,136,0.1));border:2px dashed rgba(5,150,105,0.3)">
              <div class="text-center">
                <i class="fa-solid fa-map-location-dot text-emerald-400 text-4xl mb-3"></i>
                <p class="font-medium ${isDark?'text-white':'text-gray-700'}">${d.name}</p>
                <p class="text-emerald-600 text-sm">${d.location}</p>
              </div>
            </div>
          </div>

          <!-- Tags -->
          <div data-aos="fade-up">
            <h3 class="font-semibold ${isDark?'text-white':'text-gray-800'} mb-3">Tags</h3>
            <div class="flex flex-wrap gap-2">
              ${d.tags.map(t => `<span class="px-3 py-1 rounded-full text-sm ${isDark?'bg-gray-700 text-emerald-400':'bg-emerald-50 text-emerald-700'}">#${t}</span>`).join('')}
            </div>
          </div>

          <!-- Reviews -->
          <div class="${isDark?'bg-gray-800':'bg-white'} rounded-3xl p-8 shadow-sm" data-aos="fade-up">
            <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} mb-6">
              <i class="fa-solid fa-comments text-emerald-500 mr-2"></i>Visitor Reviews
            </h2>
            <div class="space-y-6">
              ${testimonials.slice(0,3).map(t => `
              <div class="flex gap-4 pb-6 border-b ${isDark?'border-gray-700':'border-gray-100'} last:border-none last:pb-0">
                <img src="${t.avatar}" alt="${t.name}" class="w-12 h-12 rounded-full object-cover flex-shrink-0">
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-1">
                    <span class="font-semibold text-sm ${isDark?'text-white':'text-gray-900'}">${t.name} ${t.flag}</span>
                    <div class="flex items-center gap-1">${renderStars(t.rating)}</div>
                  </div>
                  <p class="text-xs text-gray-400 mb-2">${t.country} • ${t.date}</p>
                  <p class="text-gray-500 text-sm leading-relaxed">"${t.text.substring(0,150)}..."</p>
                </div>
              </div>`).join('')}
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Book Now Card -->
          <div class="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg sticky top-28" data-aos="fade-left">
            <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'} mb-4">Plan Your Visit</h3>
            <button onclick="navigate('packages')" class="btn-primary w-full justify-center mb-3">
              <i class="fa-solid fa-suitcase"></i> Browse Tour Packages
            </button>
            <button onclick="navigate('hotels')" class="w-full py-3 px-4 rounded-2xl border-2 ${isDark?'border-gray-600 text-gray-200':'border-gray-200 text-gray-700'} hover:border-emerald-500 hover:text-emerald-600 transition text-sm font-medium mb-3">
              <i class="fa-solid fa-hotel mr-2"></i>Find Nearby Hotels
            </button>
            <button onclick="toggleWishlist(${d.id})" class="w-full py-3 px-4 rounded-2xl border-2 ${isDark?'border-gray-600 text-gray-200':'border-gray-200 text-gray-700'} hover:border-red-400 hover:text-red-500 transition text-sm font-medium">
              <i class="fa-${isWishlisted(d.id)?'solid':'regular'} fa-heart mr-2" style="color:${isWishlisted(d.id)?'#ef4444':''}"></i>
              ${isWishlisted(d.id)?'Remove from Wishlist':'Add to Wishlist'}
            </button>

            <!-- Share -->
            <div class="mt-5 pt-5 border-t ${isDark?'border-gray-700':'border-gray-100'}">
              <p class="text-sm font-medium ${isDark?'text-white':'text-gray-700'} mb-3">Share this destination</p>
              <div class="flex gap-2">
                ${['fa-facebook-f','fa-twitter','fa-whatsapp','fa-telegram'].map(icon => `
                <button onclick="showToast('📤 Sharing...','info')" class="flex-1 h-9 rounded-xl ${isDark?'bg-gray-700':'bg-gray-50'} flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 transition text-sm">
                  <i class="fa-brands ${icon}"></i>
                </button>`).join('')}
              </div>
            </div>
          </div>

          <!-- Nearby Hotels -->
          <div class="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm" data-aos="fade-left" data-aos-delay="100">
            <h3 class="font-display font-bold text-lg ${isDark?'text-white':'text-gray-900'} mb-4">Nearby Hotels</h3>
            ${hotels.slice(0,2).map(h => `
            <div class="flex gap-3 mb-4 pb-4 border-b ${isDark?'border-gray-700':'border-gray-100'} last:border-none last:mb-0 last:pb-0">
              <img src="${h.image}" alt="${h.name}" class="w-16 h-16 rounded-xl object-cover flex-shrink-0">
              <div class="flex-1">
                <p class="font-semibold text-sm ${isDark?'text-white':'text-gray-900'}">${h.name}</p>
                <p class="text-xs text-gray-400 mb-1">${h.location}</p>
                <div class="flex items-center justify-between">
                  <span class="text-emerald-600 font-bold text-sm">BDT ${h.price.toLocaleString()}/night</span>
                  <button onclick="navigate('hotels')" class="text-xs text-emerald-600 hover:underline">Book</button>
                </div>
              </div>
            </div>`).join('')}
            <button onclick="navigate('hotels')" class="w-full text-center text-emerald-600 hover:text-emerald-700 text-sm font-medium mt-2">View All Hotels →</button>
          </div>

          <!-- Weather Widget -->
          <div class="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm" data-aos="fade-left" data-aos-delay="200">
            <h3 class="font-display font-bold text-lg ${isDark?'text-white':'text-gray-900'} mb-4">
              <i class="fa-solid fa-cloud-sun text-amber-400 mr-2"></i>Weather
            </h3>
            <div class="flex items-center justify-between">
              <div>
                <p class="text-4xl font-bold ${isDark?'text-white':'text-gray-900'}">28°C</p>
                <p class="text-gray-500 text-sm">Partly Cloudy</p>
                <p class="text-xs text-gray-400 mt-1">${d.location}</p>
              </div>
              <div class="text-right">
                <i class="fa-solid fa-cloud-sun text-amber-400 text-5xl"></i>
                <p class="text-xs text-gray-400 mt-2">Humidity: 72%</p>
                <p class="text-xs text-gray-400">Wind: 12 km/h</p>
              </div>
            </div>
            <div class="mt-4 grid grid-cols-5 gap-1 text-center">
              ${['Mon','Tue','Wed','Thu','Fri'].map((d,i) => `
              <div class="${isDark?'bg-gray-700':'bg-gray-50'} rounded-xl p-2">
                <p class="text-xs text-gray-400">${d}</p>
                <i class="fa-solid ${['fa-sun','fa-cloud-sun','fa-cloud','fa-cloud-rain','fa-sun'][i]} text-xs ${['text-amber-400','text-amber-300','text-gray-400','text-blue-400','text-amber-400'][i]} my-1"></i>
                <p class="text-xs font-medium ${isDark?'text-white':'text-gray-700'}">${[28,26,24,22,29][i]}°</p>
              </div>`).join('')}
            </div>
          </div>

          <!-- Currency Converter -->
          <div class="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm" data-aos="fade-left" data-aos-delay="300">
            <h3 class="font-display font-bold text-lg ${isDark?'text-white':'text-gray-900'} mb-4">
              <i class="fa-solid fa-coins text-emerald-500 mr-2"></i>Currency Converter
            </h3>
            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <span class="text-sm font-medium w-16 ${isDark?'text-gray-300':'text-gray-600'}">BDT</span>
                <input type="number" value="1000" id="bdtInput" oninput="convertCurrency()" class="input-field flex-1 text-sm py-2">
              </div>
              <div class="flex items-center gap-2">
                <span class="text-sm font-medium w-16 ${isDark?'text-gray-300':'text-gray-600'}">USD</span>
                <input type="text" id="usdOutput" class="input-field flex-1 text-sm py-2 bg-gray-50" readonly value="≈ $9.09">
              </div>
              <div class="flex items-center gap-2">
                <span class="text-sm font-medium w-16 ${isDark?'text-gray-300':'text-gray-600'}">EUR</span>
                <input type="text" id="eurOutput" class="input-field flex-1 text-sm py-2 bg-gray-50" readonly value="≈ €8.43">
              </div>
              <p class="text-xs text-gray-400 text-center">Rate: 1 USD = 110 BDT (approx.)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

// Currency converter
function convertCurrency() {
  const bdt = parseFloat(document.getElementById('bdtInput').value) || 0;
  document.getElementById('usdOutput').value = `≈ $${(bdt/110).toFixed(2)}`;
  document.getElementById('eurOutput').value = `≈ €${(bdt/118).toFixed(2)}`;
}

// ---- HOTELS PAGE ----
function renderHotels() {
  const types = ['All', 'Budget', 'Luxury', 'Family', 'Resort', 'Near Tourist Spots'];
  return `
  <div class="pt-24 pb-16 min-h-screen">
    <div class="py-20 px-4 text-center" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
      <div data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Accommodation</p>
        <h1 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">Hotels & Resorts</h1>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500 max-w-2xl mx-auto">From luxury 5-star hotels to cozy tea garden resorts — find your perfect stay in Sylhet</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 mt-10">
      <!-- Filters -->
      <div class="flex flex-wrap gap-2 mb-10 justify-center" data-aos="fade-up">
        ${types.map((t,i) => `<button class="filter-pill ${i===0?'active':''}" onclick="filterHotels('${t}')">${t}</button>`).join('')}
      </div>

      <!-- Hotel Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${hotels.map((h, i) => `
        <div class="card bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg" data-type="${h.type}" data-aos="fade-up" data-aos-delay="${i*80}">
          <div class="img-zoom relative h-52">
            <img src="${h.image}" alt="${h.name}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div class="absolute top-4 left-4 flex gap-2">
              <span class="badge bg-white/90 text-gray-700 text-xs">${h.type}</span>
              ${!h.available ? '<span class="badge bg-red-100 text-red-600 text-xs">Fully Booked</span>' : ''}
            </div>
            <div class="absolute bottom-4 left-4">
              <div class="flex items-center gap-1">
                ${[...Array(h.stars)].map(() => '<i class="fa-solid fa-star text-amber-400 text-xs"></i>').join('')}
              </div>
            </div>
          </div>
          <div class="p-6">
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'}">${h.name}</h3>
              <div class="flex items-center gap-1">
                <i class="fa-solid fa-star text-amber-400 text-xs"></i>
                <span class="font-bold text-sm ${isDark?'text-white':'text-gray-800'}">${h.rating}</span>
                <span class="text-gray-400 text-xs">(${h.reviews.toLocaleString()})</span>
              </div>
            </div>
            <p class="text-emerald-600 text-xs mb-3"><i class="fa-solid fa-location-dot"></i> ${h.location}</p>
            <p class="text-gray-500 text-sm mb-4">${h.description}</p>

            <!-- Amenities -->
            <div class="flex flex-wrap gap-2 mb-4">
              ${h.amenities.slice(0,4).map(a => `<span class="text-xs px-2 py-1 rounded-full ${isDark?'bg-gray-700 text-gray-300':'bg-gray-100 text-gray-600'}">${a}</span>`).join('')}
              ${h.amenities.length > 4 ? `<span class="text-xs px-2 py-1 rounded-full ${isDark?'bg-gray-700 text-gray-300':'bg-gray-100 text-gray-600'}">+${h.amenities.length-4} more</span>` : ''}
            </div>

            <!-- Price & CTA -->
            <div class="flex items-center justify-between pt-4 border-t ${isDark?'border-gray-700':'border-gray-100'}">
              <div>
                <span class="text-2xl font-bold text-emerald-600">BDT ${h.price.toLocaleString()}</span>
                <span class="text-gray-400 text-sm">/night</span>
                ${h.breakfastIncluded ? '<p class="text-xs text-emerald-500"><i class="fa-solid fa-check"></i> Breakfast Included</p>' : ''}
              </div>
              <div class="flex gap-2">
                <button class="px-4 py-2 rounded-xl border-2 ${isDark?'border-gray-600 text-gray-300':'border-gray-200 text-gray-600'} text-sm hover:border-emerald-500 hover:text-emerald-600 transition">Details</button>
                <button onclick="${h.available ? `openBookingModal('hotel', hotels.find(x=>x.id===${h.id}))` : `showToast('This hotel is fully booked','info')`}" class="btn-primary py-2 px-4 text-sm ${!h.available?'opacity-60 cursor-not-allowed':''}">
                  ${h.available ? 'Book Now' : 'Unavailable'}
                </button>
              </div>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

// ---- CAR RENTAL PAGE ----
function renderCars() {
  const types = ['All', 'Economy Car', 'Sedan', 'SUV', 'Luxury Car', 'Microbus'];
  return `
  <div class="pt-24 pb-16 min-h-screen">
    <div class="py-20 px-4 text-center" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
      <div data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Transportation</p>
        <h1 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">Car Rental Service</h1>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500 max-w-2xl mx-auto">Explore Sylhet on your terms — from economy hatchbacks to luxury SUVs, we have the perfect ride for your adventure</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 mt-10">
      <!-- Filters -->
      <div class="flex flex-wrap gap-2 mb-10 justify-center" data-aos="fade-up">
        ${types.map((t,i) => `<button class="filter-pill ${i===0?'active':''}" onclick="filterCars('${t}')">${t}</button>`).join('')}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${cars.map((c, i) => `
        <div class="card bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg" data-cartype="${c.type}" data-aos="fade-up" data-aos-delay="${i*80}">
          <div class="img-zoom relative h-48">
            <img src="${c.image}" alt="${c.model}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div class="absolute top-4 left-4">
              <span class="badge bg-white/90 text-gray-700 text-xs">${c.type}</span>
            </div>
            ${!c.available ? '<div class="absolute inset-0 bg-black/40 flex items-center justify-center"><span class="badge bg-red-500 text-white">Not Available</span></div>' : ''}
          </div>
          <div class="p-6">
            <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'} mb-1">${c.model}</h3>
            <p class="text-gray-500 text-sm mb-4">${c.description}</p>

            <!-- Specs -->
            <div class="grid grid-cols-2 gap-3 mb-4">
              ${[
                { icon:'fa-users', val:`${c.capacity} Seats` },
                { icon:'fa-gas-pump', val:c.fuel },
                { icon:'fa-snowflake', val:c.ac?'Air Conditioned':'Non-AC' },
                { icon:'fa-user-tie', val:c.driver?'Driver Included':'Self Drive' }
              ].map(spec => `
              <div class="flex items-center gap-2 text-sm ${isDark?'text-gray-300':'text-gray-600'}">
                <i class="fa-solid ${spec.icon} text-emerald-500 w-4"></i>
                <span>${spec.val}</span>
              </div>`).join('')}
            </div>

            <!-- Features -->
            <div class="flex flex-wrap gap-1 mb-4">
              ${c.features.map(f => `<span class="text-xs px-2 py-1 rounded-full ${isDark?'bg-gray-700 text-gray-300':'bg-gray-100 text-gray-600'}">${f}</span>`).join('')}
            </div>

            <div class="flex items-center justify-between pt-4 border-t ${isDark?'border-gray-700':'border-gray-100'}">
              <div>
                <span class="text-2xl font-bold text-emerald-600">BDT ${c.price.toLocaleString()}</span>
                <span class="text-gray-400 text-sm">/day</span>
              </div>
              <button onclick="${c.available ? `openBookingModal('car', cars.find(x=>x.id===${c.id}))` : `showToast('This vehicle is not available','info')`}" class="btn-primary py-2 px-5 text-sm ${!c.available?'opacity-60 cursor-not-allowed':''}">
                ${c.available ? 'Rent Now' : 'Unavailable'}
              </button>
            </div>
          </div>
        </div>`).join('')}
      </div>

      <!-- Why Rent With Us -->
      <div class="mt-16 p-8 rounded-3xl" style="background:linear-gradient(135deg,rgba(5,150,105,0.08),rgba(13,148,136,0.08));border:1px solid rgba(5,150,105,0.2)">
        <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} text-center mb-8">Why Rent With Us?</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          ${[
            { icon:'fa-shield-halved', title:'Safe & Insured', desc:'All vehicles fully insured' },
            { icon:'fa-clock', title:'24/7 Support', desc:'Always here to help you' },
            { icon:'fa-map-location-dot', title:'GPS Navigation', desc:'Know your route always' },
            { icon:'fa-star', title:'Expert Drivers', desc:'Local guides & experts' }
          ].map(f => `
          <div class="text-center">
            <div class="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <i class="fa-solid ${f.icon} text-emerald-600 text-xl"></i>
            </div>
            <h4 class="font-semibold ${isDark?'text-white':'text-gray-900'} mb-1">${f.title}</h4>
            <p class="text-gray-500 text-sm">${f.desc}</p>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

// ---- RESTAURANTS PAGE ----
function renderRestaurants() {
  const cats = ['All', 'Traditional Bangladeshi', 'Local Sylheti Cuisine', 'Seafood', 'BBQ', 'Fine Dining', 'Cafe'];
  return `
  <div class="pt-24 pb-16 min-h-screen">
    <div class="py-20 px-4 text-center" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
      <div data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Dining</p>
        <h1 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">Restaurants & Dining</h1>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500 max-w-2xl mx-auto">From the legendary 7-layer tea to authentic Sylheti biryani — taste the flavors of Bangladesh</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 mt-10">
      <!-- Category Filter -->
      <div class="flex flex-wrap gap-2 mb-10 justify-center" data-aos="fade-up">
        ${cats.map((c,i) => `<button class="filter-pill ${i===0?'active':''}" onclick="filterRestaurants('${c}')">${c}</button>`).join('')}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${restaurants.map((r, i) => `
        <div class="card bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg" data-cuisine="${r.category}" data-aos="fade-up" data-aos-delay="${i*80}">
          <div class="img-zoom relative h-52">
            <img src="${r.image}" alt="${r.name}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div class="absolute top-4 left-4">
              <span class="badge bg-white/90 text-gray-700 text-xs">${r.cuisine}</span>
            </div>
            <div class="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <span class="text-white text-xs"><i class="fa-solid fa-clock mr-1"></i>${r.openHours}</span>
              <div class="flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
                <i class="fa-solid fa-star text-amber-400 text-xs"></i>
                <span class="text-gray-800 font-bold text-xs">${r.rating}</span>
              </div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'} mb-1">${r.name}</h3>
            <p class="text-emerald-600 text-xs mb-3"><i class="fa-solid fa-location-dot"></i> ${r.location}</p>
            <p class="text-gray-500 text-sm mb-4 leading-relaxed">${r.description}</p>

            <!-- Specialties -->
            <div class="flex flex-wrap gap-1 mb-4">
              ${r.specialties.map(s => `<span class="text-xs px-2 py-1 rounded-full ${isDark?'bg-gray-700 text-gray-300':'bg-amber-50 text-amber-700'}">${s}</span>`).join('')}
            </div>

            <div class="flex items-center justify-between pt-4 border-t ${isDark?'border-gray-700':'border-gray-100'}">
              <div>
                <span class="font-bold text-emerald-600">Avg. BDT ${r.avgCost}</span>
                <p class="text-xs text-gray-400">per person</p>
              </div>
              <button onclick="openBookingModal('restaurant', restaurants.find(x=>x.id===${r.id}))" class="btn-primary py-2 px-5 text-sm">
                <i class="fa-solid fa-calendar-check"></i> Reserve Table
              </button>
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

// ---- PACKAGES PAGE ----
function renderPackages() {
  return `
  <div class="pt-24 pb-16 min-h-screen">
    <div class="py-20 px-4 text-center" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
      <div data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Curated Experiences</p>
        <h1 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">Tour Packages</h1>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500 max-w-2xl mx-auto">Carefully crafted packages to make the most of your time in Sylhet — from weekend escapes to full adventure expeditions</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 mt-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        ${packages.map((p, i) => `
        <div class="card bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg" data-aos="fade-up" data-aos-delay="${i*100}">
          <div class="img-zoom relative h-56">
            <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div class="absolute top-4 left-4">
              <span class="badge badge-${p.badgeColor}">${p.badge}</span>
            </div>
            <div class="absolute bottom-4 left-4 right-4">
              <h3 class="font-display font-bold text-xl text-white mb-1">${p.name}</h3>
              <div class="flex items-center gap-3 text-white/80 text-sm">
                <span><i class="fa-solid fa-clock mr-1"></i>${p.duration}</span>
                <span class="flex items-center gap-1">${renderStars(p.rating)} <span class="text-xs">(${p.reviews})</span></span>
              </div>
            </div>
          </div>
          <div class="p-6">
            <p class="text-gray-500 text-sm mb-5 leading-relaxed">${p.description}</p>

            <!-- Highlights -->
            <div class="mb-5">
              <p class="font-semibold text-sm ${isDark?'text-white':'text-gray-700'} mb-3">Destinations Covered</p>
              <div class="flex flex-wrap gap-2">
                ${p.highlights.map(h => `<span class="text-xs px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400">${h}</span>`).join('')}
              </div>
            </div>

            <!-- Inclusions -->
            <div class="mb-5">
              <p class="font-semibold text-sm ${isDark?'text-white':'text-gray-700'} mb-3">What's Included</p>
              <div class="grid grid-cols-2 gap-2">
                ${p.inclusions.slice(0,4).map(inc => `
                <div class="flex items-start gap-2 text-sm text-gray-500">
                  <i class="fa-solid fa-check-circle text-emerald-500 text-xs mt-0.5 flex-shrink-0"></i>
                  <span class="text-xs">${inc}</span>
                </div>`).join('')}
                ${p.inclusions.length > 4 ? `<div class="text-xs text-emerald-600 col-span-2">+${p.inclusions.length-4} more inclusions</div>` : ''}
              </div>
            </div>

            <div class="flex items-center justify-between pt-5 border-t ${isDark?'border-gray-700':'border-gray-100'}">
              <div>
                <p class="text-3xl font-bold text-emerald-600">BDT ${p.price.toLocaleString()}</p>
                <p class="text-xs text-gray-400">per person</p>
              </div>
              <button onclick="openBookingModal('package', packages.find(x=>x.id===${p.id}))" class="btn-primary">
                <i class="fa-solid fa-calendar-check"></i> Book This Tour
              </button>
            </div>
          </div>
        </div>`).join('')}
      </div>

      <!-- Custom Package CTA -->
      <div class="mt-16 text-center p-12 rounded-3xl" style="background:linear-gradient(135deg,#059669,#0d9488)" data-aos="zoom-in">
        <h2 class="font-display font-bold text-3xl text-white mb-4">Need a Custom Package?</h2>
        <p class="text-green-100 mb-8 max-w-xl mx-auto">Let our travel experts design the perfect Sylhet itinerary tailored to your interests, budget, and schedule.</p>
        <button onclick="navigate('contact')" class="bg-white text-emerald-600 font-bold px-8 py-4 rounded-2xl hover:shadow-lg transition hover:scale-105">
          <i class="fa-solid fa-pen-to-square mr-2"></i>Request Custom Tour
        </button>
      </div>
    </div>
  </div>`;
}

// ---- ABOUT PAGE ----
function renderAbout() {
  const timeline = [
    { year:'3rd Century BC', title:'Ancient Kingdom', desc:'The region of Sylhet was part of the ancient kingdom of Srihatta, mentioned in historical texts as a prosperous region.' },
    { year:'1303 AD', title:'Arrival of Shah Jalal', desc:'The revered Islamic saint Hazrat Shah Jalal arrived in Sylhet with 360 disciples, transforming the region\'s religious landscape.' },
    { year:'1874', title:'Tea Industry Begins', desc:'British colonial authorities established the first tea plantations in Sylhet, beginning the region\'s identity as Bangladesh\'s Tea Capital.' },
    { year:'1971', title:'Liberation War', desc:'Sylhet played a crucial role in Bangladesh\'s War of Independence, with heroic resistance against Pakistani forces.' },
    { year:'1995', title:'Ratargul Protection', desc:'Bangladesh government declared Ratargul a protected reserve forest, safeguarding this unique swamp ecosystem.' },
    { year:'2012', title:'UNESCO Recognition', desc:'Tanguar Haor was declared a Ramsar Wetland of International Importance, recognizing its biodiversity significance.' },
    { year:'Today', title:'Tourism Hub', desc:'Sylhet has become Bangladesh\'s premier tourist destination, welcoming 500,000+ visitors annually from around the world.' }
  ];

  return `
  <div class="pt-24 pb-16 min-h-screen">
    <!-- Header -->
    <div class="py-20 px-4 text-center" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
      <div data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Our Heritage</p>
        <h1 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">About Sylhet</h1>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500 max-w-2xl mx-auto">Discover the rich history, vibrant culture, and natural wonders of one of Bangladesh's most treasured regions</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 py-16 space-y-20">

      <!-- Intro -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" data-aos="fade-up">
        <div>
          <h2 class="font-display font-bold text-3xl ${isDark?'text-white':'text-gray-900'} mb-4">The Land of Two Seasons</h2>
          <div class="section-divider mb-6"></div>
          <p class="text-gray-500 leading-relaxed mb-4">Sylhet, known locally as "Srihatta," is a northeastern division of Bangladesh that captivates visitors with its extraordinary natural beauty. Bordered by the Indian states of Meghalaya, Assam, and Tripura, Sylhet enjoys a unique geography that creates one of the world's most beautiful landscapes.</p>
          <p class="text-gray-500 leading-relaxed mb-6">With over 150 tea estates covering rolling green hills, crystal-clear rivers flowing from the Khasi-Jaintia mountains, dense tropical forests, and spectacular wetlands, Sylhet offers a natural experience unlike anywhere else in South Asia.</p>
          <div class="grid grid-cols-2 gap-4">
            ${[
              { label:'Area', val:'12,635 km²' },
              { label:'Population', val:'~9 million' },
              { label:'Tea Estates', val:'150+' },
              { label:'Languages', val:'Sylheti, Bengali' }
            ].map(s => `
            <div class="p-4 rounded-2xl ${isDark?'bg-gray-800':'bg-gray-50'}">
              <p class="text-xs text-gray-400">${s.label}</p>
              <p class="font-bold ${isDark?'text-white':'text-gray-900'} mt-1">${s.val}</p>
            </div>`).join('')}
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" alt="Tea Gardens" class="rounded-3xl object-cover h-64 w-full">
          <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80" alt="Forest" class="rounded-3xl object-cover h-64 w-full mt-8">
        </div>
      </div>

      <!-- Culture & Food -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" data-aos="fade-up">
        <div class="order-2 lg:order-1 grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80" alt="Food" class="rounded-3xl object-cover h-64 w-full">
          <img src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&q=80" alt="Tea" class="rounded-3xl object-cover h-64 w-full mt-8">
        </div>
        <div class="order-1 lg:order-2">
          <h2 class="font-display font-bold text-3xl ${isDark?'text-white':'text-gray-900'} mb-4">Culture & Cuisine</h2>
          <div class="section-divider mb-6"></div>
          <p class="text-gray-500 leading-relaxed mb-4">Sylheti culture is a rich tapestry woven from Hindu, Islamic, and indigenous traditions. The region is home to significant Sufi heritage, ancient temples, and vibrant Khasi and Manipuri communities whose unique dances and festivals add color to the cultural landscape.</p>
          <div class="space-y-3">
            ${[
              { icon:'fa-utensils', title:'Sylheti Cuisine', desc:'Famous for hilsha curry, shutki (dried fish), and unique biryani varieties' },
              { icon:'fa-mug-hot', title:'Tea Culture', desc:'Home of the world-famous 7-layer tea and Bangladesh\'s finest tea varieties' },
              { icon:'fa-music', title:'Bhawaiya Music', desc:'Traditional folk music unique to the region, recognized by UNESCO' },
              { icon:'fa-mosque', title:'Spiritual Heritage', desc:'Shrine of Shah Jalal draws millions of pilgrims every year' }
            ].map(i => `
            <div class="flex gap-4 items-start">
              <div class="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <i class="fa-solid ${i.icon} text-emerald-600 text-sm"></i>
              </div>
              <div>
                <p class="font-semibold text-sm ${isDark?'text-white':'text-gray-900'}">${i.title}</p>
                <p class="text-gray-400 text-xs">${i.desc}</p>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </div>

      <!-- Timeline -->
      <div data-aos="fade-up">
        <div class="text-center mb-12">
          <h2 class="font-display font-bold text-3xl ${isDark?'text-white':'text-gray-900'} mb-4">A Rich History</h2>
          <div class="section-divider mx-auto"></div>
        </div>
        <div class="space-y-8">
          ${timeline.map((t, i) => `
          <div class="timeline-item" data-aos="fade-right" data-aos-delay="${i*100}">
            <div class="mb-2">
              <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider">${t.year}</span>
              <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'}">${t.title}</h3>
            </div>
            <p class="text-gray-500 text-sm leading-relaxed">${t.desc}</p>
          </div>`).join('')}
        </div>
      </div>

      <!-- Festivals -->
      <div data-aos="fade-up">
        <div class="text-center mb-10">
          <h2 class="font-display font-bold text-3xl ${isDark?'text-white':'text-gray-900'} mb-4">Festivals & Events</h2>
          <div class="section-divider mx-auto"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${[
            { name:'Eid-ul-Fitr', month:'March–April', desc:'The biggest Islamic festival celebrated with prayers, feasting, and family gatherings across Sylhet.', icon:'🌙' },
            { name:'Baishakhi Mela', month:'April 14', desc:'Bengali New Year celebrated with traditional fairs, music, and the special Baisakhi mela at Madhabkunda.', icon:'🎉' },
            { name:'Rash Festival', month:'November', desc:'Manipuri traditional dance-drama performed at Srimangal celebrating Lord Krishna\'s divine dance.', icon:'💃' },
            { name:'Tea Festival', month:'November', desc:'Annual tea festival in Srimangal celebrating Sylhet\'s world-famous tea heritage with tasting events.', icon:'🍵' }
          ].map(f => `
          <div class="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm card">
            <div class="text-4xl mb-3">${f.icon}</div>
            <h3 class="font-display font-bold text-lg ${isDark?'text-white':'text-gray-900'} mb-1">${f.name}</h3>
            <p class="text-emerald-600 text-xs font-medium mb-3">${f.month}</p>
            <p class="text-gray-500 text-sm leading-relaxed">${f.desc}</p>
          </div>`).join('')}
        </div>
      </div>

      <!-- Travel Tips -->
      <div class="bg-white dark:bg-gray-800 rounded-3xl p-10 shadow-sm" data-aos="fade-up">
        <h2 class="font-display font-bold text-3xl ${isDark?'text-white':'text-gray-900'} mb-8 text-center">Essential Travel Tips</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${[
            { icon:'fa-calendar', tip:'Best Time to Visit', detail:'October–March is ideal with clear skies and pleasant temperatures (20–28°C). June–September offers lush greenery and full waterfalls during monsoon.' },
            { icon:'fa-plane', tip:'Getting There', detail:'Sylhet Osmani International Airport connects to Dhaka, Chittagong, and some international destinations. Train from Dhaka takes ~6 hours.' },
            { icon:'fa-money-bill', tip:'Currency & Budget', detail:'Bangladeshi Taka (BDT). Budget travelers can manage on BDT 2,000–3,000/day. Mid-range: BDT 5,000–8,000/day. ATMs widely available.' },
            { icon:'fa-shirt', tip:'What to Pack', detail:'Lightweight clothes, sunscreen, insect repellent, water shoes for rivers, rain gear in monsoon, modest clothing for temples and shrines.' },
            { icon:'fa-language', tip:'Language', detail:'Bengali (Bangla) is official. Sylheti dialect is locally spoken. English is understood at hotels and tourist spots. Learn a few Bangla phrases!' },
            { icon:'fa-shield-halved', tip:'Safety', detail:'Sylhet is generally safe for tourists. Keep photocopies of passport, avoid swimming in fast-moving rivers, register with your country\'s embassy.' }
          ].map(t => `
          <div class="flex gap-4 items-start">
            <div class="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center flex-shrink-0">
              <i class="fa-solid ${t.icon} text-emerald-600"></i>
            </div>
            <div>
              <h4 class="font-semibold ${isDark?'text-white':'text-gray-900'} mb-1">${t.tip}</h4>
              <p class="text-gray-500 text-sm leading-relaxed">${t.detail}</p>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

// ---- CONTACT PAGE ----
function renderContact() {
  const faqs = [
    { q:'What is the best time to visit Sylhet?', a:'October to March offers the best weather with clear skies and comfortable temperatures. June–September (monsoon) is great for seeing waterfalls and Ratargul at their most impressive.' },
    { q:'How do I get to Sylhet from Dhaka?', a:'Multiple options: direct flights (35 min), train from Kamalapur Station (6–7 hours, very scenic), or bus (5–6 hours). We recommend the Subarna Express or Parabat Express trains.' },
    { q:'Do I need a visa to visit Bangladesh?', a:'Most nationalities can get a visa on arrival at Sylhet Osmani Airport or apply for an e-visa online before traveling. Visit the Bangladesh Immigration website for current requirements.' },
    { q:'Is Sylhet safe for solo/female travelers?', a:'Yes, Sylhet is generally safe. Exercise normal precautions, dress modestly, and you\'ll find locals incredibly welcoming and helpful. Stick to daylight for remote treks.' },
    { q:'Can I pay by credit card in Sylhet?', a:'Major hotels and restaurants accept cards. However, carry cash (BDT) for entry fees, local transport, and smaller establishments. ATMs are widely available in Sylhet city.' },
    { q:'What should I not miss in Sylhet?', a:'Don\'t miss Ratargul Swamp Forest, Jaflong\'s crystal rivers, Lalakhal\'s turquoise water, Srimangal\'s tea gardens, and Tanguar Haor. The 7-layer tea at Nilkantha Cabin is a must!' }
  ];

  return `
  <div class="pt-24 pb-16 min-h-screen">
    <div class="py-20 px-4 text-center" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
      <div data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Get In Touch</p>
        <h1 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">Contact Us</h1>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500 max-w-2xl mx-auto">Have questions about planning your Sylhet trip? We're here to help you every step of the way.</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 py-16">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Contact Form -->
        <div class="lg:col-span-2" data-aos="fade-right">
          <div class="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
            <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} mb-6">Send Us a Message</h2>
            <form onsubmit="handleContactForm(event)" class="space-y-5">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium ${isDark?'text-gray-300':'text-gray-700'} mb-2">First Name</label>
                  <input type="text" placeholder="John" class="input-field" required>
                </div>
                <div>
                  <label class="block text-sm font-medium ${isDark?'text-gray-300':'text-gray-700'} mb-2">Last Name</label>
                  <input type="text" placeholder="Smith" class="input-field" required>
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium ${isDark?'text-gray-300':'text-gray-700'} mb-2">Email Address</label>
                <input type="email" placeholder="john@example.com" class="input-field" required>
              </div>
              <div>
                <label class="block text-sm font-medium ${isDark?'text-gray-300':'text-gray-700'} mb-2">Phone Number</label>
                <input type="tel" placeholder="+1 (555) 000-0000" class="input-field">
              </div>
              <div>
                <label class="block text-sm font-medium ${isDark?'text-gray-300':'text-gray-700'} mb-2">Subject</label>
                <select class="input-field">
                  <option>Trip Planning Inquiry</option>
                  <option>Hotel Booking Help</option>
                  <option>Car Rental</option>
                  <option>Custom Tour Package</option>
                  <option>General Information</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium ${isDark?'text-gray-300':'text-gray-700'} mb-2">Message</label>
                <textarea rows="5" placeholder="Tell us about your travel plans, questions, or how we can help..." class="input-field" required></textarea>
              </div>
              <button type="submit" class="btn-primary w-full justify-center py-4 text-base">
                <i class="fa-solid fa-paper-plane"></i> Send Message
              </button>
            </form>
          </div>
        </div>

        <!-- Contact Info -->
        <div class="space-y-6" data-aos="fade-left">
          ${[
            { icon:'fa-phone', title:'Phone', lines:['Tourist Helpline: +880 821 714 456', 'WhatsApp: +880 1711 000 000'] },
            { icon:'fa-envelope', title:'Email', lines:['info@sylhettourism.gov.bd', 'support@sylhettourism.gov.bd'] },
            { icon:'fa-location-dot', title:'Office Address', lines:['Sylhet Tourism Board', 'Zindabazar, Sylhet 3100, Bangladesh'] },
            { icon:'fa-clock', title:'Office Hours', lines:['Mon–Fri: 9:00 AM – 6:00 PM','Sat: 10:00 AM – 3:00 PM', 'Sun: Closed'] }
          ].map(i => `
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <div class="flex gap-4 items-start">
              <div class="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i class="fa-solid ${i.icon} text-emerald-600"></i>
              </div>
              <div>
                <h3 class="font-semibold ${isDark?'text-white':'text-gray-900'} mb-2">${i.title}</h3>
                ${i.lines.map(l => `<p class="text-gray-500 text-sm">${l}</p>`).join('')}
              </div>
            </div>
          </div>`).join('')}

          <!-- Social Media -->
          <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <h3 class="font-semibold ${isDark?'text-white':'text-gray-900'} mb-4">Follow Us</h3>
            <div class="grid grid-cols-2 gap-3">
              ${[
                { icon:'fa-facebook-f', label:'Facebook', color:'bg-blue-500' },
                { icon:'fa-instagram', label:'Instagram', color:'bg-pink-500' },
                { icon:'fa-youtube', label:'YouTube', color:'bg-red-500' },
                { icon:'fa-twitter', label:'Twitter', color:'bg-sky-500' }
              ].map(s => `
              <a href="#" onclick="showToast('Opening ${s.label}...','info')" class="flex items-center gap-2 ${s.color} text-white px-3 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition">
                <i class="fa-brands ${s.icon}"></i> ${s.label}
              </a>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="mt-20" data-aos="fade-up">
        <div class="text-center mb-12">
          <h2 class="font-display font-bold text-3xl ${isDark?'text-white':'text-gray-900'} mb-4">Frequently Asked Questions</h2>
          <div class="section-divider mx-auto"></div>
        </div>
        <div class="max-w-3xl mx-auto space-y-4">
          ${faqs.map((f, i) => `
          <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
            <button onclick="toggleFaq(${i})" class="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              <span class="font-semibold text-sm ${isDark?'text-white':'text-gray-900'} pr-4">${f.q}</span>
              <i id="faq-icon-${i}" class="fa-solid fa-chevron-down text-emerald-500 flex-shrink-0 transition-transform"></i>
            </button>
            <div id="faq-${i}" class="faq-answer">
              <div class="px-6 pb-5">
                <p class="text-gray-500 text-sm leading-relaxed">${f.a}</p>
              </div>
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function handleContactForm(e) {
  e.preventDefault();
  showToast('📧 Message sent! We\'ll get back to you within 24 hours.', 'success');
  e.target.reset();
}

// ---- WISHLIST PAGE ----
function renderWishlist() {
  return `
  <div class="pt-24 pb-16 min-h-screen">
    <div class="py-20 px-4 text-center" style="background:linear-gradient(135deg,${isDark?'#0a150a':'#ecfdf5'} 0%,${isDark?'#0d1a1a':'#f0fdfa'} 100%)">
      <div data-aos="fade-up">
        <p class="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">My Collection</p>
        <h1 class="font-display font-bold text-4xl md:text-5xl ${isDark?'text-white':'text-gray-900'} mb-4">My Wishlist</h1>
        <div class="section-divider mx-auto mb-4"></div>
        <p class="text-gray-500">Your saved destinations — ${wishlist.length} place${wishlist.length !== 1 ? 's' : ''} saved</p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 py-12">
      ${wishlist.length === 0 ? `
      <div class="text-center py-20">
        <i class="fa-regular fa-heart text-6xl text-gray-300 mb-6"></i>
        <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} mb-3">No saved destinations yet</h2>
        <p class="text-gray-500 mb-8">Browse destinations and tap the heart icon to save your favorites</p>
        <button onclick="navigate('destinations')" class="btn-primary px-8 py-4">
          <i class="fa-solid fa-compass"></i> Explore Destinations
        </button>
      </div>` : `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${wishlist.map((d, i) => `
        <div class="card bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg" data-aos="fade-up" data-aos-delay="${i*80}">
          <div class="img-zoom relative h-56">
            <img src="${d.image}" alt="${d.name}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <button onclick="toggleWishlist(${d.id});navigate('wishlist')" class="absolute top-4 right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg">
              <i class="fa-solid fa-heart text-red-500 text-sm"></i>
            </button>
          </div>
          <div class="p-6">
            <h3 class="font-display font-bold text-xl ${isDark?'text-white':'text-gray-900'} mb-2">${d.name}</h3>
            <p class="text-emerald-600 text-xs mb-3"><i class="fa-solid fa-location-dot"></i> ${d.location}</p>
            <p class="text-gray-500 text-sm mb-4">${d.shortDesc}</p>
            <button onclick="navigateToDestination(${d.id})" class="btn-primary w-full justify-center">
              View Details <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>`).join('')}
      </div>

      <!-- Recently Viewed -->
      ${recentlyViewed.length > 0 ? `
      <div class="mt-16">
        <h2 class="font-display font-bold text-2xl ${isDark?'text-white':'text-gray-900'} mb-8">Recently Viewed</h2>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          ${recentlyViewed.map(d => `
          <div class="cursor-pointer" onclick="navigateToDestination(${d.id})">
            <div class="img-zoom rounded-2xl overflow-hidden h-28 mb-2">
              <img src="${d.image}" alt="${d.name}" class="w-full h-full object-cover">
            </div>
            <p class="text-xs font-medium ${isDark?'text-white':'text-gray-800'} truncate">${d.name}</p>
          </div>`).join('')}
        </div>
      </div>` : ''}`}
    </div>
  </div>`;
}
