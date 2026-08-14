// Restaurant identity, locations, and testimonial copy — edit here, not in index.html.
//
// Location/hours/phone are sourced from public listings (siggystemecula.com, Yelp,
// Google search results, 2026) and marked `verified`. Anything not verified should be
// confirmed with the owner before this goes live.

export const RESTAURANT = {
  name: "Siggy's",
  tagline: "Good Food Made FAST",
  heroLocationLabel: "Temecula, California",
};

export const LOCATIONS = [
  {
    id: "temecula",
    label: "Temecula",
    address: "31970 Temecula Parkway, Temecula, CA 92592",
    phone: "(951) 303-9399",
    phoneHref: "+19513039399",
    hours: [
      { days: "Monday – Saturday", time: "6:00 AM – 9:30 PM" },
      { days: "Sunday", time: "7:00 AM – 9:30 PM" },
    ],
    mapQuery: "Siggy's Restaurant, 31970 Temecula Parkway, Temecula, CA 92592",
    verified: true,
    primary: true,
  },
  {
    id: "murrieta",
    label: "Murrieta",
    address: "26820 Jefferson Ave, Murrieta, CA 92562",
    phone: null,
    hours: [
      { days: "Monday – Saturday", time: "6:00 AM – 7:00 PM" },
      { days: "Sunday", time: "7:00 AM – 3:00 PM" },
    ],
    mapQuery: "Siggy's Restaurant, 26820 Jefferson Ave, Murrieta, CA",
    verified: true,
    primary: false,
  },
];

// Demo-only quotes — no real names, ratings, or reviewer identities are implied.
export const TESTIMONIALS = [
  {
    quote: "Portions like your grandmother would serve, in a room that feels like a warm secret.",
    context: "Regular, Temecula counter seat",
  },
  {
    quote: "The pastrami alone is worth the drive. Everything else is why you come back.",
    context: "Sunday breakfast regular",
  },
  {
    quote: "Somehow feels like a special occasion and a Tuesday morning at the same time.",
    context: "First-time visitor",
  },
];
