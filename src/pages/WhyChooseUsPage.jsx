import React, { useState } from "react";
import { WA, PHONE, PHONE_D, MAPS_URL } from "../config.js";
import { FaqBlock } from "../components/Blocks.jsx";
import { CORE_FAQS } from "../data/core.js";
import {
  PinIcon, PhoneIcon, WaIcon, ClockIcon, CallbackCard, scrollToForm,
} from "./pgShared.jsx";

// /why-choose-us recreated from the owner's 7 design-reference images
// (2026-12-24): REAL coded sections, photos only cropped photo areas,
// No reviews or rating schema — Samridhi facts only.


const initials = (name) => name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const GLogo = ({ className }) => (
  <span className={className} aria-label="Google">
    <span style={{ color: "#4285F4" }}>G</span>
  </span>
);

const FlaskIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3h4M11 3v6l-5.5 9A2.4 2.4 0 0 0 7.6 21h8.8a2.4 2.4 0 0 0 2.1-3L13 9V3" /><path d="M8.5 15h7" />
  </svg>
);
const ScaleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v16M6 20h12M12 7H5m7 0h7M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z" />
  </svg>
);
const HandshakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 12.5 3.5 8a1.8 1.8 0 0 1 2.5-2.5L8 7.5l2-2a1.8 1.8 0 0 1 2.5 0l5 5a1.8 1.8 0 0 1 0 2.5l-4.2 4.2a2.4 2.4 0 0 1-3.4 0L8 15.3M8 12.5l3.6 3.6M3.5 8 2 9.5M21 9.5 19.5 8" />
  </svg>
);
const CardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h4" />
  </svg>
);
const AtomIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" /><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
  </svg>
);
const DiamondIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 4h10l3.5 5L12 20 3.5 9 7 4z" /><path d="M3.5 9h17M12 20 8.5 9l2-5m1 16 3.5-11-2-5" />
  </svg>
);
const ClipboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="6" y="4.5" width="12" height="17" rx="2" /><rect x="9.5" y="2.5" width="5" height="4" rx="1" /><path d="m9.5 14.5 2 2 3.5-4" />
  </svg>
);
const BarsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 17 9 12h6l5 5H4zM7 12l2.5-4h5L17 12M9.5 8l1.5-2.5h2L14.5 8" />
  </svg>
);
const ScratchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 18 14 5l4 3L9 20H4v-2z" /><path d="m13 7 3 2.5" />
  </svg>
);
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l7 2.5V11c0 4.8-3 8.4-7 10-4-1.6-7-5.2-7-10V5.5L12 3z" /><path d="m9 11.5 2.2 2.2L15.5 9.5" />
  </svg>
);
const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h16M7 16v-4m5 4V9m5 7v-6" /><path d="m6 9 4.5-3.5L14 8l4-3.5" />
  </svg>
);
const CoinsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <ellipse cx="9" cy="8" rx="5.5" ry="2.6" /><path d="M3.5 8v6c0 1.4 2.5 2.6 5.5 2.6s5.5-1.2 5.5-2.6V8M14.5 13.6c1.9-.3 3.5-1.2 3.5-2.4 0-1.4-2.5-2.6-5.5-2.6M14.5 19.4c1.9-.3 3.5-1.2 3.5-2.4v-6" />
  </svg>
);
const SearchIcon2 = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.6-4.6" />
  </svg>
);

