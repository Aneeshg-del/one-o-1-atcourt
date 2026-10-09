// Start here when replacing prototype assets and confirmed business details.
// null means unknown: components show honest placeholders instead of inventing facts.
export const site = {
  version: "0.2.1",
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
      name: "One O 1 Coffee",
      wordmark: "ONE O 1",
      logo: null,
    },
    courts: {
      instagram: "https://www.instagram.com/atcourt.badminton/",
      name: "atCOURT Badminton",
      wordmark: "atCOURT",
      logo: null,
    },
  },
  photos: {
    brew: {
      src: "/coffee.jpg",
      alt: "Reference photograph of pour-over coffee being brewed",
      width: 1600,
      height: 1067,
      isReference: true,
      source: "https://images.unsplash.com/photo-1442512595331-e89e73853f31",
      license: "https://unsplash.com/license",
    },
    cafe: {
      src: "/cafe.jpg",
      alt: "Reference photograph of hanging lights and a café sign",
      width: 1200,
      height: 793,
      isReference: true,
      source: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb",
      license: "https://unsplash.com/license",
    },
    counter: {
      src: "/counter.jpg",
      alt: "Reference photograph of a café counter and seating",
      width: 1000,
      height: 1506,
      isReference: true,
      source: "https://images.unsplash.com/photo-1511081692775-05d0f180a065",
      license: "https://unsplash.com/license",
    },
  },
  home: {
    introduction:
      "A coffee break and a game of badminton can feel worlds apart. Here, they share an address. Discover two independent brands, brought together by one owner in Kondapur.",
    coffee:
      "A space for coffee, conversation and a pause in your day. Get to know the café.",
    courts:
      "Bring your energy. Explore the courts, coaching information and the community side of the game.",
  },
  coffee: {
    story:
      "The catch-up that runs a little longer. The pause between plans. A coffee after a game. One O 1 is the café half of a shared place in Kondapur — with a personality all its own.",
    // Layout categories only. Add verified menu items here when supplied by the owner.
    menu: [
      { title: "Coffee", description: null },
      { title: "Beyond coffee", description: null },
      { title: "Alongside", description: null },
    ],
    gallery: ["cafe", "counter"],
  },
  courts: {
    bookingUrl: null,
    details: [
      {
        title: "THE COURTS",
        description:
          "A place for badminton in Kondapur. Court count, surface, equipment and facilities will be listed once verified.",
      },
      {
        title: "THE COACHING",
        description:
          "Looking to build your game? Coaching formats, coach details and enrolment information are awaiting confirmation.",
      },
      {
        title: "THE COMMUNITY",
        description:
          "Make room for friendly rallies and shared enthusiasm. Group play and community updates will appear here when confirmed.",
      },
    ],
  },
  seo: {
    "/": {
      title: "One O 1 Coffee & atCOURT | Kondapur, Hyderabad",
      description:
        "Two distinct experiences at one location: discover One O 1 Coffee and atCOURT Badminton in Kondapur, Hyderabad.",
    },
    "/coffee": {
      title: "One O 1 Coffee | Kondapur, Hyderabad",
      description:
        "Discover One O 1 Coffee in Kondapur, Hyderabad. Explore the café story, menu placeholders and reference gallery.",
    },
    "/courts": {
      title: "atCOURT Badminton | Kondapur, Hyderabad",
      description:
        "Explore atCOURT Badminton in Kondapur. Facilities and coaching details are being confirmed; booking link coming soon.",
    },
  },
};
