import React, { useState } from "react";
import { WA, PHONE, PHONE_D, MAPS_URL, MAP_EMBED, ADDRESS_LINE, HOURS_D } from "../config.js";
import { makeSubmitHandler, EnquiryStatus } from "../lib/enquiry.jsx";
import { FaqBlock } from "../components/Blocks.jsx";

// dl- area-page design, Samridhi facts: ONE store at Gaur City Centre.
const ITEMS = [
  ["/images/item-old.webp", "Old Gold Jewellery", "Chains, rings, bangles and earrings", "/sell-old-gold"],
  ["/images/item-broken.webp", "Broken & Damaged Gold", "Damaged or incomplete ornaments", "/sell-broken-gold"],
  ["/images/item-inherited.webp", "Inherited Jewellery", "Traditional family jewellery", "/sell-inherited-gold"],
  ["/images/item-coins.webp", "Gold Coins & Bars", "Gold coins and investment bars", "/sell-coins"],
  ["/images/item-scrap.webp", "Scrap Gold", "Unused gold pieces and fragments", "/scrap-gold-buyer"],
];
const STEPS = [
  ["/images/item-step1.webp", "Visit Our Store", "Bring your jewellery and valid photo ID."],
  ["/images/item-step2.webp", "Get Your Gold Tested", "Observe the purity and weight assessment."],
  ["/images/item-step3.webp", "Review Your Valuation", "Understand the amount before accepting."],
  ["/images/item-step4.webp", "Receive Payment", "Cash, NEFT or RTGS after verification."],
];

function CallbackBar({ area }) {
  const [status, setStatus] = useState(null);
  const onSubmit = makeSubmitHandler(() => `Gold (${area} page callback)`, setStatus);
  return (
    <section className="dl-callback" id="dl-callback">
      <div className="dl-container dl-callback-grid">
        <div className="dl-callback-copy">
          <h2>Request a Callback</h2>
          <p>Our team will get in touch.</p>
        </div>
        <form className="dl-callback-form" onSubmit={onSubmit} id="area-callback-form">
          <label>Your Name
            <input id="dl-callback-name" type="text" name="name" placeholder="Enter your name" autoComplete="name" required />
          </label>
          <label>Mobile Number
            <input type="tel" name="phone" placeholder="Enter your mobile number" autoComplete="tel-national"
              inputMode="numeric" pattern="[0-9]{10}" maxLength="10" required />
          </label>
          <button type="submit" className="dl-btn-gold dl-callback-btn">Request Callback</button>
          <p className="dl-callback-status"><EnquiryStatus status={status} defaultText="" /></p>
        </form>
      </div>
    </section>
  );
}

