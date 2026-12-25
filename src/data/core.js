import { NEW_BLOGS } from "./newBlogs.js";
import { HOURS_D, STREET, CITY } from "../config.js";

// CORE_FAQS from v2 build.py — answers may contain inline HTML (rendered as-is).
export const CORE_FAQS = [
  ["What ID proof is required for selling gold?",
   "Any one valid government photo ID — Aadhaar Card, Voter ID, Driving Licence or Passport. A PAN card is required for transactions of ₹2 lakh and above, as per regulations."],
  ["Will my jewellery get damaged during testing?",
   "No. We use XRF Karatmeter technology — a completely non-destructive test. There is no acid, no scratching and no melting; your jewellery stays exactly as you brought it."],
  ["Can I sell gold without a hallmark or a purchase bill?",
   "Yes. We accept gold with or without a hallmark and with or without the original bill. The value is decided by the actual purity shown in the XRF test, in front of you."],
  ["How is the price of my gold calculated?",
   "Your payout = net weight of pure gold × today's live market rate. Purity from the XRF test converts your item's weight into pure-gold weight — for example, 22K gold is 91.6% pure. The full calculation is shown to you before you decide."],
  ["How and when do I get paid?",
   "Instantly, in the same visit — by cash, NEFT or RTGS, whichever you prefer. Payment is made as soon as you accept our offer, and you receive a proper invoice."],
  ["How long does the whole process take?",
   "Usually 10–15 minutes: free XRF testing, weighing, valuation and payment, all at our Gaur City Centre counter."],
  ["Do you buy silver, diamonds and coins too?",
   "Yes — silver jewellery, utensils and coins, diamond jewellery (solitaires and set jewellery), and gold and silver coins, all valued with the same transparent process."],
  ["Can you release my pledged gold from a bank or finance company?",
   "Yes. If your gold is pledged against a loan, we can help you release it and buy it from you — you settle the loan amount and keep the difference. Call us with your loan details and we'll explain the exact steps."],
  ["What are your store timings?",
   `We are open 7 days a week, including Sundays and most holidays, from ${HOURS_D}, at ${STREET}, ${CITY}.`],
  ["Is there any charge for valuation?",
   "No. Testing and valuation are completely free, and there is no obligation to sell. If our offer doesn't suit you, you simply take your jewellery back."],
];

export const HOME_FAQS = CORE_FAQS.slice(0, 6);

