// General company FAQ — one source for /faq, the homepage teaser, FAQPage
// schema and /llms.txt, so the wording can never drift between them.
//
// RULES
// - Only facts already stated on this site, in the terms, or confirmed by the
//   owner. Tour prices come from `tours` in site.ts — never type them here.
// - No photography prices (they are deliberately off the site).
// - No licence claims here until the owner confirms the Qatar Tourism licence.
// - The first sentence answers the question on its own, because search and AI
//   tools quote that sentence without the rest of the page.
import { site, tours } from "./site";

export const faqUpdated = { iso: "2026-12-16", label: "16 December 2026" };

const tour = (slug: string) => {
  const t = tours.find((x) => x.slug === slug);
  if (!t) throw new Error(`faq.ts: unknown tour "${slug}"`);
  return t;
};
const rate = (slug: string, label: string) => {
  const r = tour(slug).rates.find((x) => x.label === label);
  if (!r) throw new Error(`faq.ts: no rate "${label}" on "${slug}"`);
  return r.price;
};
const from = (slug: string) => `QAR ${tour(slug).from}`;

export interface Faq {
  id: string;
  q: string;
  a: string;
  links?: { label: string; href: string }[];
}
export interface FaqGroup { id: string; title: string; items: Faq[]; }

export const faqGroups: FaqGroup[] = [
  {
    id: "about",
    title: "About Clear Touch",
    items: [
      {
        id: "what-is-clear-touch",
        q: "What is Clear Touch Tourism & Services?",
        a: "Clear Touch Tourism & Services is a tour operator and photography and video studio based in Doha, Qatar. We run desert safaris, Doha city tours, dhow cruises and Banana Island day trips, and we photograph and film events, weddings, portraits and brands. You can book a tour, a shoot, or both with one team.",
        links: [{ label: "About us", href: "/about" }],
      },
      {
        id: "where-do-you-work",
        q: "Where is Clear Touch based, and which areas do you cover?",
        a: "We are based in Doha and work across Qatar. Tours run in Doha, the southern desert and Inland Sea, Doha Bay and Banana Island, and our photographers travel to your location anywhere in the country.",
      },
      {
        id: "how-to-contact",
        q: "How do I contact Clear Touch?",
        a: `WhatsApp is the fastest way: message ${site.phone}, any time of day. You can also call ${site.phone} or ${site.phone2}, or email ${site.email}.`,
        links: [{ label: "Contact page", href: "/contact" }],
      },
      {
        id: "languages",
        q: "Do your guides speak English?",
        a: "Yes, our tours are guided in English. If you would like another language, ask before you book and we will tell you whether a guide is available on your date.",
      },
    ],
  },
  {
    id: "tours",
    title: "Tours and prices",
    items: [
      {
        id: "which-tours",
        q: "What tours does Clear Touch offer in Qatar?",
        a: "We run four main tours: a desert safari to the Inland Sea, a Doha city tour, a traditional dhow cruise on Doha Bay, and a day escape to Banana Island. We also build private itineraries around your dates and interests.",
        links: [{ label: "Compare all tours", href: "/tours#compare" }],
      },
      {
        id: "tour-prices",
        q: "How much do tours in Doha cost?",
        a: `Our prices per adult start at ${from("dhow-cruise")} for a sunset dhow cruise, ${from("doha-city-tour")} for a shared Doha city tour, ${from("desert-safari")} for a shared desert safari and ${from("banana-island")} for a Banana Island day escape. Children pay less on all four.`,
        links: [{ label: "Compare all tours", href: "/tours#compare" }],
      },
      {
        id: "private-tours",
        q: "Can I book a private tour?",
        a: `Yes. A private 4x4 desert safari is ${rate("desert-safari", "Private 4x4")} and a private Doha city tour is ${rate("doha-city-tour", "Private vehicle & guide")}, each for up to 6 guests. A private dhow charter is ${rate("dhow-cruise", "Private dhow charter")} for up to 20 guests. On a private city tour you can change the stops.`,
      },
      {
        id: "hotel-pickup",
        q: "Is hotel pickup included?",
        a: "Hotel pickup and drop-off in Doha are included on the desert safari and the Doha city tour. On the dhow cruise, transfers are an optional extra, and you board at the Corniche. For Banana Island, we confirm your transfer arrangements in writing when you book.",
      },
      {
        id: "best-time",
        q: "When is the best time of year to visit Qatar for a tour?",
        a: "October to April is the best time for outdoor tours in Qatar. From June to September, desert afternoons regularly pass 40°C, so we start later in the day or suggest cruises and indoor stops instead.",
      },
      {
        id: "children",
        q: "Are your tours suitable for children?",
        a: "Yes, children are welcome on our tours and pay a reduced price. Under-fives sail free on the dhow cruise and under-threes go free to Banana Island. Every child must be with a parent or guardian, and we can take a gentler desert route without dune bashing.",
      },
      {
        id: "who-should-avoid",
        q: "Who should not go dune bashing?",
        a: "Dune bashing is not advised if you are pregnant or have a back, neck or heart condition. Tell us when you book and we will plan a gentler desert route to the Inland Sea instead.",
        links: [{ label: "Desert safari details", href: "/tours/desert-safari" }],
      },
      {
        id: "layover",
        q: "Can I take a Doha tour during a layover?",
        a: "Yes, if your layover is long enough. The Doha city tour takes about 5 hours, plus airport transfers and the time you need for immigration and check-in. Send us your flight times and we will plan around them. Check that you are allowed to enter Qatar before you book.",
        links: [{ label: "Doha city tour", href: "/tours/doha-city-tour" }],
      },
      {
        id: "what-to-wear",
        q: "What should I wear on a tour in Qatar?",
        a: "Wear light, loose clothes that cover your shoulders and knees at cultural and religious sites. Visitors are not expected to wear an abaya. Bring comfortable shoes, sunscreen and a hat, and a light jacket for the desert in the evening from November to March.",
      },
    ],
  },
  {
    id: "booking",
    title: "Booking, payment and changes",
    items: [
      {
        id: "how-to-book",
        q: "How do I book with Clear Touch?",
        a: "Choose a date and time with the Book Now button on this website, or send us your dates and number of guests on WhatsApp. Your booking is confirmed once we send you a written confirmation with the service, date, time and price.",
      },
      {
        id: "how-far-ahead",
        q: "How far in advance should I book?",
        a: "A day or two ahead is usually enough for a dhow cruise, but book earlier from October to April and around public holidays, when places fill quickly. For weddings, events and large groups, contact us as soon as you have a date.",
      },
      {
        id: "payment",
        q: "How do I pay, and is a deposit needed?",
        a: "Prices are in Qatari riyals (QAR), and you can pay by cash or bank transfer. Some bookings need a deposit to hold the date, with the balance due before or on the day. We confirm the exact amount and payment method in writing before you pay anything.",
      },
      {
        id: "cancellation",
        q: "What is your cancellation policy?",
        a: "Cancellation terms depend on the service and are written in your booking confirmation. Tell us as early as you can and we will do our best to move your booking. Money already paid for you to a resort, boat operator or venue may be non-refundable.",
        links: [{ label: "Full terms", href: "/terms-of-service" }],
      },
      {
        id: "bad-weather",
        q: "What happens if you cancel because of bad weather?",
        a: "If we have to cancel for weather, sea or safety reasons, we offer you a new date, a similar experience, or a refund of what you paid for the affected part, whichever works for you.",
        links: [{ label: "Full terms", href: "/terms-of-service" }],
      },
      {
        id: "groups",
        q: "Do you arrange tours and events for large groups and companies?",
        a: "Yes. We arrange private tours, transfers, and photo and video coverage for families, companies and visiting groups. Send us the date, the number of guests and what you would like to do, and we will send you a quote.",
      },
    ],
  },
  {
    id: "photography",
    title: "Photography and video",
    items: [
      {
        id: "what-do-you-shoot",
        q: "What kinds of photography and video do you do in Doha?",
        a: "We photograph and film weddings, birthdays, maternity, couples, families, portraits, corporate events, brands and travel in Doha and across Qatar. Sessions can be outdoors or in a studio. Drone coverage and a makeup artist are available on request.",
        links: [{ label: "See our portfolio", href: "/portfolio" }],
      },
      {
        id: "photo-cost",
        q: "How much does a photoshoot cost?",
        a: "We quote each shoot, because the price depends on the location, the length of the session, and how many edited photos and videos you need. Send us your date and idea on WhatsApp and we will reply with a written price.",
        links: [{ label: "Photography services", href: "/photography" }],
      },
      {
        id: "photographer-on-tour",
        q: "Can a photographer join my tour?",
        a: "Yes. One of our photographers can join your desert safari, city tour, dhow cruise or Banana Island day, including for a surprise proposal. Ask when you book so we can plan the timing and add it to your quote.",
      },
      {
        id: "photo-delivery",
        q: "When and how will I receive my photos?",
        a: "Your edited photos and video are delivered digitally, usually within a few days. The exact delivery time is written in your booking confirmation.",
      },
      {
        id: "raw-files",
        q: "Do you give clients the raw, unedited photos?",
        a: "No, we deliver only the final edited photos and video. You can order extra edited photos, charged per photo. We keep the unedited files for 3 months after your session and then delete them permanently, so order any extras within that time.",
        links: [{ label: "Photography terms", href: "/terms-of-service#photography" }],
      },
      {
        id: "portfolio-use",
        q: "Will you post my photos online?",
        a: "Only if you agree. We ask before we show any of your photos or video in our portfolio or on social media, and if you say no, we do not use them.",
      },
    ],
  },
  {
    id: "travel",
    title: "Visas and airport transfers",
    items: [
      {
        id: "visa",
        q: "Can you help me get a Qatar tourist visa?",
        a: "Yes, we can prepare and submit a Qatar tourist visa application for you. The Qatari authorities make the decision, so we cannot guarantee approval, and service fees for completed work are not refunded if an application is refused. Contact us for the current requirements and price.",
        links: [{ label: "Ask about a visa", href: "/contact" }],
      },
      {
        id: "airport-transfer",
        q: "Do you offer airport transfers in Doha?",
        a: "Yes. We arrange private transfers and group vans to and from Hamad International Airport, 24 hours a day. Send us your flight number, hotel and number of passengers and we will confirm the price.",
        links: [{ label: "Request a transfer", href: "/contact" }],
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);

const homeIds = ["what-is-clear-touch", "tour-prices", "hotel-pickup", "how-to-book", "photographer-on-tour"];
export const homeFaqs = homeIds.map((id) => {
  const f = allFaqs.find((x) => x.id === id);
  if (!f) throw new Error(`faq.ts: unknown home FAQ "${id}"`);
  return f;
});
