// Single source of truth for 101 Cafe & atCOURT content, real menu items, and flavour environments.
// null means unconfirmed: components show honest placeholders instead of inventing facts.
export const site = {
  version: "2.1.0",
  location: {
    area: "Kondapur",
    city: "Hyderabad",
    region: "Telangana, India",
    address: null,
    hours: null,
    contact: null,
    venueMapUrl: null,
    areaMapUrl:
      "https://www.google.com/maps/search/?api=1&query=Kondapur%2C+Hyderabad",
  },
  brands: {
    coffee: {
      instagram: "https://www.instagram.com/oneo1coffee/",
      handle: "@oneo1coffee",
      name: "One O 1 Coffee",
      wordmark: "ONE O 1",
      logo: null,
    },
    courts: {
      instagram: "https://www.instagram.com/atcourt.badminton/",
      handle: "@atcourt.badminton",
      name: "atCOURT Badminton",
      wordmark: "atCOURT",
      logo: null,
    },
  },
  // Four data-driven flavour environments — ALL mapped to REAL One O 1 Coffee Hyderabad menu items.
  // Images are illustrative AI studio concept renders, clearly labeled as not actual venue product photos.
  featuredDrinks: [
    {
      id: "iced-vanilla-latte",
      name: "Iced Vanilla Latte",
      displayWord: "COFFEE",
      category: "Iced Coffee",
      price: "₹285",
      priceValue: 285,
      bestseller: true,
      description:
        "House espresso, chilled milk and silky vanilla swirled over crystal ice.",
      image: "/drinks/iced-vanilla-latte.webp",
      imageWidth: 631,
      imageHeight: 896,
      alt: "Illustrative studio photograph of an Iced Vanilla Latte with swirling cream, espresso splash, roasted coffee beans, leaves and ice cubes",
      bg: "#542a1c",
      bgGradient:
        "radial-gradient(circle at 52% 44%, #7e442c 0%, #542a1c 56%, #34180f 100%)",
      typeColor: "#dca16b",
      fgColor: "#f7e6ce",
      mutedColor: "rgba(247, 230, 206, 0.78)",
      ctaBg: "#f4d6ae",
      ctaFg: "#34180f",
      liquidColor: "#542a1c",
      liquidHighlight: "#b7784e",
      liquidRim: "#f4d6ae",
      cardBg: "#5d3121",
      accentBadge: "rgba(244, 214, 174, 0.16)",
      moteColor: "#dca16b",
      moteColorAlt: "#f4d6ae",
      floatDuration: 5.8,
      motionPhase: 0,
    },
    {
      id: "orange-coco-coffee",
      name: "Orange Coco Coffee",
      displayWord: "CITRUS",
      category: "Iced Coffee",
      price: "₹375",
      priceValue: 375,
      bestseller: false,
      description:
        "Bright citrus layered with chilled coconut water and rich dark espresso.",
      image: "/drinks/orange-coco-coffee.webp",
      imageWidth: 708,
      imageHeight: 762,
      alt: "Illustrative studio photograph of a layered Orange Coco Coffee with citrus base, coconut layer, espresso top, orange slices and liquid splash",
      bg: "#ed541b",
      bgGradient:
        "radial-gradient(circle at 52% 44%, #ff8a36 0%, #ed541b 58%, #b9360b 100%)",
      typeColor: "#ffd295",
      fgColor: "#fff6ea",
      mutedColor: "rgba(255, 246, 234, 0.85)",
      ctaBg: "#3d1607",
      ctaFg: "#ffd295",
      liquidColor: "#ed541b",
      liquidHighlight: "#ffab55",
      liquidRim: "#ffe2b8",
      cardBg: "#e6521b",
      accentBadge: "rgba(255, 246, 234, 0.2)",
      moteColor: "#ffab55",
      moteColorAlt: "#ffe2b8",
      floatDuration: 5.2,
      motionPhase: 1.4,
    },
    {
      id: "banoffee-pie-coffee",
      name: "Banoffee Pie Coffee",
      displayWord: "GOLDEN",
      category: "Iced Coffee",
      price: "₹350",
      priceValue: 350,
      bestseller: false,
      description:
        "Dessert-inspired iced coffee with golden caramel, cream crown and banana notes.",
      image: "/drinks/banoffee-pie-coffee.webp",
      imageWidth: 667,
      imageHeight: 847,
      alt: "Illustrative studio photograph of Banoffee Pie Coffee with whipped cream crown, caramel splash, banana slices, coffee beans and green leaves",
      bg: "#f6ba35",
      bgGradient:
        "radial-gradient(circle at 52% 44%, #ffe06c 0%, #f6ba35 58%, #d49014 100%)",
      typeColor: "#fff4b0",
      fgColor: "#2d1b0c",
      mutedColor: "rgba(45, 27, 12, 0.78)",
      ctaBg: "#2e6d42",
      ctaFg: "#fff8e7",
      liquidColor: "#f6ba35",
      liquidHighlight: "#ffe57f",
      liquidRim: "#fff6cc",
      cardBg: "#f2b42d",
      accentBadge: "rgba(45, 27, 12, 0.12)",
      moteColor: "#fff19a",
      moteColorAlt: "#9e5c16",
      floatDuration: 6.2,
      motionPhase: 2.3,
    },
    {
      id: "honey-lime-black",
      name: "Honey Lime Black",
      displayWord: "HONEY",
      category: "Iced Coffee",
      price: "₹235",
      priceValue: 235,
      bestseller: false,
      description:
        "Crisp iced black coffee lifted with golden honey and fresh lime zest.",
      image: "/drinks/honey-lime-black.webp",
      imageWidth: 576,
      imageHeight: 864,
      alt: "Illustrative studio photograph of Honey Lime Black iced coffee with crystal ice cubes, fresh lime wedges, mint leaves and golden honey drizzle",
      bg: "#265438",
      bgGradient:
        "radial-gradient(circle at 52% 44%, #3c7d55 0%, #265438 58%, #163321 100%)",
      typeColor: "#d9f0b0",
      fgColor: "#f7f4e9",
      mutedColor: "rgba(247, 244, 233, 0.8)",
      ctaBg: "#f5c547",
      ctaFg: "#193624",
      liquidColor: "#265438",
      liquidHighlight: "#67a87c",
      liquidRim: "#e2f5bf",
      cardBg: "#265438",
      accentBadge: "rgba(217, 240, 176, 0.18)",
      moteColor: "#f5c547",
      moteColorAlt: "#d9f0b0",
      floatDuration: 5.5,
      motionPhase: 3.1,
    },
  ],
  photos: {
    brew: {
      src: "/coffee.jpg",
      alt: "Reference photograph of pour-over coffee being brewed",
      caption: "Pour-over mood reference — not our venue",
      width: 1600,
      height: 1067,
      isReference: true,
      source: "https://images.unsplash.com/photo-1442512595331-e89e73853f31",
      license: "https://unsplash.com/license",
    },
    cafe: {
      src: "/cafe.jpg",
      alt: "Reference photograph of hanging lights and a café sign",
      caption: "Café lighting & atmosphere reference — not our venue",
      width: 1200,
      height: 793,
      isReference: true,
      source: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb",
      license: "https://unsplash.com/license",
    },
    counter: {
      src: "/counter.jpg",
      alt: "Reference photograph of a café counter and seating",
      caption: "Counter & seating mood reference — not our venue",
      width: 1000,
      height: 1506,
      isReference: true,
      source: "https://images.unsplash.com/photo-1511081692775-05d0f180a065",
      license: "https://unsplash.com/license",
    },
  },
  home: {
    headline: "Come for the coffee. Stay for the play.",
    introduction:
      "A coffee break and a game of badminton can feel worlds apart. Here, they share an address. Discover two independent brands, brought together by one owner in Kondapur.",
    coffee:
      "A space for coffee, conversation and a pause in your day. Get to know the café.",
    courts:
      "Bring your energy. Explore the courts, coaching information and the community side of the game.",
    rhythmsLead:
      "One O 1 Coffee and atCOURT Badminton were built as two distinct experiences under a single Kondapur roof — so a slow cup and an energetic rally belong to the same visit, without commuting between them.",
    rhythms: [
      {
        num: "01",
        tag: "PAUSE",
        title: "One O 1 Coffee",
        tone: "coffee",
        description:
          "Slow specialty coffee, house iced signatures, toasted sourdough mains and bakery slices. Built for quiet mornings, catch-ups that run longer, and the unhurried drink after a game.",
        link: "/coffee",
        linkLabel: "Explore Café",
      },
      {
        num: "02",
        tag: "PLAY",
        title: "atCOURT Badminton",
        tone: "courts",
        description:
          "High-energy badminton sessions designed for friendly competition and consistent play. Court count, surface details, coaching formats and booking access will be published once verified.",
        link: "/courts",
        linkLabel: "Explore Courts",
      },
      {
        num: "03",
        tag: "ONE ADDRESS",
        title: "Kondapur, Hyderabad",
        tone: "shared",
        description:
          "Same owner, two independent rhythms sharing one location in Kondapur. No second stop across town between your workout and your post-game coffee — exact pin and hours coming soon.",
        link: "#visit",
        linkLabel: "Find us",
      },
    ],
  },
  coffee: {
    story:
      "The catch-up that runs a little longer. The pause between plans. A coffee after a game. One O 1 is the café half of a shared place in Kondapur — with a personality all its own.",
    philosophyLead:
      "One O 1 Coffee is designed around calm hospitality and flavour-forward drinks — balancing refreshing iced signatures with warm classics, hearty sourdough plates and baked pairings.",
    philosophy: [
      {
        num: "01",
        label: "THE BAR",
        title: "Iced signatures & slow classics",
        description:
          "From chilled house favourites like Vietnamese Latte, Iced Vanilla Latte and citrus-forward Orange Coco Coffee to comforting hot pours like Honey Cinnamon Latte and Spanish Latte — crafted to match Hyderabad afternoons and quiet mornings alike.",
      },
      {
        num: "02",
        label: "THE KITCHEN",
        title: "Sourdough mains & bakes",
        description:
          "Pair your cup with toasted Chicken or Mushroom Pesto Sourdough, soft Egg Sando, buttery croissant sandwiches, or a slice of Basque Cheesecake and Old Fashion Chocolate Cake.",
      },
      {
        num: "03",
        label: "THE PACE",
        title: "Before work, or after court",
        description:
          "Whether you drop in strictly for coffee, bring a friend for lunch, or step straight over from a badminton rally at atCOURT, the café is meant to feel unhurried, welcoming and distinct from the courts next door.",
      },
    ],
    menuDisclaimer:
      "Sample menu & pricing sourced from public listing — confirm latest in-store.",
    // Real Hyderabad menu supplied by owner from public listing (25 items total).
    menuCategories: [
      {
        id: "iced-coffee",
        title: "Iced Coffee",
        photo: "brew",
        subtitle: "Chilled espresso pours, citrus tonics & house favourites.",
        items: [
          {
            name: "Vietnamese Latte",
            price: "₹295",
            priceValue: 295,
            note: "Bold espresso balanced with sweetened condensed milk over ice.",
          },
          {
            name: "Iced Vanilla Latte",
            price: "₹285",
            priceValue: 285,
            bestseller: true,
            note: "House espresso, chilled milk and silky vanilla.",
          },
          {
            name: "Freddo Capp 01",
            price: "₹310",
            priceValue: 310,
            note: "Signature whipped cold foam over shaken iced espresso.",
          },
          {
            name: "Orange Coco Coffee",
            price: "₹375",
            priceValue: 375,
            note: "Bright citrus layered with coconut and cold espresso.",
          },
          {
            name: "Honey Lime Black",
            price: "₹235",
            priceValue: 235,
            note: "Crisp black coffee lifted with honey and fresh lime.",
          },
          {
            name: "Iced Long Black",
            price: "₹210",
            priceValue: 210,
            note: "Clean double espresso stretched over cold water and ice.",
          },
          {
            name: "Iced Mocha",
            price: "₹295",
            priceValue: 295,
            note: "Rich cocoa folded into chilled espresso and milk.",
          },
          {
            name: "Iced Hazelnut Latte",
            price: "₹285",
            priceValue: 285,
            note: "Roasted hazelnut sweetness paired with smooth espresso.",
          },
          {
            name: "Iced Latte",
            price: "₹250",
            priceValue: 250,
            note: "Classic cold espresso and textured milk.",
          },
          {
            name: "Banoffee Pie Coffee",
            price: "₹350",
            priceValue: 350,
            note: "Dessert-inspired iced coffee with caramel and banana notes.",
          },
        ],
      },
      {
        id: "hot-coffee",
        title: "Hot Coffee",
        photo: "counter",
        subtitle: "Comforting steamed pours made for unhurried mornings.",
        items: [
          {
            name: "Honey Cinnamon Latte",
            price: "₹265",
            priceValue: 265,
            bestseller: true,
            note: "Velvety steamed milk, warm cinnamon spice and golden honey.",
          },
          {
            name: "Biscoff Latte",
            price: "₹295",
            priceValue: 295,
            note: "Spiced caramelized biscuit folded into espresso and milk.",
          },
          {
            name: "Spanish Latte",
            price: "₹285",
            priceValue: 285,
            note: "Silky espresso sweetened with condensed milk.",
          },
          {
            name: "Mocha",
            price: "₹285",
            priceValue: 285,
            note: "Warm chocolate and espresso topped with soft microfoam.",
          },
        ],
      },
      {
        id: "sandwiches-mains",
        title: "Sandwiches & Mains",
        photo: "cafe",
        subtitle: "Toasted sourdough, flaky croissants and hearty café plates.",
        items: [
          {
            name: "Grilled Chicken Sandwich",
            price: "₹300",
            priceValue: 300,
            note: "Warm grilled chicken layered in golden toasted bread.",
          },
          {
            name: "Chicken Pesto Sourdough",
            price: "₹325",
            priceValue: 325,
            note: "Herb pesto and chicken stacked on crusty sourdough.",
          },
          {
            name: "Egg Sando",
            price: "₹250",
            priceValue: 250,
            note: "Soft, savoury café-style egg sandwich.",
          },
          {
            name: "Mushroom Pesto Sourdough",
            price: "₹275",
            priceValue: 275,
            note: "Savoury mushrooms and basil pesto on toasted sourdough.",
          },
          {
            name: "Chicken Ham Croissant Sandwich",
            price: "₹275",
            priceValue: 275,
            note: "Buttery flaky croissant filled with chicken ham.",
          },
        ],
      },
      {
        id: "desserts-bakery",
        title: "Desserts & Bakery",
        photo: "counter",
        subtitle: "Baked treats meant to linger beside your cup.",
        items: [
          {
            name: "Basque Cheesecake",
            price: "₹180",
            priceValue: 180,
            note: "Caramelized top giving way to a creamy, tender centre.",
          },
          {
            name: "Old Fashion Chocolate Cake",
            price: "₹230",
            priceValue: 230,
            bestseller: true,
            note: "Deep, indulgent layered chocolate classic.",
          },
          {
            name: "Pound Cake",
            price: "₹230",
            priceValue: 230,
            note: "Dense, buttery café slice baked for pairing with coffee.",
          },
          {
            name: "Plain Banana Bread",
            price: "₹180",
            priceValue: 180,
            note: "Warm, comforting slice with natural banana sweetness.",
          },
          {
            name: "Butter Croissant",
            price: "₹120",
            priceValue: 120,
            note: "Golden laminated pastry with crisp, flaky layers.",
          },
          {
            name: "Plain Bagel",
            price: "₹150",
            priceValue: 150,
            note: "Classic chewy-soft bagel baked fresh.",
          },
        ],
      },
    ],
    gallery: ["cafe", "counter"],
  },
  courts: {
    bookingUrl: null,
    details: [
      {
        title: "THE COURTS",
        description:
          "Conceived as a focused, high-contrast badminton club right beside One O 1 Coffee in Kondapur — built for players who care about the energy of the game and an easy post-match hangout. Exact court count, surface type, lighting, and equipment availability remain unconfirmed and will be listed once verified by the owner.",
        note: "Court count & surface: TBD",
      },
      {
        title: "THE COACHING",
        description:
          "Whether you are picking up a racket for the first time or looking to sharpen footwork and consistency, this space will outline structured coaching options once programmes are finalised. Coach profiles, batch formats, age groups, schedules, and enrolment details are currently awaiting confirmation.",
        note: "Formats & schedules: Pending",
      },
      {
        title: "THE COMMUNITY",
        description:
          "Beyond individual court bookings, atCOURT is aimed at friendly rallies, regular playing groups, and shared enthusiasm — paired naturally with coffee and conversation next door at One O 1. Open-play nights, community meetups, and event announcements will appear here and on Instagram once confirmed.",
        note: "Updates via @atcourt.badminton",
      },
    ],
  },
  seo: {
    "/": {
      title: "One O 1 Coffee & atCOURT | Kondapur, Hyderabad",
      description:
        "An interactive flavour-driven showcase for One O 1 Coffee and atCOURT Badminton in Kondapur, Hyderabad.",
    },
    "/coffee": {
      title: "One O 1 Coffee | Kondapur, Hyderabad",
      description:
        "Pick your glass at One O 1 Coffee in Kondapur — iced & hot coffee, sourdough sandwiches, bakery treats and lookbook gallery.",
    },
    "/courts": {
      title: "atCOURT Badminton | Kondapur, Hyderabad",
      description:
        "Explore atCOURT Badminton in Kondapur. Facilities and coaching details are being confirmed; booking link coming soon.",
    },
  },
};
