import React from "react";
import { PHONE, PHONE_D, WA, MAPS_URL, MAP_EMBED, ADDRESS_LINE, HOURS_D, AREAS } from "../config.js";
import { ServicePage, GuidePage } from "../components/Layouts.jsx";
import { Crumbs, FaqBlock } from "../components/Blocks.jsx";
import { CORE_FAQS } from "../data/core.js";
import { PAGE_TREATMENT } from "../data/servicePages.jsx";
import { ServiceSections } from "../components/BannerSections.jsx";
import { NEW_AREAS } from "../data/newAreas.js";

const F = CORE_FAQS;
const treated = (k) => { const x = PAGE_TREATMENT[k]; return x ? { hero: x.hero, formOptions: x.formOptions, extraAfterHero: <ServiceSections config={x.sections} />, hideLegacyBelow: true } : {}; };
const base = (name) => ({ crumbItems: [["Home", ""], ["What We Buy", "what-we-buy"], [name, null]] });

export function CashForGoldPage() {
  return <ServicePage {...base("Cash for Gold")} {...treated("cash-for-gold")} faqPrefix="cfg"
    h1="Cash for Gold in Greater Noida West — Transparent Evaluation, Instant Payment"
    intro="Cash for gold with the evaluation done in front of you: German XRF Karatmeter purity on screen, counter weighing, the day's live rate, and payment in the same visit at our Gaur City Centre store."
    bullets={["All gold jewellery and ornaments","Broken chains, single earrings and damaged pieces","Old and inherited gold, with or without bill","Scrap gold and loose gold pieces"]}
    detailH2="How Cash for Gold Works at Samridhi Gold Buyers"
    paras={["'Cash for gold' should mean exactly what it says: you bring gold, it is valued honestly, and you leave with money. At our Gaur City Centre store, purity is tested on the German XRF Karatmeter in front of you, weight is taken at the counter, and the day's live market rate is applied with the calculation shown line by line.","Testing and valuation are free, with no obligation to sell. If you accept, payment is instant by cash, NEFT or RTGS with a proper invoice."]}
    faqs={[F[1], F[2], F[3], F[4]]} />;
}

export function GoldCoinBuyerPage() {
  return <ServicePage {...base("Gold Coin Buyer")} faqPrefix="gcb"
    h1="Gold Coin Buyer in Greater Noida West"
    intro="Sell gold coins and bars in Greater Noida West — bank, investment, temple and commemorative coins valued by tested purity, weight and the live rate at Gaur City Centre."
    bullets={["Bank and investment gold coins","Temple and commemorative coins","Gold bars and biscuits","Sealed or loose — bill helps but is not compulsory"]}
    detailH2="How Gold Coins Are Valued"
    paras={["Coins are valued by <strong>weight × tested purity × the live gold rate</strong>. Sealed packing and bills help, but loose coins are accepted after a free XRF purity test in front of you.","Plated coins have negligible precious-metal content — we will test free and tell you honestly what a coin is."]}
    faqs={[[ "Do you buy coins without the original bill or packing?", "Yes. Loose coins and bars are accepted after a free XRF purity test."], F[4], F[9], F[0]]} />;
}

export function SilverBuyerPage() {
  return <ServicePage {...base("Silver Buyer")} {...treated("sell-silver")} faqPrefix="sb"
    h1="Silver Buyer in Greater Noida West"
    intro="Sell silver jewellery, utensils, pooja articles and coins in Greater Noida West — weighed and tested in front of you, valued at the live silver rate, paid instantly."
    bullets={["Silver jewellery — payal, bichhiya, chains and rings","Silver utensils and pooja sets","Silver coins and articles","Tarnished silver — condition does not matter"]}
    detailH2="How Your Silver Is Valued"
    paras={["Silver is valued by <strong>weight × purity × the live silver rate</strong>. Tarnish does not reduce metal value — you are paid for pure silver content."]}
    faqs={[["Does tarnished silver fetch less?", "No. Tarnish is only surface oxidation; the silver content is unchanged."], F[4], F[9], F[0]]} />;
}

export function DiamondBuyerPage() {
  return <ServicePage {...base("Diamond Buyer")} {...treated("sell-diamonds")} faqPrefix="db"
    h1="Diamond Buyer in Greater Noida West"
    intro="Sell diamond rings, solitaires and diamond jewellery in Greater Noida West — trained-valuer assessment of cut, colour, clarity and carat, gold setting valued separately."
    bullets={["Diamond rings and solitaires","Diamond pendants, earrings and sets","Certified or uncertified diamonds","Gold setting paid separately"]}
    detailH2="How Diamonds Are Valued"
    paras={["Each diamond is assessed for cut, colour, clarity and carat, and the gold setting is valued separately by tested purity and weight. Both parts are included in your offer, explained before you decide."]}
    faqs={[["Do I need a certificate to sell my diamond?", "No. A certificate helps, but uncertified diamonds can be evaluated and graded for you."], F[0], F[4], F[9]]} />;
}