export default function AreaTemplate({ area, h1, intro, neighbourhoods, reach, extraPara, faqs, faqPrefix }) {
  const name = area;
  return (
    <div className="dl-page">
      <section className="dl-hero">
        <img className="dl-hero-photo" src="/images/item-necklace.webp" width="776" height="745" fetchpriority="high"
          alt={`Gold necklace and bangles — sell gold near ${name} at Samridhi Gold Buyers`} />
        <div className="dl-hero-shade" aria-hidden="true"></div>
        <div className="dl-container dl-hero-inner">
          <nav className="dl-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span aria-hidden="true">›</span> <a href="/our-locations">Areas We Serve</a> <span aria-hidden="true">›</span> <span>{name}</span>
          </nav>
          <p className="dl-hero-loc">📍 Serving {name} • Store in Gaur City Centre</p>
          <h1 className="dl-hero-title">{h1 || <>Gold Buyer in <span>{name}</span></>}</h1>
          <p className="dl-hero-brand">Samridhi Gold Buyers</p>
          <p className="dl-hero-text">{intro}</p>
          <div className="dl-actions">
            <a className="dl-btn-gold" href="#dl-callback">Get Free Valuation</a>
            <a className="dl-btn-wa" href={WA} target="_blank" rel="noreferrer">WhatsApp Us</a>
          </div>
          <p className="dl-call">📞 Call <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>
          <aside className="dl-hero-branch">
            <h2>📍 Visit Our Gaur City Centre Store</h2>
            <p>{ADDRESS_LINE}</p>
            <p>Open all 7 days • {HOURS_D}</p>
            <a className="dl-directions" href={MAPS_URL} target="_blank" rel="noreferrer">➤ Get Directions</a>
          </aside>
        </div>
      </section>

      <CallbackBar area={name} />

      <section className="dl-section dl-cream">
        <div className="dl-container">
          <div className="dl-split">
            <img className="dl-split-photo" src="/images/item-weighing.webp" width="670" height="693" loading="lazy"
              alt="Gold bangles weighed in front of the customer at Samridhi Gold Buyers" />
            <div className="dl-split-copy">
              <h2 className="dl-h2">A <span className="dl-gold">Trusted Gold Buyer</span> Near {name}</h2>
              <p><strong>Please note:</strong> Samridhi Gold Buyers has one store only — at {ADDRESS_LINE}. We do not have a store in {name}; customers from {name} travel to our Gaur City Centre store, and this page explains how to reach us and what happens at the counter.</p>
              <p>Free German XRF Karatmeter purity testing in front of you, valuation at the day's live market rate with the calculation shown, and instant payment by cash, NEFT or RTGS with a proper invoice. No obligation to sell.</p>
              <a className="dl-gold-link" href="/gold-purity-testing">How purity testing works →</a>
            </div>
          </div>
          <div className="dl-trust-row">
            <div>🔬 Free XRF Testing</div><div>⚖️ Transparent Valuation</div><div>⚡ Instant Payment</div><div>📅 Open All 7 Days</div>
          </div>
        </div>
      </section>

      <section className="dl-section dl-items-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">What Type of Gold Can You Sell Near {name}?</h2>
          <p className="dl-intro">Old, broken, inherited or scrap — every item is valued by tested purity and net weight. See also our <a className="dl-inline-link" href="/old-gold-buyer-in-greater-noida-west">old gold buyer page</a> and <a className="dl-inline-link" href="/cash-for-gold">cash for gold</a>.</p>
          <div className="dl-items-grid">
            {ITEMS.map(([img, title, sub, href]) => (
              <a key={title} className="dl-item-card" href={href}>
                <img src={img} alt={title} loading="lazy" />
                <span className="dl-item-body"><span className="dl-item-title">{title}</span><span className="dl-item-sub">{sub}</span></span>
              </a>
            ))}
          </div>
          <div className="dl-silver-band">
            <img src="/images/item-silver-band.webp" alt="Silver bowl, diamond ring and silver coins" loading="lazy" />
            <div className="dl-silver-copy">
              <h3>Silver &amp; Diamonds Too</h3>
              <p className="dl-silver-links">
                <a href="/sell-silver">Cash for Silver</a> · <a href="/sell-diamonds">Cash for Diamond</a> · <a href="/sell-coins">Sell Coins</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="dl-section dl-purity">
        <img className="dl-purity-photo lj-purity-photo" src="/images/item-xrf.webp" width="675" height="632" loading="lazy"
          alt="German XRF Karatmeter purity testing at Samridhi Gold Buyers" />
        <div className="dl-purity-shade" aria-hidden="true"></div>
        <div className="dl-container dl-purity-inner">
          <div className="dl-purity-copy">
            <h2 className="dl-h2 dl-h2-light">Gold Purity Testing and <span className="dl-gold-bright">Transparent Valuation</span> Near {name}</h2>
            <p>Your offer is built from <strong className="dl-gold-bright">tested purity</strong>, net gold weight and the day's applicable buying rate — measured on <strong className="dl-gold-bright">German Karat Meter</strong> technology, in front of you, with zero damage to your jewellery.</p>
          </div>
          <div className="dl-formula-card">
            <div className="dl-formula-row">
              <div className="dl-formula-item">🛡️<span>Tested Gold Purity</span></div>
              <span className="dl-plus" aria-hidden="true">×</span>
              <div className="dl-formula-item">⚖️<span>Net Gold Weight</span></div>
              <span className="dl-plus" aria-hidden="true">×</span>
              <div className="dl-formula-item">📈<span>Live Buying Rate</span></div>
            </div>
            <div className="dl-formula-foot">
              <a className="dl-btn-gold" href="/gold-rate-today">How Today's Rate Works</a>
            </div>
          </div>
        </div>
      </section>

      <section className="dl-section dl-cream">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">How to Sell Your Gold Near {name}</h2>
          <p className="dl-intro">Four steps, about 10–15 minutes at the counter.</p>
          <div className="dl-steps-grid">
            {STEPS.map(([img, title, sub], i) => (
              <div key={title} className="dl-step">
                <div className="dl-step-photo"><img src={img} alt={title} loading="lazy" /><span className="dl-step-badge" aria-hidden="true">{i + 1}</span></div>
                <h3>{title}</h3><p>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dl-section dl-local-sec">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">How to Reach Our Gaur City Centre Store from {name}</h2>
          <p className="dl-local-text lj-local-intro" dangerouslySetInnerHTML={{ __html: reach }} />
          {extraPara ? <p className="dl-local-text">{extraPara}</p> : null}
          <div className="dl-local-grid">
            <div className="dl-map-card lj-map-card">
              <iframe title="Samridhi Gold Buyers location — Gaur City Centre, Greater Noida West" src={MAP_EMBED} loading="lazy"
                style={{ border: 0, width: "100%", flex: 1, minHeight: "340px", display: "block" }} allowFullScreen referrerPolicy="no-referrer-when-downgrade"></iframe>
              <p className="lj-metro-line">📍 Gaur Chowk (Char Murti), next to Gaur City Mall</p>
            </div>
            <aside className="dl-branch-card">
              <h3>Visit Our Gaur City Centre Store</h3>
              <ul>
                <li>📍<span>{ADDRESS_LINE}</span></li>
                <li>🕐<span>Open all 7 days • {HOURS_D}</span></li>
                <li>📞<span><a href={`tel:${PHONE}`}>{PHONE_D}</a></span></li>
              </ul>
              <div className="dl-actions">
                <a className="dl-btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
                <a className="dl-btn-outline-light" href={`tel:${PHONE}`}>Call Now</a>
              </div>
            </aside>
          </div>
          {neighbourhoods && neighbourhoods.length ? (
            <>
              <h3 className="dl-areas-title lj-center">Areas We Serve Around {name}</h3>
              <div className="dl-chips lj-chips-center">
                {neighbourhoods.map((n) => (<span key={n} className="dl-chip lj-chip-plain">{n}</span>))}
              </div>
            </>
          ) : null}
          <p className="dl-one-branch lj-one-branch">One store in Gaur City Centre, serving customers across {name}.</p>
        </div>
      </section>

      <section className="dl-section dl-faq-sec">
        <div className="dl-container dl-faq-frame">
          <h2 className="dl-h2 dl-center">Selling Gold From {name} — Questions</h2>
          <FaqBlock faqs={faqs} prefix={faqPrefix || "area"} />
        </div>
      </section>

      <section className="dl-section dl-cta-sec">
        <div className="dl-container">
          <div className="dl-cta-banner">
            <img className="dl-cta-photo" src="/images/item-cta.webp" width="622" height="554" loading="lazy"
              alt="Gold necklace and bangles in a velvet jewellery box" />
            <div className="dl-cta-shade" aria-hidden="true"></div>
            <div className="dl-cta-copy">
              <h2 className="dl-h2 dl-h2-light">Looking to Sell Gold Near <span className="dl-gold-bright">{name}?</span></h2>
              <p>Visit our Gaur City Centre store for a free gold valuation and understand what your jewellery is worth before deciding to sell.</p>
              <div className="dl-actions">
                <a className="dl-btn-gold" href="#dl-callback">Get Free Valuation</a>
                <a className="dl-btn-wa" href={WA} target="_blank" rel="noreferrer">WhatsApp Us</a>
                <a className="dl-btn-cream" href={MAPS_URL} target="_blank" rel="noreferrer">📍 Get Directions</a>
              </div>
              <p className="dl-call">📞 Call <a href={`tel:${PHONE}`}>{PHONE_D}</a></p>
            </div>
          </div>
          <div className="dl-final-trust">
            <div>⚖️ Free Evaluation</div><div>🤝 No Obligation to Sell</div><div>📅 Open All 7 Days</div>
          </div>
        </div>
      </section>
    </div>
  );
}
