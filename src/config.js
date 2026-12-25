// Business facts — SINGLE SOURCE OF TRUTH (ported exactly from v2 build.py).
// Keep identical to the Google Business Profile (name, address, phone).
export const DOMAIN = "https://www.samridhigoldbuyers.com"; // PLURAL — do not change
export const NAME = "Samridhi Gold Buyers";
export const PHONE = "+919953211815";
export const PHONE_D = "+91 99532 11815";
export const WA = "https://wa.me/919953211815";
export const EMAIL = "samridhigoldbuyer@gmail.com"; // singular in the email — keep as-is
export const STREET =
  "Shop No. GF-04, Gaur City Centre, Gaur Chowk, Sector 4, Greater Noida West";
export const CITY = "Greater Noida";
export const REGION = "Uttar Pradesh";
export const PIN = "201318";
export const LAT = 28.605222;
export const LNG = 77.42766;
export const HOURS_D = "10:00 AM – 8:00 PM"; // user-confirmed closing time: 8 PM
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Samridhi+Gold+Buyers+Gaur+City+Centre+Greater+Noida+West";
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d85404.14669650557!2d77.22106880000001!3d28.576972799999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cefa6796a6831%3A0xc542a68808102fd2!2sSAMRIDHI%20GOLD%20BUYERS!5e1!3m2!1sen!2sin!4v1784198898282!5m2!1sen!2sin";
export const GTM = "GTM-KH3G6GMJ";
export const GVERIFY = "WPw-1NsPwcDYOGaOFjZn1_j3Md5vQn9sN_U_K0a9Pfc";
export const LASTMOD = "2026-12-25";
export const TAGLINE = "Sona Do, Paisa Lo";
export const PHONE2 = PHONE;
export const PHONE2_D = PHONE_D;
export const ADDRESS_LINE = `${STREET}, ${CITY}, ${REGION} ${PIN}, India`;

export const IMG = {
  hero: "/images/photo-gold.webp", popup: "/images/photo-gold2.webp",
  about: "/images/gallery1.webp", gold: "/images/photo-gold2.webp",
  silver: "/images/photo-silver.webp", diamond: "/images/photo-diamond.webp",
  coins: "/images/photo-coins.webp", testing: "/images/feat-testing.webp",
  staff: "/images/feat-staff.webp", transparent: "/images/feat-transparent.webp",
  payment: "/images/feat-payment.webp", chart: "/images/gold-rate-chart.webp",
  store: "/images/store-front.webp", logo: "/images/logo.webp",
};

// Clean-URL routes (no .html anywhere).
export const AREAS = [
  ["sell-gold-in-gaur-city", "Gaur City"],
  ["sell-gold-in-greater-noida-west", "Greater Noida West"],
  ["sell-gold-in-noida-extension", "Noida Extension"],
  ["sell-gold-in-greater-noida", "Greater Noida"],
  ["sell-gold-in-noida", "Noida"],
  ["sell-gold-in-crossing-republik", "Crossing Republik"],
  ["sell-gold-in-ghaziabad", "Ghaziabad"],
];

export const SERVICES = [
  ["sell-gold", "Cash Against Gold"],
  ["sell-silver", "Cash For Silver"],
  ["sell-diamonds", "Cash For Diamond"],
  ["sell-coins", "Sell Gold & Silver Coins"],
  ["release-pledged-gold", "Release Pledged Gold"],
  ["gold-rate-today", "Gold Rate Today"],
];

export const POPULAR = [
  ["gold-buyer-near-me", "Gold Buyer Near Me"],
  ["cash-for-gold", "Cash for Gold"],
  ["instant-cash-for-gold", "Instant Cash for Gold"],
  ["sell-old-gold", "Sell Old Gold"],
  ["gold-purity-testing", "Free Gold Purity Testing"],
  ["best-gold-buyer-in-greater-noida-west", "Best Gold Buyer in Greater Noida West"],
  ["where-to-sell-gold", "How & Where to Sell Gold"],
  ["safe-place-to-sell-gold", "Safe Place to Sell Gold"],
];