export default function WhyChooseUsPage() {
  return (
    <div className="pg-page">
      {/* hero */}
      <section className="pg-hero">
        <div className="dl-container">
          <p className="pg-crumb"><a href="/">Home</a> &nbsp;/&nbsp; <span>Why Choose Us</span></p>
          <div className="pg-hero-grid">
            <div>
              <h1 className="pg-h1">Why Choose<br /><span style={{ color: "#5c0a16" }}>Samridhi</span> <span className="pg-gold">Gold Buyers?</span></h1>
              <p className="pg-why-sub">Your Gold. Your Trust. Your Decision.</p>
              <p className="pg-sub">
                Selling your gold should begin with confidence. At Samridhi Gold Buyers, we offer{" "}
                <strong>professional purity testing, clear valuation</strong> and convenient payment
                options at our Gaur City Centre store. We explain the process before you decide to sell.
              </p>
              <div className="dl-actions">
                <a className="pg-btn-maroon" href="#why-callback" onClick={scrollToForm("why-callback")}>Get Free Valuation</a>
                <a className="pg-btn-outline" href="/gold-purity-testing">Explore Our Testing Process</a>
              </div>
            </div>
            <img className="pg-hero-photo" src="/images/why-hero.webp"
              alt="German Karat Meter purity testing explained to a customer at Samridhi Gold Buyers" />
          </div>
        </div>
        <div className="pg-trust-strip">
          <div><FlaskIcon /> Free Purity Testing</div>
          <div><ScaleIcon /> Transparent Valuation</div>
          <div><HandshakeIcon /> No Obligation to Sell</div>
          <div><CardIcon /> Convenient Payment</div>
        </div>
      </section>

      {/* karat meter vs touchstone */}
      <section className="dl-section">
        <div className="dl-container">
          <h2 className="dl-h2 dl-center">German Karat Meter vs Traditional Gold Testing</h2>
          <p className="dl-intro">Understand how different testing methods assess your jewellery.</p>
          <div className="pg-compare-grid">
            <div>
              <img className="pg-compare-photo" src="/images/why-xrf.webp"
                alt="German Karat Meter (XRF) testing a gold bangle" loading="lazy" />
              <div className="pg-compare-card">
                <div className="pg-compare-head maroon">German Karat Meter (XRF)</div>
                <div className="pg-compare-row"><AtomIcon /> Uses X-ray fluorescence to assess metal composition.</div>
                <div className="pg-compare-row"><DiamondIcon /> Normally does not require scratching the jewellery.</div>
                <div className="pg-compare-row"><ClipboardIcon /> Provides a numerical estimate of surface purity.</div>
              </div>
            </div>
            <div>
              <img className="pg-compare-photo" src="/images/why-touchstone.webp"
                alt="Traditional touchstone test rubbing a gold ring on a stone" loading="lazy" />
              <div className="pg-compare-card">
                <div className="pg-compare-head gold">Traditional Touchstone Test</div>
                <div className="pg-compare-row"><BarsIcon /> Compares a gold streak with reference samples.</div>
                <div className="pg-compare-row"><ScratchIcon /> Requires rubbing a small amount of metal onto a stone.</div>
                <div className="pg-compare-row"><ScaleIcon /> Results depend on technique and sample.</div>
              </div>
            </div>
          </div>
          <p className="pg-compare-note">
            Both methods have limitations. At Samridhi Gold Buyers, we explain the testing results
            before making an offer.
          </p>
          <div style={{ textAlign: "center" }}>
            <a className="dl-btn-gold" href="/gold-purity-testing">Explore Gold Purity Testing →</a>
          </div>
        </div>
      </section>

      {/* every gram matters */}
      <section className="pg-gram">
        <img className="pg-gram-photo" src="/images/why-weighing.webp"
          alt="Gold bangles and chain weighed on a counter scale" loading="lazy" />
        <div className="pg-gram-shade" />
        <div className="dl-container pg-gram-inner">
          <div className="pg-gram-copy">
            <h2 className="dl-h2 dl-h2-light" style={{ fontSize: "clamp(34px,4vw,52px)" }}>
              Every Gram Matters.<br /><span className="dl-gold-bright">Every Karat Counts.</span>
            </h2>
            <p>
              Your gold deserves a clearly explained valuation. At Samridhi Gold Buyers, we assess
              the purity and net weight of your jewellery and apply the relevant buying rate.
              You can review the offer before making your decision.
            </p>
            <div className="pg-gram-formula">
              <div><ShieldIcon /> Tested Purity</div>
              <span className="pg-plus">+</span>
              <div><ScaleIcon /> Net Gold Weight</div>
              <span className="pg-plus">+</span>
              <div><CoinsIcon /> Applicable Buying Rate</div>
            </div>
            <div className="dl-actions">
              <a className="dl-btn-gold" href="#why-callback" onClick={scrollToForm("why-callback")}>Get Free Gold Valuation</a>
              <a className="dl-inline-link-light" href="/gold-rate-today" style={{ fontSize: 16.5 }}>Check Gold Rate Today</a>
            </div>
          </div>
        </div>
      </section>
      <div className="dl-container">
        <div className="pg-deductions">
          <span>Any applicable deductions are explained before you accept the final offer.</span>
        </div>
      </div>

      {/* your jewellery, your decision */}
      <section className="dl-section" style={{ paddingTop: 24 }}>
        <div className="dl-container pg-hero-grid">
          <img className="pg-hero-photo" src="/images/why-decision.webp"
            alt="Customer discussing her gold jewellery valuation at the store" loading="lazy" />
          <div>
            <h2 className="dl-h2">Your Jewellery. Your Decision.</h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "#453322", margin: "0 0 10px" }}>
              Selling gold is a personal decision. Visit Samridhi Gold Buyers for a free evaluation,
              understand the offered amount and take your time to decide. If you are not
              satisfied, you can take your jewellery back without any obligation to sell.
            </p>
            <div className="pg-decision-rows">
              <div className="pg-decision-row">
                <SearchIcon2 />
                <div><h3>Free Evaluation</h3><p>Know the value before you sell.</p></div>
              </div>
              <div className="pg-decision-row">
                <HandshakeIcon />
                <div><h3>No Obligation to Sell</h3><p>Accept the offer only if you are comfortable.</p></div>
              </div>
              <div className="pg-decision-row">
                <CardIcon />
                <div><h3>Payment at Your Convenience</h3><p>Choose an available payment option after verification.</p></div>
              </div>
            </div>
            <div className="dl-actions">
              <a className="dl-btn-gold" href="#why-callback" onClick={scrollToForm("why-callback")}>Request a Callback</a>
              <a className="pg-btn-outline" href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>


      {/* trusted gold buyer */}
      <section className="dl-section" style={{ paddingTop: 8 }}>
        <div className="dl-container pg-hero-grid" style={{ alignItems: "start" }}>
          <div>
            <h2 className="dl-h2">Your Trusted Gold Buyer in Greater Noida West</h2>
            <div className="dl-split-copy">
              <p>
                When selling valuable jewellery, choosing a <strong>trusted gold buyer</strong> who
                explains the entire process matters. At Samridhi Gold Buyers, we help you understand
                the purity, weight and value of your gold before you decide to sell.
              </p>
              <p>
                Our Gaur City Centre store welcomes customers looking to{" "}
                <strong>sell old gold jewellery</strong>, broken ornaments, inherited jewellery,
                gold coins, silver and diamonds. We provide <strong>free evaluation</strong> and
                explain the purchase offer, including applicable deductions.
              </p>
              <p>
                Whether you live in Greater Noida West, Noida or Ghaziabad, visit our store for
                professional gold evaluation and convenient payment options.
              </p>
            </div>
            <h3 className="dl-h2" style={{ fontSize: 28, marginTop: 34 }}>Explore Our Services</h3>
            <div className="pg-explore-links">
              <a href="/sell-gold">Cash Against Gold</a>
              <a href="/sell-old-gold">Sell Old Gold</a>
              <a href="/gold-purity-testing">Gold Purity Testing</a>
              <a href="/sell-gold-in-greater-noida-west">Gold Buyer in Greater Noida West</a>
            </div>
          </div>
          <div className="pg-trusted-side">
            <img className="pg-trusted-photo" src="/images/why-trusted.webp"
              alt="Gold bangles and chain evaluated at Samridhi Gold Buyers, Greater Noida West" loading="lazy" />
            <div className="pg-branch-mini">
              <h3><PinIcon size={24} /> Visit Our Gaur City Centre Store</h3>
              <p>Shop GF-04, Gaur City Centre,<br />
                Gaur Chowk, Sector 4,<br />
                Greater Noida West – 201318</p>
              <p>Open daily · 10 AM – 8 PM</p>
              <a className="dl-btn-gold" href={MAPS_URL} target="_blank" rel="noreferrer">Get Directions</a>
            </div>
          </div>
        </div>
      </section>

      <section className="dl-section">
        <div className="dl-container">
          <div className="eyebrow">FAQs</div>
          <h2 className="dl-h2">Questions Before You Visit</h2>
          <FaqBlock faqs={[CORE_FAQS[1], CORE_FAQS[9], CORE_FAQS[4], CORE_FAQS[5]]} prefix="why" />
        </div>
      </section>

      {/* final callback */}
      <section className="pg-final">
        <img className="pg-final-photo" src="/images/why-final.webp"
          alt="Gold necklace and bangles on maroon velvet" loading="lazy" />
        <div className="pg-final-shade" />
        <div className="dl-container pg-final-grid">
          <div className="pg-final-copy">
            <h2 className="dl-h2 dl-h2-light" style={{ fontSize: "clamp(34px,4vw,54px)" }}>
              Experience the Samridhi<br /><span className="dl-gold-bright">Gold Buyers Difference</span>
            </h2>
            <p>
              Know the value of your gold before you sell. Visit our Gaur City Centre store for a
              free evaluation, transparent valuation and no obligation to sell.
            </p>
            <div className="dl-actions">
              <a className="dl-btn-outline-light" href={`tel:${PHONE}`}><PhoneIcon /> Call {PHONE_D}</a>
              <a className="dl-btn-outline-light" href={WA} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp Us</a>
            </div>
            <div className="pg-final-line">
              <div><PinIcon size={20} /> Gaur City Centre, Greater Noida West</div>
              <div><ClockIcon size={20} /> Open daily · 10 AM – 8 PM</div>
            </div>
          </div>
          <CallbackCard
            id="why-callback"
            title="Request a Free Callback"
            sub="Share your details and our team will get in touch about your enquiry."
            note="No obligation to sell."
          />
        </div>
      </section>
    </div>
  );
}