export function SellGoldNearMePage() {
  return <GuidePage crumbItems={[["Home", ""], ["Sell Gold Near Me", null]]} eyebrow="Sell Gold Near Me"
    h1="Sell Gold Near Me in Greater Noida West"
    intro="Searching 'sell gold near me'? Our Gaur City Centre store at Gaur Chowk is minutes from Gaur City 1 & 2, Noida Extension, Crossing Republik and Noida's western sectors — with free XRF testing and instant payment."
    faqPrefix="sgnm" faqs={[F[9], F[1], F[4], F[5]]}
    sections={[
      { h2: "Near You, and Transparent", paras: ["Proximity is convenient; transparency is profitable. We test purity on a German XRF Karatmeter in front of you, weigh at the counter, apply the day's live rate and show the full calculation — then you decide. See our <a href=\"/gold-buyer-near-me\">gold buyer near me guide</a> for the 5-point check."] },
      { h2: "What You Can Sell", bullets: ["Gold jewellery — old, broken or inherited","Silver jewellery, utensils and coins","Diamond jewellery and solitaires","Pledged gold — release assistance available"] },
    ]}
    related={[["/gold-buyer-near-me", "Gold Buyer Near Me", "How to choose the right nearby buyer."], ["/cash-for-gold", "Cash for Gold", "Transparent evaluation, instant payment."], ["/our-locations", "Areas We Serve", "Find your area and how to reach us."]]}
    showAreas />;
}

export function SellInheritedGoldPage() {
  return <ServicePage {...base("Sell Inherited Gold")} faqPrefix="inh"
    h1="Sell Inherited Gold Jewellery in Greater Noida West"
    intro="Inherited gold, often without a bill or hallmark, is valued by tested purity and weight at our Gaur City Centre store — respectfully, privately, and with full documentation."
    bullets={["Inherited necklaces, bangles and sets","Old family gold without bill or hallmark","Part of a set — sell only what you choose","ID required; PAN for ₹2 lakh and above"]}
    detailH2="Selling Inherited Gold, Step by Step"
    paras={["Age does not reduce gold's metal value — purity and weight decide. Bring the pieces and one photo ID; we test free on the XRF Karatmeter, explain the valuation, and pay instantly if you accept. Read our <a href=\"/blog-sell-inherited-gold-jewellery\">inherited gold guide</a> for documents and family considerations."]}
    faqs={[F[2], F[0], F[9], F[4]]} />;
}

export function BestGoldBuyerPage() {
  return <GuidePage {...treated("best-gold-buyer-in-greater-noida-west")} crumbItems={[["Home", ""], ["Best Gold Buyer in Greater Noida West", null]]} eyebrow="Best Gold Buyer"
    h1="Best Gold Buyer in Greater Noida West — How to Judge"
    intro="The best gold buyer is not the loudest advertiser — it is the one who tests purity in front of you, shows weight and live rate, pays instantly with an invoice, and lets you walk away free. Here is how we measure up."
    faqPrefix="best" faqs={[F[9], F[1], F[3], F[4]]}
    sections={[
      { h2: "The 5-Point Test", bullets: ["<strong>XRF testing on screen</strong> — no acid, no scratching, no back room.","<strong>Weighing in front of you</strong> on a certified scale.","<strong>Live market rate</strong> with the calculation shown line by line.","<strong>Instant documented payment</strong> — cash, NEFT or RTGS with invoice.","<strong>No obligation</strong> — free valuation, freedom to compare."] },
      { h2: "Why Sellers Choose Samridhi", paras: ["A dedicated gold-buying store inside Gaur City Centre at Gaur Chowk — safe, public and easy to reach from across Greater Noida West, Noida and Ghaziabad. Open 7 days, " + HOURS_D + "."] },
    ]}
    related={[["/why-choose-us", "Why Choose Us", "Testing, valuation and payment — explained."], ["/gold-buyer-near-me", "Gold Buyer Near Me", "The 5-point check for any buyer."], ["/process", "How It Works", "Four steps, 10–15 minutes."]]} />;
}

