export const PRODUCTS = [
  // MOBILES & TABLETS
  {
    id: "prod-iphone-15-pro",
    name: "iPhone 15 Pro Max (Volt Edition)",
    tagline: "Titanium. So strong. So light. So Pro.",
    price: 144900,
    originalPrice: 159900,
    rating: 4.9,
    reviewCount: 3280,
    category: "Mobiles & Tablets",
    subCategory: "iPhone",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1695048132855-32111095bf6a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1695048132717-57ecc9e43f0f?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Forged in aerospace‑grade titanium, featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.",
    features: [
      "Aerospace-grade titanium design with textured matte glass back",
      "A17 Pro chip with 6-core GPU for console-level gaming",
      "Pro camera system: 48MP Main, Ultra Wide, and 5x Telephoto zoom",
      "Customizable Action button to launch your favorite feature"
    ],
    specs: {
      "Display": "6.7-inch Super Retina XDR OLED with ProMotion",
      "Chipset": "A17 Pro Chip",
      "Camera": "48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto",
      "Battery": "Up to 29 hours video playback, 15W MagSafe charging",
      "Weight": "221 grams"
    },
    variants: [
      { type: "color", options: ["Natural Titanium", "Blue Titanium", "Black Titanium"] },
      { type: "storage", options: ["256 GB", "512 GB", "1 TB"] }
    ],
    stock: 14,
    trending: true,
    featured: true,
    newArrival: false,
    bestSeller: true,
    brand: "Apple",
    estimatedDeliveryDays: 2,
    codAvailable: true,
    emiStartsAt: 6999,
    offers: [
      "Flat ₹6,000 Instant Discount with HDFC Bank Credit Cards.",
      "Get up to ₹45,000 off on Exchange of older devices.",
      "No Cost EMI available for up to 12 months."
    ],
    faqs: [
      { q: "Is a charger included in the box?", a: "No, the box contains only the iPhone and a premium braided USB-C charging cable." },
      { q: "What is the warranty period?", a: "It comes with a 1-year brand warranty for device and in-box accessories from the date of activation." }
    ]
  },
  {
    id: "prod-nothing-phone-2",
    name: "Nothing Phone (2) - Glyph Dark",
    tagline: "Come to the bright side. Pure Nothing OS.",
    price: 39999,
    originalPrice: 49999,
    rating: 4.7,
    reviewCount: 1420,
    category: "Mobiles & Tablets",
    subCategory: "OnePlus",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800"
    ],
    description: "The new Glyph Interface allows you to assign different light and sound sequences for each contact and notification type. Engineered with premium materials and conscious sustainability.",
    features: [
      "New Glyph Interface with customizable LED light layouts",
      "Nothing OS 2.0 with gorgeous monochrome and customized widgets",
      "50 MP dual rear cameras + 32 MP front camera",
      "Snapdragon® 8+ Gen 1 powerhouse processor"
    ],
    specs: {
      "Display": "6.7-inch flexible LTPO OLED, 120Hz dynamic refresh",
      "Processor": "Snapdragon 8+ Gen 1",
      "RAM/Storage": "12GB RAM / 256GB Storage",
      "Battery": "4700 mAh with 45W PPS fast charging"
    },
    variants: [
      { type: "color", options: ["Dark Gray", "White"] },
      { type: "storage", options: ["128 GB", "256 GB"] }
    ],
    stock: 25,
    trending: true,
    featured: false,
    newArrival: true,
    bestSeller: false,
    brand: "Nothing",
    estimatedDeliveryDays: 3,
    codAvailable: true,
    emiStartsAt: 1999,
    offers: [
      "Extra 10% off using ICICI Bank Cards.",
      "Get Free tempered glass worth ₹999 on purchase today."
    ],
    faqs: [
      { q: "Does it support wireless charging?", a: "Yes, it supports 15W Qi wireless charging and 5W reverse wireless charging." }
    ]
  },
  {
    id: "prod-samsung-s24-ultra",
    name: "Samsung Galaxy S24 Ultra (AI Gold)",
    tagline: "Welcome to the era of Galaxy AI.",
    price: 129999,
    originalPrice: 139999,
    rating: 4.8,
    reviewCount: 940,
    category: "Mobiles & Tablets",
    subCategory: "Samsung",
    image: "https://images.unsplash.com/photo-1610944415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=800"
    ],
    description: "The ultimate form of Galaxy Ultra. Features Titanium exterior protection, a 6.8-inch flat screen, S Pen, and groundbreaking Galaxy AI.",
    features: [
      "Galaxy AI: Circle to Search, Live Translate, and Note Assist",
      "Built-in premium S Pen for effortless sketching and navigation",
      "200MP Main Camera with incredible optical-quality zoom",
      "Armor Titanium frame for maximum durability"
    ],
    specs: {
      "Display": "6.8-inch Dynamic AMOLED 2X QHD+",
      "Processor": "Snapdragon 8 Gen 3 for Galaxy",
      "Camera": "200MP + 50MP + 12MP + 10MP",
      "Battery": "5000 mAh with 45W Super Fast Charging"
    },
    variants: [
      { type: "color", options: ["Titanium Gray", "Titanium Yellow", "Titanium Violet"] }
    ],
    stock: 8,
    trending: false,
    featured: true,
    newArrival: false,
    bestSeller: true,
    brand: "Samsung",
    estimatedDeliveryDays: 2,
    codAvailable: false,
    emiStartsAt: 5999,
    offers: [
      "Flat ₹10,000 Bank Instant Discount with SBI credit cards.",
      "Get Samsung Care+ accidental damage cover for only ₹1,999."
    ],
    faqs: [
      { q: "Is the S Pen included?", a: "Yes! The S Pen is built-in and slides directly into the bottom of the device." }
    ]
  },

  // ELECTRONICS (Earbuds, Watches, etc.)
  {
    id: "prod-nothing-ear-2",
    name: "Nothing Ear (a) ANC Earbuds",
    tagline: "Ultra-compact sound. Superlative transparency.",
    price: 7999,
    originalPrice: 11999,
    rating: 4.6,
    reviewCount: 1105,
    category: "Electronics",
    subCategory: "Earbuds",
    image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800"
    ],
    description: "With dual-chamber design and 11.6mm dynamic drivers, Ear (a) delivers studio-quality acoustics. Combined with 45dB Active Noise Cancellation and smart bass algorithms.",
    features: [
      "45dB Smart Active Noise Cancellation",
      "Hi-Res Audio Wireless certification with LDAC support",
      "Iconic bubble-yellow and transparent custom design",
      "Up to 42.5 hours of playback with charging case"
    ],
    specs: {
      "Driver Size": "11.6 mm Dynamic",
      "Noise Cancellation": "Up to 45 dB",
      "Battery Life": "42.5 hours (ANC Off), 24 hours (ANC On)",
      "Water Resistance": "IP54 buds / IPX2 case"
    },
    variants: [
      { type: "color", options: ["Yellow", "Black", "White"] }
    ],
    stock: 50,
    trending: true,
    featured: true,
    newArrival: true,
    bestSeller: false,
    brand: "Nothing",
    estimatedDeliveryDays: 1,
    codAvailable: true,
    emiStartsAt: 399,
    offers: [
      "Instant 5% discount on checkout via UPI payment.",
      "Get a free soft protective silicone case today."
    ],
    faqs: [
      { q: "Does it support dual device pairing?", a: "Yes, Dual Connection lets you connect to two devices simultaneously and switch automatically." }
    ]
  },
  {
    id: "prod-sony-wh1000xm5",
    name: "Sony WH-1000XM5 Luxury ANC Headphones",
    tagline: "Your world. Nothing else. Industry-leading silencing.",
    price: 29990,
    originalPrice: 34990,
    rating: 4.9,
    reviewCount: 4120,
    category: "Electronics",
    subCategory: "Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Rewriting the rules of distraction-free listening. Dual processors control 8 microphones for unprecedented noise cancellation. Auto NC Optimizer adapts to environment.",
    features: [
      "Industry-leading noise cancellation with Integrated Processor V1",
      "Incredible hands-free calling with 4 beamforming microphones",
      "Up to 30-hour battery life with quick charging (3 min for 3 hours)",
      "Touch sensor controls to play, pause, skip, and adjust volume"
    ],
    specs: {
      "Type": "Over-Ear Wireless",
      "Driver": "30mm specially designed unit",
      "Bluetooth": "Version 5.2, LDAC, AAC, SBC",
      "Battery": "30 hours with ANC, 38 hours ANC off"
    },
    variants: [
      { type: "color", options: ["Platinum Silver", "Black", "Midnight Blue"] }
    ],
    stock: 12,
    trending: true,
    featured: true,
    newArrival: false,
    bestSeller: true,
    brand: "Sony",
    estimatedDeliveryDays: 2,
    codAvailable: true,
    emiStartsAt: 1499,
    offers: [
      "Flat ₹2,000 Cashback on any Bank Credit Card.",
      "12 months Amazon Prime membership voucher included gratis."
    ],
    faqs: [
      { q: "Can they be used wired?", a: "Yes, the box includes a high-quality 3.5mm stereo cable for wired passive listening." }
    ]
  },
  {
    id: "prod-volt-watch-x",
    name: "VoltWatch X - Sapphire AMOLED Titanium",
    tagline: "CRED design, Nothing style, Apple engineering.",
    price: 12499,
    originalPrice: 19999,
    rating: 4.8,
    reviewCount: 340,
    category: "Electronics",
    subCategory: "Smartwatches",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Our signature smart device. Hand-milled titanium enclosure with a stunning scratch-proof Sapphire crystal display. Always-on 1000-nits AMOLED matrix featuring custom watchfaces.",
    features: [
      "Aero-space hand-carved titanium case",
      "Sapphire glass crystal: zero scratches, maximum brilliance",
      "Electrocardiogram (ECG) and arterial SpO2 tracker",
      "Custom physical rotating bezel for quick action triggers"
    ],
    specs: {
      "Display": "1.96-inch LTPO AMOLED Always-On, 1000 Nits",
      "Sensors": "Heart Rate, SpO2, Accelerometer, ECG, Altimeter, Barometer",
      "Battery": "Up to 8 days of normal use, 48 hours in continuous GPS mode",
      "Waterproofing": "10 ATM / 100 meters dive safe"
    },
    variants: [
      { type: "color", options: ["Sleek Carbon", "Polished Titanium", "Crimson Sport"] }
    ],
    stock: 19,
    trending: true,
    featured: true,
    newArrival: true,
    bestSeller: false,
    brand: "VoltMart Exclusive",
    estimatedDeliveryDays: 1,
    codAvailable: true,
    emiStartsAt: 699,
    offers: [
      "Save ₹1,500 instantly when you pay with UPI.",
      "Get a premium leather loop strap worth ₹2,499 for FREE."
    ],
    faqs: [
      { q: "Is it compatible with iPhone and Android?", a: "Yes, the VoltWatch companion app syncs flawlessly with iOS 14+ and Android 8.0+." }
    ]
  },

  // HOME APPLIANCES
  {
    id: "prod-dyson-purifier",
    name: "Dyson Pure Cool Link Air Purifier",
    tagline: "Uncompromising purification. Elegant design.",
    price: 36900,
    originalPrice: 43900,
    rating: 4.7,
    reviewCount: 880,
    category: "Home Appliances",
    subCategory: "Air Purifiers",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Automatically removes 99.95% of allergens and pollutants as small as 0.1 microns from your home. HEPA H13 vacuum-sealed filter prevents secondary leaks.",
    features: [
      "Dual functional: purifies your air year-round, cools you as a fan in summer",
      "Real-time air quality reporting to Dyson Link app",
      "Safe bladeless design is whisper-quiet and extremely easy to wipe clean",
      "Circulates purified air throughout the entire room via Air Multiplier technology"
    ],
    specs: {
      "Filter Type": "HEPA H13 glass vacuum-sealed filter",
      "Coverage": "Up to 500 sq ft room with complete cycle",
      "Noise Level": "42-61 dB (Quiet Sleep Mode active)",
      "Dimensions": "102 cm x 20 cm x 20 cm"
    },
    variants: [
      { type: "color", options: ["White/Silver", "Iron/Blue"] }
    ],
    stock: 5,
    trending: false,
    featured: true,
    newArrival: false,
    bestSeller: true,
    brand: "Dyson",
    estimatedDeliveryDays: 3,
    codAvailable: false,
    emiStartsAt: 1850,
    offers: [
      "No Cost EMI options for up to 18 months on selective credit cards.",
      "Complimentary installation and filter demonstration at your home."
    ],
    faqs: [
      { q: "How often should I change the filter?", a: "The filter should be replaced once every 12 months (based on 12 hours of daily purification use)." }
    ]
  },

  // DAILY ESSENTIALS
  {
    id: "prod-blue-tokai-coffee",
    name: "Blue Tokai Custom Coffee Pack (Volt Select)",
    tagline: "India's finest custom-roasted organic beans.",
    price: 450,
    originalPrice: 550,
    rating: 4.9,
    reviewCount: 3100,
    category: "Daily Essentials",
    subCategory: "Snacks",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Sourced from award-winning single estates in Chikmagalur. Roasted fresh to order in medium-dark profile. Accents of rich dark chocolate, roasted almond, and sweet honey.",
    features: [
      "100% Arabica, shade-grown high-altitude farm beans",
      "Roasted fresh weekly on state-of-the-art Loring roasters",
      "Resealable freshness valve pouch with premium pull-tab seal",
      "Ethically and directly sourced paying 30% above market prices"
    ],
    specs: {
      "Roast Level": "Medium-Dark Roast",
      "Tasting Notes": "Cacao nibs, hazelnut, caramelized orange",
      "Process": "Washed & Sun-Dried",
      "Weight": "250 grams"
    },
    variants: [
      { type: "size", options: ["250g Ground", "250g Whole Beans", "500g Ground"] }
    ],
    stock: 120,
    trending: true,
    featured: true,
    newArrival: false,
    bestSeller: true,
    brand: "Blue Tokai",
    estimatedDeliveryDays: 1,
    codAvailable: true,
    emiStartsAt: 0,
    offers: [
      "Buy 2 get 15% off using code COFFEELOVE on checkout.",
      "Subscribe & Save: Free express next-morning delivery."
    ],
    faqs: [
      { q: "Which grind should I choose for French Press?", a: "Please select 'French Press / Coarse Ground' or get 'Whole Beans' to grind fresh at home." }
    ]
  },

  // SPORTS & FITNESS
  {
    id: "prod-lornac-dumbbells",
    name: "VoltFit Hex Dumbbells (Pair of 10kg)",
    tagline: "Premium textured grip. Anti-roll safety.",
    price: 2499,
    originalPrice: 3999,
    rating: 4.8,
    reviewCount: 650,
    category: "Sports & Fitness",
    subCategory: "Dumbbells",
    image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Premium vulcanized solid rubber dumbbells with heavily chrome-knurled ergonomic steel bars. Hexagonal shape prevents roll-away accidents and allows pushups.",
    features: [
      "Commercial-grade natural rubber encased cast iron cores",
      "Ergonomically contoured textured knurled steel handle for zero-slip traction",
      "Heavy duty build won't crack, fade, or damage home floors",
      "Impact absorbing structure quietens drops"
    ],
    specs: {
      "Weight": "10 kg each (Total 20 kg pair)",
      "Grip diameter": "28 mm contoured chrome",
      "Core material": "Heavy Duty Cast Iron",
      "Outer coating": "High durability vulcanized rubber"
    },
    variants: [
      { type: "size", options: ["10kg Pair", "15kg Pair", "20kg Pair"] }
    ],
    stock: 45,
    trending: false,
    featured: false,
    newArrival: true,
    bestSeller: true,
    brand: "VoltFit",
    estimatedDeliveryDays: 3,
    codAvailable: true,
    emiStartsAt: 249,
    offers: [
      "Extra flat ₹300 off for fitness club newsletter subscribers."
    ],
    faqs: [
      { q: "Is the price for one dumbbell or a pair?", a: "This listing is for a matched Pair (2 pieces) of 10kg dumbbells." }
    ]
  },

  // MEN'S LIFESTYLE
  {
    id: "prod-seiko-chronograph",
    name: "Seiko Neo-Classic Mechanical Watch",
    tagline: "Timeless craftsmanship. Sophisticated movement.",
    price: 24000,
    originalPrice: 28000,
    rating: 4.9,
    reviewCount: 190,
    category: "Men's Lifestyle",
    subCategory: "Watches",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Elegant mechanical watch from Seiko's premium studio. Powered by automatic self-winding caliber 4R35 with a see-through glass exhibition case back.",
    features: [
      "Caliber 4R35 automatic movement with manual winding capability",
      "Hardlex crystal window for clear view and superior protection",
      "Grained matte dial with polished silver-toned hands and marker indices",
      "Exhibition caseback showing off the mechanical flywheel heart"
    ],
    specs: {
      "Enclosure": "316L Stainless Steel, 40.5mm diameter",
      "Movement": "Automatic 4R35 (23 Jewels, 41 hours reserve)",
      "Band": "Supple genuine hand-stitched Italian black leather strap",
      "Waterproofing": "50m (5 Bar) resistance"
    },
    variants: [
      { type: "color", options: ["Sleek Silver Dial", "Midnight Emerald Dial"] }
    ],
    stock: 6,
    trending: true,
    featured: true,
    newArrival: true,
    bestSeller: false,
    brand: "Seiko",
    estimatedDeliveryDays: 2,
    codAvailable: false,
    emiStartsAt: 1200,
    offers: [
      "Free premium luxury watch winder box worth ₹4,999 on purchase.",
      "Get 2 years of global extended brand warranty."
    ],
    faqs: [
      { q: "Does it need battery replacements?", a: "No, it is a fully mechanical automatic watch that winds itself naturally using your wrist movements." }
    ]
  },
  {
    id: "prod-nike-airmax",
    name: "Nike Air Max 90 'Volt' Premium",
    tagline: "Unmatched street prestige. Cushioned to fly.",
    price: 11495,
    originalPrice: 12995,
    rating: 4.8,
    reviewCount: 2010,
    category: "Men's Lifestyle",
    subCategory: "Sneakers",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800"
    ],
    description: "The street legend returns with bold pops of neon Volt. Featuring the classic waffle outsole, stitched overlays, and the legendary encapsulated Air-Sole cushion.",
    features: [
      "Classic premium leather overlays and synthetic details",
      "Visible Max Air heel unit for lightweight responsive cushioning",
      "Stitched TPU overlays add iconic heritage retro style",
      "Durable rubber waffle tread pattern delivers absolute grip"
    ],
    specs: {
      "Type": "Premium Lifestyle Sneaker",
      "Midsole": "Phylon foam core with Max Air heel capsule",
      "Weight": "380 grams",
      "Outsole": "Vulcanized carbon-waffle rubber"
    },
    variants: [
      { type: "size", options: ["UK 7", "UK 8", "UK 9", "UK 10"] }
    ],
    stock: 9,
    trending: true,
    featured: true,
    newArrival: false,
    bestSeller: true,
    brand: "Nike",
    estimatedDeliveryDays: 2,
    codAvailable: true,
    emiStartsAt: 550,
    offers: [
      "Extra ₹500 off instantly during checkout using UPI mode.",
      "Free luxury sneaker cleaning kit included."
    ],
    faqs: [
      { q: "Are these suitable for professional running?", a: "While inspired by classic running design, the Air Max 90 is primarily structured as a premium streetwear fashion sneaker." }
    ]
  }
];
