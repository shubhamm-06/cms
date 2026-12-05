/**
 * Copy for the "Guide to Staying in South Goa" section of `/south-goa-stays`. It has no admin
 * content mechanism, so it lives here in one typed module (UI rule 32) and the section component
 * only lays it out. Distances and place names are editorial copy; check them before changing.
 */

export const southGoaGuideCopy = {
  eyebrow: "South Goa guide",
  heading: "Guide to Staying in South Goa",
  intro:
    "South Goa suits travellers who want a slower holiday: calmer beaches, green villages and more breathing room than the busy northern belt. Where you stay shapes your days, so pick the area first.",

  areas: {
    heading: "Choose the right area",
    columns: ["Area", "Stay", "Beach", "Dabolim Airport", "Best for"],
    /** `href` is a property page, or `#stays` for Bogmalo, whose six studios share the list above. */
    rows: [
      { area: "Varca", href: "/property/3bhk-villa-varca-pool-south-goa", stay: "3 BHK villa", beach: "About 700 m", airport: "32 km", bestFor: "Families who want to walk to the beach" },
      { area: "Majorda", href: "/property/3bhk-villa-majorda-shared-pool", stay: "3 BHK villa", beach: "About 2 km", airport: "19 km", bestFor: "Groups who want shops, food and sunsets close by" },
      { area: "Bogmalo", href: "#stays", stay: "6 studios", beach: "3.3 km", airport: "3.7 km", bestFor: "Couples, early flights and short breaks" },
    ],
  },

  gettingThere: {
    heading: "Getting there",
    items: [
      { title: "By air", text: "Book into Dabolim Airport (GOI) if you can. It is much closer to these stays than Mopa (GOX) in North Goa." },
      { title: "By train", text: "Madgaon station is about 9 km from the Varca villa and 10 km from the Majorda villa. Vasco station is 8.6 km from Bogmalo." },
    ],
  },

  nearby: {
    heading: "Beaches and places nearby",
    items: [
      { title: "Varca", places: ["Varca beach", "Cavelossim and Mobor for backwater cruises and dolphin trips", "Palolem, Agonda and Cabo de Rama about an hour away"] },
      { title: "Majorda", places: ["Majorda beach (2 km)", "Betalbatim for sunsets (2.6 km)", "Colva (4.7 km)"] },
      { title: "Bogmalo", places: ["Bogmalo beach (3.3 km)", "Hollant beach (3.9 km)", "Naval Aviation Museum", "Birla Mandir"] },
    ],
  },

  season: {
    heading: "Best time to visit",
    items: [
      { months: "Nov to Feb", weather: "Pleasant, peak season", tip: "Book early, especially Christmas and New Year." },
      { months: "Mar to May", weather: "Hot and humid, quieter", tip: "Good for pool days and longer stays." },
      { months: "Jun to Sep", weather: "Monsoon, very green, many beach shacks closed", tip: "Good for slow breaks and workations." },
      { months: "Oct", weather: "Rains ease, season begins", tip: "A good window before the rush." },
    ],
  },

  eat: {
    heading: "Where to eat",
    items: [
      { title: "Martin's Corner, Betalbatim", text: "Long-running favourite for Goan food and seafood." },
      { title: "The Fisherman's Wharf, Cavelossim", text: "Riverside dining on the Sal, Goan food and seafood." },
    ],
  },

  beforeYouBook: {
    heading: "Know before you book",
    items: [
      "Both villas use a shared pool.",
      "Check-in from 2 PM, check-out by 11 AM.",
      "An enquiry is not a booking until dates and rate are confirmed.",
      "Pet rules differ by stay.",
    ],
  },

  amenities: {
    heading: "Amenities",
    groups: [
      { title: "Villas", items: ["AC bedrooms", "Full kitchen", "Wi-Fi", "Study table", "Power backup", "Parking", "Security"] },
      { title: "Studios", items: ["Breakfast", "AC", "Wi-Fi", "Smart TV", "Work table", "Mini fridge", "Kettle", "Parking", "Lift", "Caretaker", "Shared lounge (some studios)"] },
    ],
  },
} as const;