export function OldGoldBuyerPage() {
  return <GuidePage {...treated("old-gold-buyer-in-greater-noida-west")} crumbItems={[["Home", ""], ["Old Gold Buyer in Greater Noida West", null]]} eyebrow="Old Gold Buyer"
    h1="Old Gold Buyer in Greater Noida West"
    intro="Old, inherited, broken or out-of-fashion gold is paid by tested purity and weight — never by age or condition — at our Gaur City Centre store."
    faqPrefix="ogb" faqs={[F[2], F[1], F[9], F[4]]}
    sections={[
      { h2: "Old Gold Keeps Its Metal Value", paras: ["A 30-year-old bangle is worth its pure-gold content at today's live rate. Hallmark and bill help, but neither is compulsory — the XRF test reads the metal itself."] },
      { h2: "What We Accept", bullets: ["Old necklaces, bangles, rings and chains","Broken or single pieces","Inherited family sets","Non-hallmarked and without-bill gold (with ID)"] },
    ]}
    related={[["/sell-old-gold", "Sell Old Gold", "Full guide to selling old jewellery."], ["/scrap-gold-buyer", "Scrap Gold Buyer", "Loose and scrap pieces accepted."], ["/gold-purity-testing", "Gold Purity Testing", "Free XRF testing explained."]]} />;
}

export function CashForGoldGNWPage() {
  return <GuidePage {...treated("cash-for-gold-in-greater-noida-west")} crumbItems={[["Home", ""], ["Cash for Gold in Greater Noida West", null]]} eyebrow="Cash for Gold"
    h1="Cash for Gold in Greater Noida West"
    intro="Turn old gold into cash at Gaur City Centre — XRF purity on screen, live-rate valuation, instant payment by cash, NEFT or RTGS."
    faqPrefix="cfgnw" faqs={[F[4], F[1], F[9], F[5]]}
    sections={[{ h2: "Same-Visit Cash, Documented", paras: ["Testing, weighing, valuation and payment all happen in one 10–15 minute visit, with digital KYC and a proper invoice."] }]}
    related={[["/cash-for-gold", "Cash for Gold", "How cash-for-gold evaluation works."], ["/instant-cash-for-gold", "Instant Cash for Gold", "How instant payment works."], ["/sell-gold-in-greater-noida-west", "Sell Gold in Greater Noida West", "Our home area page."]]} />;
}

export function SellGoldJewelleryGNWPage() {
  return <GuidePage {...treated("sell-gold-jewellery-in-greater-noida-west")} crumbItems={[["Home", ""], ["Sell Gold Jewellery in Greater Noida West", null]]} eyebrow="Sell Gold Jewellery"
    h1="Sell Gold Jewellery in Greater Noida West"
    intro="Necklaces, bangles, rings, chains and sets — sold by tested purity and weight at the live rate, with zero damage during testing."
    faqPrefix="sgj" faqs={[F[1], F[2], F[3], F[4]]}
    sections={[{ h2: "Every Piece, Valued Openly", paras: ["Stones are not gold and are explained separately; set diamonds are evaluated and included. You see purity, weight and rate before deciding."] }]}
    related={[["/sell-gold", "Cash Against Gold", "Sell gold outright, no loan."], ["/sell-old-gold", "Sell Old Gold", "Old jewellery guide."], ["/gold-valuation", "Free Gold Valuation", "Know the number first."]]} />;
}

export function LocationsPage() {
  const all = [...AREAS, ...NEW_AREAS.map((a) => [a.slug, a.name])];
  return (
    <>
      <section className="sec">
        <div className="ctr">
          <Crumbs items={[["Home", ""], ["Our Locations", null]]} />
          <div className="eyebrow">Our Locations</div>
          <h1 className="sec-title">One Store in Gaur City Centre — Areas We Serve</h1>
          <p className="sec-desc">Samridhi Gold Buyers has a single store at {ADDRESS_LINE}. The areas below are areas we serve, not separate branches — customers travel to us for free XRF testing, live-rate valuation and instant payment. Open 7 days, {HOURS_D}.</p>
          <div style={{ textAlign: "center", marginBottom: "8px" }}>
            <a className="btn-gold" href={`tel:${PHONE}`}>📞 Call {PHONE_D}</a>{" "}
            <a className="btn-outline" href={MAPS_URL} target="_blank" rel="noreferrer">📍 Get Directions</a>
          </div>
          <div className="map-box" style={{ marginTop: "26px" }}>
            <iframe title="Samridhi Gold Buyers location — Gaur City Centre, Greater Noida West" src={MAP_EMBED} loading="lazy"
              style={{ border: 0, width: "100%", height: "100%", minHeight: "360px" }} allowFullScreen referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </section>
      <section className="sec sec-gold-bg">
        <div className="ctr">
          <div className="eyebrow">Areas We Serve</div>
          <h2 className="sec-title">Gold Buyer for Your Area</h2>
          <div className="buy-cards">
            {all.map(([u, n]) => (
              <div className="buy-card" key={u}>
                <div className="buy-card-icon">📍</div>
                <div><h3>{n}</h3><p>Customers from {n} visit our Gaur City Centre store — free testing, instant payment.</p><a href={"/" + u}>View details →</a></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow">FAQs</div>
          <h2 className="sec-title">Visiting Our Store</h2>
          <FaqBlock faqs={[F[8], F[9], F[5], F[0]]} prefix="loc" />
        </div>
      </section>
    </>
  );
}