// Blog posts — content preserved from v2 (BLOGS in build.py), clean slugs.
export const BLOGS = [
  {
    slug: "blog-why-gold-prices-are-high", img: "/images/blog-1.webp", cat: "Gold Buying Tips",
    date: "2026-10-12", read: "4 min read",
    title: "Why Gold Prices Are at an All-Time High | Samridhi Gold Buyers Blog",
    h1: "Why Gold Prices Are at an All-Time High",
    desc: "What's driving gold rates to record levels — central-bank buying, currency moves and safe-haven demand — and what it means if you hold old jewellery.",
    paras: [
      "Gold has been trading near record levels, driven by steady central-bank buying around the world, demand for safe-haven assets during uncertain times, and currency movements that push the rupee price of gold higher even when the dollar price pauses.",
      "## What this means if you're holding old gold",
      "Jewellery purchased five, ten or fifteen years ago was likely bought at a fraction of today's rate. A 22K chain sitting unused in a locker may today be worth several times its purchase price in pure metal value alone — before you count that you no longer wear it.",
      "## How to check if it's the right time for you",
      "There is no universal right answer — it depends on whether you need the money, whether the piece has sentimental value, and what you plan to do with the proceeds. What you can do, free, is find out the real number: bring the piece in for an XRF test, see its exact purity and today's valuation, and then decide with facts instead of guesses.",
      "Get a free valuation at our Gaur City Centre store — no obligation to sell.",
    ],
  },
  {
    slug: "blog-questions-before-selling-gold", img: "/images/blog-2.webp", cat: "Selling Guide",
    date: "2026-10-20", read: "5 min read",
    title: "Top Questions to Ask Before Selling Your Gold | Samridhi Gold Buyers Blog",
    h1: "Top Questions to Ask Before Selling Your Gold Jewellery",
    desc: "Purity testing method, deductions, ID requirements, payment mode — the exact questions to ask any gold buyer before you hand over your jewellery.",
    paras: [
      "Selling gold is a one-time decision for most families, and the difference between a careful and a careless sale can be thousands of rupees. Ask every buyer these questions — including us.",
      "## 1. How will you test the purity?",
      "The right answer is XRF Karatmeter testing, done in front of you, with the result on a screen. Acid and touchstone tests scratch your jewellery and only estimate purity. If a buyer wants to 'send it inside' for testing, walk away.",
      "## 2. What deductions will you make?",
      "Ask for every deduction by name — stones, wastage, melting, service charge — and the amount for each, before you agree. At Samridhi, the calculation is weight × tested purity × live rate, shown to you line by line.",
      "## 3. Which rate are you using?",
      "It should be today's live market rate. Rates change daily; a buyer quoting 'yesterday's lower rate' is keeping the difference.",
      "## 4. What ID do you need, and do I get an invoice?",
      "A genuine buyer will ask for a photo ID (and PAN for ₹2 lakh and above) and will give you a proper invoice. No-ID, no-invoice buyers are a risk you don't need.",
      "## 5. How and when will I be paid?",
      "Instantly, in the same visit, by a mode you choose — cash, NEFT or RTGS. 'Come back tomorrow for payment' is a red flag.",
    ],
  },
  {
    slug: "blog-best-value-selling-gold-greater-noida", img: "/images/blog-3.webp", cat: "Greater Noida Guide",
    date: "2026-10-28", read: "5 min read",
    title: "How to Get the Best Value When Selling Gold in Greater Noida | Samridhi Blog",
    h1: "How to Get the Best Value When Selling Gold in Greater Noida",
    desc: "Practical tips for Greater Noida & Noida Extension sellers: check purity first, compare live rates, avoid hidden deductions and sell with documentation.",
    paras: [
      "Greater Noida and Noida Extension have hundreds of jewellers who will 'buy' your gold — but the offers for the same piece can differ surprisingly. Here's how to make sure you land at the top of that range.",
      "## Know your purity before you negotiate",
      "Everything follows from purity. A hallmark (916 for 22K) is a good start, but an XRF test gives the exact figure. Get tested free at a buyer who shows you the screen — then no one can talk your purity down.",
      "## Compare on the same day, at the live rate",
      "Gold rates move daily. Compare two or three buyers on the same day and ask each which live rate they are using. A ₹50/gram difference is ₹5,000 on 100 grams.",
      "## Watch the deductions, not just the headline rate",
      "A high headline rate with 8–10% 'wastage and melting' deductions can pay you less than a slightly lower rate with no deductions. Always compare the final amount that reaches your hand.",
      "## Bring your ID (and bill, if you have it)",
      "Carry Aadhaar or another photo ID, PAN for larger transactions, and the purchase bill if available. Complete documentation means a smooth, fully invoiced sale — and a record you can keep.",
      "Visit us at Gaur City Centre, Gaur Chowk for a free XRF valuation — then compare. We're confident in the comparison.",
    ],
  },
  {
    slug: "blog-how-gold-price-is-calculated", img: "/images/blog-4.webp", cat: "Selling Guide",
    date: "2026-11-04", read: "4 min read",
    title: "How Is the Price of Your Gold Calculated? | Samridhi Gold Buyers Blog",
    h1: "How Is the Price of Your Gold Calculated?",
    desc: "Weight × purity × live rate — the full formula explained with the BIS purity table and a worked example, so you can verify any buyer's maths yourself.",
    paras: [
      "Every legitimate gold purchase in India uses the same basic formula. Once you know it, you can check any buyer's calculation on your phone.",
      "## The formula",
      "**Payout = item weight × purity % × today's live rate per gram of pure gold.** A 22K piece is 91.6% pure (BIS 916 hallmark), 18K is 75%, and 14K is 58.5%. So a 10 g, 22K chain contains 9.16 g of pure gold — and is paid as 9.16 g at the live rate.",
      "## Where the live rate comes from",
      "The rate follows the international gold price, converted at the day's rupee–dollar rate, plus local market factors. It changes daily — sometimes intraday — which is why honest buyers quote it at the counter.",
      "## What can legitimately reduce the figure",
      "Stones and non-gold parts are not paid as gold (their weight isn't gold), and heavily alloyed or plated items test at lower purity. What should never appear is an unexplained percentage cut. If a buyer can't show you weight, purity and rate separately, the number is not verifiable.",
      'Read our <a href="/gold-rate-today">gold rate page</a> for the full purity table and a worked example — or walk in for a free on-screen valuation.',
    ],
  },
  {
    slug: "blog-documents-needed-to-sell-gold", img: "/images/blog-5.webp", cat: "Selling Guide",
    date: "2026-11-08", read: "3 min read",
    title: "Documents Needed to Sell Gold in India | Samridhi Gold Buyers Blog",
    h1: "Documents Needed to Sell Gold in India",
    desc: "Aadhaar, PAN limit of ₹2 lakh, purchase bill — exactly what documents you need to sell gold, silver or diamonds, and what happens without a bill.",
    paras: [
      "Selling gold is a regulated transaction, and proper documentation protects you as much as it protects the buyer. Here is the complete list — it is shorter than most people expect.",
      "## Always required: one photo ID",
      "Any one government photo ID: Aadhaar Card, Voter ID, Driving Licence or Passport. This is used for the KYC entry on your invoice.",
      "## For transactions of ₹2 lakh and above: PAN card",
      "PAN is mandatory once the transaction crosses the regulatory threshold of ₹2 lakh. If your sale is above this and you don't carry your PAN, the buyer legally cannot complete it.",
      "## Helpful but optional: the purchase bill",
      "A bill can help establish the item's origin, but it is not compulsory. You can sell without a bill — the value is decided by XRF-tested purity and weight, not paperwork.",
      "## Age and ownership",
      'You must be 21 or older and the rightful owner of what you sell. For pledged gold, bring the loan receipt or pawn ticket as well — see our <a href="/release-pledged-gold">pledged gold guide</a>.',
      "That's it. Bring your ID, get a free XRF test at our Gaur City Centre store, and the rest takes about 10–15 minutes.",
    ],
  },
];

const _months={January:"01",February:"02",March:"03",April:"04",May:"05",June:"06",July:"07",August:"08",September:"09",October:"10",November:"11",December:"12"};
const _iso=(d)=>{const m=String(d).match(/(\d+)\s+(\w+)\s+(\d+)/);return m?`${m[3]}-${_months[m[2]]}-${m[1].padStart(2,"0")}`:d;};
export const ALL_BLOGS=[...BLOGS,...NEW_BLOGS.map((b)=>({
 slug:b.slug,img:b.img,cat:b.category,date:_iso(b.date),read:`${b.readMins} min read`,
 title:`${b.title} | Samridhi Gold Buyers Blog`,h1:b.title,desc:b.desc,alt:b.imgAlt,faqs:b.faqs,
 paras:[b.intro,...b.sections.flatMap((s)=>["## "+s.h,...s.paras,...(s.list?["<ul>"+s.list.map((x)=>`<li>${x}</li>`).join("")+"</ul>"]:[])])],
}))];
