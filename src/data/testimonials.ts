/**
 * Guest testimonials for `/property/[slug]`, picked by hand from the host's Airbnb profile
 * reviews (export of 2 Dec 2026). Static data: no schema, no queries.
 *
 * Rules used to build this file (keep them when editing):
 * - 4 and 5 star reviews only. No AI-pasted text, emoji-only or one-line reviews, complaints
 *   or duplicates.
 * - A review joins a group only when its own text names the area (Panjim/Miramar,
 *   Casa Verde/Dabolim/airport, Varca, Majorda). `GENERAL` holds reviews about hosting and
 *   communication only, with no villa, pool, apartment or beach wording, so they fit any stay.
 * - Reviews naming listings that may not be CurateMyStay homes are left out.
 * - Text is the guest's own words, unedited. Reviews over ~110 words are capped at the last
 *   sentence end within 100 words, with "…" (page weight). The card shortens it further at
 *   render time with `splitReviewPreview`.
 * - First name only; a guest Airbnb shows only by location is "Guest" plus the city as `place`.
 * - Newest first, at most 6 per group.
 *
 * Never turn these into Review/AggregateRating structured data or show an overall score:
 * the profile covers listings beyond CurateMyStay.
 */

export type Testimonial = {
  name: string;
  place?: string;
  rating: 4 | 5;
  /** "Mon YYYY", as Airbnb shows it. */
  month: string;
  text: string;
};

export type TestimonialGroupKey = "panjim" | "bogmalo" | "varca" | "majorda";

