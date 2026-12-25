import React from "react"; import KnowBeforeYouSell from "../components/KnowBeforeYouSell.jsx"; import CallbackSection from "../components/CallbackSection.jsx"; import FaqSection from "../components/FaqSection.jsx"; import StatsStrip from "../components/StatsStrip.jsx"; import GoldRateToday from "../components/GoldRateToday.jsx";
import { PHONE, PHONE_D, WA, EMAIL, HOURS_D, MAPS_URL, IMG, AREAS, MAP_EMBED, ADDRESS_LINE } from "../config.js";
import { SkeletonImg, GoldCalculator } from "../components/Blocks.jsx";
import HomeCarousel from "../components/HomeCarousel.jsx";
import GoldPurityChart from "../components/GoldPurityChart.jsx";
import { ALL_BLOGS as BLOGS } from "../data/core.js";

const FEATURES6 = [
  ["🔬", "German Karat Meter Testing"],
  ["🧮", "Free Gold Valuation"],
  ["🏷️", "Transparent Pricing"],
  ["🛡️", "Non-Destructive Testing"],
  ["📅", "Open All 7 Days"],
  ["✓", "No Obligation to Sell"],
];


const BUY6 = [
  ["/images/item-necklace.webp", "Gold Jewellery", "Necklaces, bangles, rings, chains, earrings and sets — in any condition, old or new.", "/cash-for-gold", "Cash for Gold →"],
  ["/images/item-silver-band.webp", "Silver Jewellery & Articles", "Silver jewellery, utensils, pooja articles and other silver items, valued by weight and purity.", "/sell-silver", "Cash for Silver →"],
  ["/images/menu-diamond.webp", "Diamond Jewellery", "Diamond rings, solitaires, pendants and sets. Diamonds are assessed alongside the gold or platinum setting.", "/sell-diamonds", "Cash for Diamond →"],
  ["/images/item-coins.webp", "Gold & Silver Coins", "Bank, investment, temple and commemorative coins and bars, valued by weight and purity.", "/sell-coins", "Sell Gold & Silver Coins →"],
  ["/images/item-broken.webp", "Broken or Damaged Gold", "Broken chains, single earrings, dented bangles — condition does not matter, the metal does.", "/sell-broken-gold", "Sell Broken Gold Jewellery →"],
  ["/images/hero-slide-pledged.webp", "Pledged Gold Release Assistance", "Gold pledged against a loan? We help you settle, release it and keep the difference.", "/release-pledged-gold", "Release Pledged Gold →"],
];

const GALLERY4 = [
  ["/images/item-necklace.webp", "Gold Jewellery — Illustrative"],
  ["/images/item-silver-band.webp", "Silver Articles — Illustrative"],
  ["/images/menu-diamond.webp", "Diamond Jewellery — Illustrative"],
  ["/images/item-coins.webp", "Coins We Buy — Illustrative"],
];
const fmtDate = (d) => {
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }).toUpperCase();
};

