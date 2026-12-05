/**
 * Copy for the "Why Book Direct" and FAQ sections of `/south-goa-stays` (UI rule 32: no admin
 * content mechanism, so one typed module). FAQ answers were checked against the live stay data
 * (pool hours, guests, pets, breakfast, Casa Verde) when written; recheck them when stays change.
 * Never turn the FAQs into FAQPage structured data.
 */

export const southGoaBookDirectCopy = {
  eyebrow: "Book direct",
  heading: "Why Book Your South Goa Stay with Curate My Stay?",
  line: "Direct rates are typically 10 to 15% lower than Airbnb because there is no platform fee.",
  steps: ["Send your dates on WhatsApp", "Get availability and your direct rate", "Confirm your booking on WhatsApp"],
  button: "Check availability on WhatsApp",
  message: "Hi, I'm looking for a stay in South Goa. My dates are: Guests:",
} as const;

export const southGoaFaqCopy = {
  heading: "FAQs about Villas and Stays in South Goa",
  items: [
    { question: "What is the price of a villa or studio in South Goa?", answer: "Rates change with season and dates. Send us your dates on WhatsApp for the exact rate." },
    { question: "Do the South Goa villas have a private pool?", answer: "No, both villas have a shared pool. Varca's is open 9 AM to 6 PM and Majorda's 7:30 AM to 7:30 PM." },
    { question: "Which stay is closest to the beach?", answer: "The Varca villa, about 700 m from Varca beach." },
    { question: "Which stay is closest to Goa airport?", answer: "The Bogmalo studios, about 3.7 km from Dabolim Airport." },
    { question: "Which area is best for families?", answer: "Varca or Majorda, where each villa takes up to 8 guests." },
    { question: "How is South Goa different from North Goa?", answer: "South Goa is generally quieter and slower. North Goa has more nightlife and busier beaches." },
    { question: "Are there pet friendly villas?", answer: "Yes, both the Varca and Majorda villas welcome pets. The Bogmalo studios do not allow pets." },
    { question: "Is breakfast included?", answer: "It is included at all six Bogmalo studios. The villas have full kitchens." },
    { question: "Can a large group stay in Bogmalo?", answer: "Casa Verde has six studios in one building, each for 2 guests. Ask how many are free on your dates." },
    { question: "How do I get a lower rate than Airbnb?", answer: "Message us on WhatsApp and ask for a direct quote to compare." },
  ],
} as const;