export const REVIEWS_BY_GROUP: Record<TestimonialGroupKey, Testimonial[]> = {
  panjim: [
    { name: "Guest", place: "India", rating: 5, month: "Nov 2026", text: "A great place to enjoy your vacation with your family. Stayed with my 6 month old baby and he loved it. Great area in the heart of Panjim & great neighbourhood." },
    { name: "Guest", place: "Bengaluru", rating: 5, month: "Nov 2026", text: "This is a great place to stay in Miramar. The beach and all the good restaurants are walkable (YMMV). Swiggy and Blinkit deliver stuff to you in minutes. The main panjim market is 10-15 mins by scooter. It feels like a home away from home. Everything just works. It has all the amenities you might require during your stay. The surroundings are quiet. The host and their team are really courteous and polite. I spent more than a week at this property and took away a lot of memories. I would definitely be back here soon." },
    { name: "Guest", place: "India", rating: 5, month: "Oct 2026", text: "Arul is a great host, very helpful and a kind person. The detailing mentioned online about the place of stay is right on dot. What we liked most is his concern for the guest comfort, called regularly to find if there was anything we need during our stay. The place is located quite near to miramar beach(800mts), quite a few restaurants, a  mall and other shopping is walkable distance. All in all, a cozy place to stay, for sure we will come back again." },
    { name: "Rahul", rating: 5, month: "Sep 2026", text: "Amazing host and amazing stay. If you want the fun of Panaji and a location from which you can have fun of both North and South Goa , choose this place. Affordable also." },
    { name: "Guest", place: "Baltimore", rating: 5, month: "Sep 2026", text: "Arul's apartment in Panaji was one of the best AirBnBs I have stayed in. It was conveniently located, with grocery stores, restaurants and Miramar Beach within walking distance. It was also easy to get from the apartment to the major tourist attractions using the local ride hailing service. The apartment was within a multi-unit, gated complex with onsite security and very well maintained common areas. It was beautifully appointed, with comfortable beds, spotless bathrooms,  a convenient kitchen with all the essential amenities and efficient air conditioning in the living room and both bedrooms.…" },
    { name: "Guest", place: "San Francisco", rating: 5, month: "Jul 2026", text: "I had a wonderful stay here and would happily book it again. The apartment was spotless, comfortable, and exactly as described. The host was incredibly warm, welcoming, and easy to communicate with, which made the whole experience even better. The location is what really sets this place apart. It's in the Tonca/Caranzalem area, one of the best pockets of Panjim, with fantastic bakeries like Padaria Prazeres nearby, as well as great restaurants like Oyas and Raki.…" },
  ],
  bogmalo: [
    { name: "Jeet", rating: 5, month: "Nov 2026", text: "Had a wonderful stay at Casa Verde! The property is beautifully maintained, clean and thoughtfully designed. The rooms were spacious, comfortable and had all the amenities we needed. The location is convenient, especially with the airport nearby. The hospitality was excellent, and the hosts were very welcoming and helpful throughout our stay. Overall, a lovely experience and definitely a place worth recommending!" },
    { name: "Krishna", rating: 5, month: "Nov 2026", text: "Place was immaculate - brand new construction with top notch appliances. Regular housekeeping kept the place spotless! Place had lots of light, located quite close to Dabolim airport, well connected to South Goa and Panjim (40 minutes drive). The host and the caretaker were very helpful, and agreed to let me check in early. Wonderful experience overall, 100/10 would reccomend!!!!" },
    { name: "Guest", place: "Delhi", rating: 5, month: "Nov 2026", text: "I had a really great stay at Casa Vede. The host was very helpful, friendly, and responsive. The rooms and washroom were clean and tidy. And the property is just 3 kilometers from the airport, which made getting around very easy. Overall, a wonderful experience." },
    { name: "Guest", place: "Mumbai", rating: 5, month: "Nov 2026", text: "Had a wonderful stay! The host was extremely supportive, welcoming, and helpful throughout. The room was quite spacious, clean, and comfortable. The location is also very convenient, just around a 10-minute drive from the airport. Overall, a great experience and definitely a recommended stay for anyone looking for a comfortable and hassle-free experience!" },
    { name: "Pranay", rating: 5, month: "Nov 2026", text: "The hosts helped us with airport pick up as we arrived, accommodating all our needs. The property itself is very beautifully made, and looks even better in the night. All the decor items add a real nice ambience to the property, and all the rooms and common areas are maintained very well. Arul and team were just a call away. And the caretaker on site was really helpful. Amazing Property. We would definitely recommend this property to others." },
    { name: "Aaditya", rating: 5, month: "Nov 2026", text: "We all had a great time at Casa Verde. The property is set in a beautiful open location, very close to the airport. The open breeze in and around the area really added to the experience. Aravind and the team were very responsive and genuinely went out of their way to make sure we were comfortable, checking in on us and sorting anything we needed almost immediately. The apartment was exactly as shown in the photos, spotlessly clean, and very comfortable for our stay. All in all, a great property and we would definitely visit again! Majid" },
  ],
  varca: [
    { name: "Guest", place: "Jaipur", rating: 5, month: "Aug 2026", text: "We had a beautiful stay at Arul’s place in Verca, Goa! The house was exceptionally well-maintained, clean, comfortable, and had everything we needed for a relaxing getaway. Arul was a wonderful and welcoming host who made sure we had a smooth and enjoyable experience throughout our stay. We genuinely enjoyed every moment of our time here and loved the peaceful atmosphere of the property. The attention to cleanliness and maintenance was truly impressive. We would definitely love to come back again and highly recommend this place to anyone looking for a comfortable and memorable stay in Goa. 🌴❤️" },
    { name: "Geetansh", rating: 5, month: "Jul 2026", text: "Had a superb stay at the villa surrounded by peaceful and lush green area. Varca beach nearby. Host is also very responsive and friendly." },
    { name: "Guest", place: "Pune", rating: 5, month: "Jun 2026", text: "We had an amazing stay at Varca! The property was spacious, peaceful, and conveniently located just a short walk from Varca Beach, making it the perfect place to relax. The host is truly a gem—extremely kind, responsive, and always ready to help with anything we needed. Their hospitality made our stay even more comfortable. Since we were traveling with kids, they were kind enough to accommodate a late checkout, which we really appreciated. Overall, it was a wonderful experience, and we felt right at home. I would highly recommend this property to anyone looking for a comfortable and hassle-free stay in Varca. We would definitely love to stay here again!" },
    { name: "Aditya", rating: 5, month: "Jun 2026", text: "Best stay I have ever stayed and very close to Varca beach. And also has a very good restaurant near by - Misha's Hut. Great stay...." },
    { name: "Guest", place: "Coimbatore", rating: 5, month: "Apr 2026", text: "Had a great time here. Aravind was always helpful whenever we need any support from him. Location has lots of good restaurants, we can reach there in just 10mins by walk and within a minute in car or bike. Varca beach available very close to the location. Calm place, clean rooms and bathrooms. Overall an excellent stay." },
    { name: "Guest", place: "Navi Mumbai", rating: 5, month: "Mar 2026", text: "Aravind was super helpful before as well as during our stay. We had absolutely no issues with our stay in Varca. Excellent location, amenities, nearby locations to explore. Would love to visit once again." },
  ],
  majorda: [
    { name: "Venkitaraman", rating: 5, month: "Aug 2026", text: "We have stayed at this place with my family of 8 on August 2026. Even though the villa was old and it was kept neatly maintained. The villa is close to shops & restaurants. The beach access was close to 2kms and its a nice and clean beach (majroda). There are other beaches Colva / Betalbatim we are also near by. Over all it was a good experience. The hosts Arul / Aravind were caring and responsive." },
    { name: "Anish", rating: 5, month: "Dec 2025", text: "the stay was very nice, family loves it. The location was also very peaceful, and good food options near by, would recommend for anyone looking for a peaceful stay near majorda." },
  ],
};