export default function HomePage() {
  const latestBlogs = [...BLOGS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4);
  return (
    <>
      {/* TOP BANNER — user image, working quote form overlay; feature strip is baked into banner, old feat-band removed to avoid duplication */}
      <HomeCarousel />

      {/* STATS STRIP */}

      {/* WHAT WE BUY */}
      <section className="sec" style={{ paddingTop: "10px" }}>
        <div className="ctr">
          <div className="eyebrow">What We Buy</div>
          <h2 className="sec-title">We Buy Gold, Silver, Diamonds &amp; Coins</h2>
          <div className="buy-cards cols-3">
            {BUY6.map(([img, t, d, u, link], i) => (
              <div className="buy-card stack" key={i}>
<div className="bc-media"><img src={img} alt={t + " – Samridhi Gold Buyers, Greater Noida West"} style={{width:"100%", height:"100%", objectFit:"cover", display:"block"}} /></div>                <div className="bc-body"><h3>{t}</h3><p>{d}</p><a href={u}>{link}</a></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsStrip />

      {/* GOLD PURITY CHART (replaced Watch section 2026-12-25) */}
      <GoldPurityChart />

      {/* ABOUT */}
      <section className="sec sec-dark" id="about">
        <div className="ctr">
          <div className="eyebrow">About Us</div>
          <h2 className="sec-title">About Samridhi Gold Buyers</h2>
          <div className="sell-now-wrap" style={{ marginTop: "28px" }}>
            <div className="img-box">
<SkeletonImg className="skel-fill" src="/images/item-xrf.webp" alt="Gold valuation using German Karat Meter at Samridhi Gold Buyers in Gaur City Centre, Greater Noida West" width="500" height="375" />            </div>
            <div>
              <p style={{ fontSize: "15px", color: "var(--body)", lineHeight: "1.8" }}>
                <strong>Sona Do, Paisa Lo.</strong> Samridhi Gold Buyers is a trusted gold, silver and diamond buyer at Gaur City Centre, Gaur Chowk, Greater Noida West. We help you turn unused jewellery, coins and articles into money — with professional purity testing, a transparent valuation explained in front of you, and convenient payment in the same visit.
              </p>
              <ul className="hero-checks about-checks" style={{ marginTop: "20px" }}>
                <span><i>✓</i> German Karat Meter (XRF) purity testing — non-destructive</span>
                <span><i>✓</i> Valuation calculated and explained in front of you</span>
                <span><i>✓</i> Free testing and valuation, with no obligation to sell</span>
                <span><i>✓</i> Convenient payment by cash, NEFT or RTGS</span>
                <span><i>✓</i> A customer-first approach at a real, visitable Greater Noida West store</span>
              </ul>
              <div style={{ marginTop: "26px" }}>
                <a className="btn-outline" href="/about">Learn More About Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GOLD VALUE CALCULATOR */}
      <section className="sec" id="calculator">
        <div className="ctr">
          <div className="eyebrow">Gold Value Calculator</div>
          <h2 className="sec-title">Estimate the Value of Your Gold</h2>
          <p className="sec-desc">Enter your jewellery's weight, purity and today's pure-gold buying rate (ask us for today's rate) to estimate its value.</p>
          <GoldCalculator />
        </div>
      </section>

      {/* GOLD RATE TODAY */}
      <GoldRateToday />

      {/* AREAS WE SERVE */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow">Areas We Serve</div>
          <h2 className="sec-title">One Store in Gaur City Centre — Serving Greater Noida West</h2>
          <p className="sec-desc" style={{ maxWidth: "760px" }}>
            Samridhi Gold Buyers has a <strong>single physical store</strong> — in Gaur City Centre, Gaur Chowk. The areas below are <strong>areas we serve, not separate branches</strong>: customers travel from across Greater Noida West, Noida and Ghaziabad to our one store for German Karat Meter testing, a transparent valuation and convenient payment.
          </p>
          <div className="chip-list" style={{ justifyContent: "flex-start", marginTop: "26px" }}>
            {AREAS.slice(0, 13).map(([u, n]) => (
              <a className="chip chip-link" key={u} href={"/" + u}>{n}</a>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow">Gallery</div>
          <h2 className="sec-title">A Look at What We Value</h2>
          <div className="gallery-grid cols-4">
            {GALLERY4.map(([src, cap], i) => (
              <figure className="gallery-item" key={i}>
<div className="g-img"><img src={src} alt={cap + " – Samridhi Gold Buyers, Gaur City Centre, Greater Noida West"} style={{width:"100%", height:"100%", objectFit:"cover", display:"block"}} /></div>                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div style={{ marginTop: "28px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a className="btn-outline" href="/gallery">View the Full Gallery</a>
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}<KnowBeforeYouSell />{/* FIND OUR SHOP */}
      <section className="sec sec-dark">
        <div className="ctr">
          <div className="eyebrow">Find Our Shop</div>
          <h2 className="sec-title">Samridhi Gold Buyers — Gaur City Centre</h2>
          <div className="location-wrap" style={{ marginTop: "28px" }}>
            <div className="loc-info">
              <div className="loc-rows">
                <div className="loc-row"><strong>Address</strong><span>{ADDRESS_LINE}</span></div>
                <div className="loc-row"><strong>Hours</strong><span>Monday to Sunday — {HOURS_D} (Open All 7 Days)</span></div>
                <div className="loc-row"><strong>Phone</strong><span><a href={`tel:${PHONE}`}>{PHONE_D}</a></span></div>
                <div className="loc-row"><strong>Email</strong><span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></span></div>
                <div className="loc-row"><strong>Landmark</strong><span>Gaur Chowk (Char Murti), next to Gaur City Mall</span></div>
              </div>
              <div className="loc-btns">
                <a className="btn-gold" href={`tel:${PHONE}`}>Call</a>
                <a className="btn-maroon-solid" href={WA} target="_blank" rel="noreferrer">WhatsApp</a>
                <a className="btn-outline" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
              </div>
            </div>
            <div>
             <iframe
  src={MAP_EMBED}
  width="100%"
  height="390"
  style={{
    border: "1px solid #dfc69d",
    borderRadius: "15px",
    display: "block"
  }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
  title="Samridhi Gold Buyers — Gaur City Centre, Greater Noida West Google Maps"
/>
              <p className="film-note" style={{ textAlign: "left" }}>Tap the map or "Get Directions" to open our location in Google Maps and navigate to the branch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="sec">
        <div className="ctr">
          <div className="eyebrow">From Our Blog</div>
          <h2 className="sec-title">Latest Articles</h2>
          <div className="blog-grid cols-4">
            {latestBlogs.map((b) => (
              <a className="blog-card" href={"/" + b.slug} key={b.slug}>
                <SkeletonImg className="blog-thumb" src={b.img} alt={b.h1} />
                <div className="blog-cat">{fmtDate(b.date)} · {b.cat}</div>
                <h3>{b.h1}</h3>
                <p>{b.desc}</p>
                <span className="read-more">Read More →</span>
              </a>
            ))}
          </div>
          <div style={{ marginTop: "28px", display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center" }}>
            <a className="btn-outline" href="/blog">View All Blogs</a>
            <span style={{ fontSize: "13.5px", color: "var(--muted)" }}>
              Also on the blog: {[...BLOGS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(4, 7).map((b, i) => (
                <React.Fragment key={b.slug}>{i > 0 ? " · " : ""}<a href={"/" + b.slug}>{b.h1}</a></React.Fragment>
              ))}
            </span>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <FaqSection />

      {/* CALLBACK / ENQUIRY FORM */}
      <CallbackSection />
    </>
  );
}