/** Hosting and communication reviews that suit any property. Fills a group below 3. */
export const GENERAL: Testimonial[] = [
  { name: "Roy", rating: 5, month: "Nov 2026", text: "Aravind was extremely helpful and welcoming. He met us on arrival, helped us with our suitcases, showed us grocery shops and advised us on nearby restaurants. He also allowed us a late checkout" },
  { name: "Guest", place: "Ahmedabad", rating: 5, month: "Sep 2026", text: "Had a wonderful stay there. Arul was responsive and proactive in sending all local recommendations, pretty much friendly guy. Property was clean and apt as described." },
  { name: "Shivansh", rating: 5, month: "Aug 2026", text: "Had a really pleasant stay. The place was clean, comfortable, and well-maintained, and the hospitality was genuinely warm. The hosts were polite and helpful throughout. Overall, a lovely experience and I’d be happy to stay here again. Highly recommended!" },
  { name: "Rajath", rating: 5, month: "Jul 2026", text: "We had a wonderful stay! The place was clean, comfortable, and exactly as described. The hosts were very responsive and made the entire experience smooth from check-in to check-out. We really enjoyed our time here and would highly recommend this place to anyone looking for a pleasant stay." },
  { name: "Sagar", rating: 5, month: "Jun 2026", text: "We had a stay for 10 days . The way Arul helped us to find nearby eateries and his recommendations were superb. We enjoyed a lot & would love to come back soon." },
  { name: "Neville", rating: 5, month: "Jun 2026", text: "Aravind and Arul were great hosts. they made our stay comfortable. they were always responsive and helped out wherever required. would recommend this olace" },
];

/**
 * Manual fixes for slugs the keyword match gets wrong, for example
 * `"some-slug": "varca"`, or `"other-slug": "general"` to force the general pool.
 */
export const SLUG_OVERRIDES: Record<string, TestimonialGroupKey | "general"> = {};

const previewTargetWords = 24;
const previewMinWords = 20;
const previewMaxWords = 30;

/**
 * Splits a review into a short preview and the remainder, slicing the original string so the
 * text stays verbatim. Reviews of 30 words or fewer come back whole (`rest` is null). Longer
 * ones are cut at the sentence end nearest word 24 within words 20 to 30, else at word 24.
 * The numbers are sized so the longest preview fits the card's fixed 5-line quote box.
 */
export function splitReviewPreview(text: string): { preview: string; rest: string | null } {
  const words = [...text.matchAll(/\S+/g)];
  if (words.length <= previewMaxWords) return { preview: text, rest: null };

  let cut = previewTargetWords - 1;
  let bestDistance = Infinity;
  for (let index = previewMinWords - 1; index < previewMaxWords; index += 1) {
    if (!/[.!?]["'’)\]]*$/.test(words[index][0])) continue;
    const distance = Math.abs(index + 1 - previewTargetWords);
    if (distance < bestDistance) {
      bestDistance = distance;
      cut = index;
    }
  }

  const end = (words[cut].index ?? 0) + words[cut][0].length;
  return { preview: text.slice(0, end), rest: text.slice(end) };
}
