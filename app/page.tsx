import FeaturedProjects from "@/components/FeaturedProjects";
import BrandLogo from "@/components/BrandLogo";
import SectionIcon from "@/components/SectionIcon";
import Scroller from "@/components/Scroller";
import SearchPanel from "@/components/SearchPanel";
import { Heading, Img } from "@/components/ui";
import * as d from "@/lib/data";

const reasonIcons = ["verified", "compass", "chart", "support"] as const;
const journeyIcons = ["home", "people", "pin", "bank", "key", "support"] as const;
const valueIcons = ["verified", "target", "people", "star"] as const;

export const revalidate = 3600;

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Img name="hero-clear" alt="A father spending time with his children" className="hero-img" loading="eager" />
        <header className="wrap top">
          <BrandLogo />
          <a className="pill" href="#contact">Contact Us</a>
        </header>
        <div className="wrap hero-text">
          <p>TRUSTED BY 10,000+ PROPERTY BUYERS</p>
          <h1><b>India’s</b><span>#1</span> Real Estate Partner</h1>
          <p>We don&apos;t just help you find a property. From identifying high-potential opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across India.</p>
        </div>
      </section>
      <SearchPanel />
      <div className="devs"><div className="wrap">
        <b>OUR TRUSTED DEVELOPERS</b>
        <div className="developer-logos" aria-label="Partner developers">
          <span className="developer-name">Palm Olympia</span>
          <span className="developer-name">M3M</span>
          <span className="developer-name">Lodha</span>
          <span className="developer-name">DLF</span>
          <span className="developer-name">Sobha</span>
          <span className="developer-name">Omaxe</span>
          <span className="developer-name">Emaar</span>
          <a className="more-developers" href="#contact">&amp; 50+ More</a>
        </div>
      </div></div>
      <FeaturedProjects />

      <section className="wrap section market">
        <div className="market-heading">
          <Heading label="Explore Market" title="Fastest Growing Real Estate Markets in India" />
          <p className="muted">Explore high potential cities driving India’s real estate growth and investment returns.</p>
        </div>
        <div className="grid five">
          {d.cities.map(([city, price], i) => (
            <article className="card" key={city}><Img name={`city${i + 1}-clear`} alt={city} /><div className="body">
              <h3>{city}</h3><p className="muted">Avg Price <strong>₹{price}</strong>/sq. ft.</p>
              <a className="btn ghost" href="#contact">Explore {city} →</a>
            </div></article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <Heading label="MARKET INTELLIGENCE" title="Insights That Move Markets" text="Stay ahead with expert perspectives, industry developments, and market analysis." />
        <div className="grid two news">
          {d.insights.map(([title, text], i) => (
            <article className="card row" key={title}><Img name={`insight${i + 1}-clear`} alt="" /><div className="body">
              <span className="tag">Market Insights</span><h3>{title}</h3><p className="muted">{text}</p>
            </div></article>
          ))}
        </div>
      </section>

      <section className="section tint"><div className="wrap">
        <Heading label="AWARD & RECOGNITION" title="A Decade of Trust. A Legacy of Excellence." text="Our achievements reflect the trust of our clients and our commitment to raising industry standards." />
        <div className="grid two">
          {d.awards.map(([title, text], i) => (
            <article className="card row" key={title}><Img name={`award${i + 1}-clear`} alt="" /><div className="body">
              <span className="tag">{i === 3 ? "Media Coverage" : "Award"}</span><h3>{title}</h3><p>{text}</p>
            </div></article>
          ))}
        </div>
        <a className="btn awards-link" href="#contact">Click here to view all</a>
      </div></section>

      <section className="consult"><div className="wrap">
        <p>YOUR JOURNEY STARTS HERE</p><h2>Schedule a Free Consultation</h2>
        <p>A home is more than just a place, it’s where your story begins. We’re here to listen, guide, and make your dream home a reality.</p>
        <a className="btn" href="#contact">Contact Us</a>
      </div></section>

      <section className="section tint"><div className="wrap why">
        <Heading label="WHY INVESTOXPERT" title="Why Thousands Trust InvestoXpert" text="Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed decisions." />
        <div className="grid four">
          {d.reasons.map(([title, text], i) => (
            <article className="card body" key={title}><SectionIcon name={reasonIcons[i]} className="icon" /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div></section>

      <section className="wrap section offices" aria-label="Our offices">
        <div className="grid four">
          {d.offices.map(([city, address], i) => (
            <article className="card" key={city}><Img name={`office${i + 1}-clear`} alt="" /><div className="body">
              <h3>{city}</h3><address>{address}<br />Mon - Fri: 9:30 AM - 6:30 PM<br /><a href="tel:+919880083870">+91 98800 83870</a><br /><a href="mailto:info@investoxpert.com">info@investoxpert.com</a></address>
              <div className="actions"><a className="btn ghost" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}>View On Maps</a><a className="btn" href="#contact">Book Appointment</a></div>
            </div></article>
          ))}
        </div>
      </section>

      <div className="wrap stats">
        {d.stats.map(([n, title, text]) => <div key={title}><b>{n}</b><p>{title}</p><small>{text}</small></div>)}
      </div>

      <section className="section dark"><div className="wrap stories">
        <Heading label="VIDEO TESTIMONIALS" title="Their Stories Say It Best" text="Hear from the families and investors who trusted us with one of life's most important decisions." />
        <figure><Img name="story1-clear" alt="Clients meeting with a property advisor" /><blockquote>“Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step.”</blockquote></figure>
        <ul>{["Vikram Mehta", "Rahul Sharma", "Rajeev Mehta"].map((n, i) => <li key={n}><Img name={`story${i + 2}-clear`} alt="" />{n}</li>)}</ul>
      </div></section>

      <section className="wrap section events">
        <div><Heading label="PAST EVENTS" title="Meet, Learn & Grow Together" text="We bring homebuyers, investors, and experts together through events that help you learn and connect." /></div>
        <Scroller className="photos">
          {["MAPPIC 2025, Delhi", "InvestoXpert Property Expo, Noida", "Maha Property Day 2024, Noida", "Maha Property Day, Noida"].map((e, i) => <Img key={e} name={`event${i + 1}-clear`} alt="Business event" />)}
        </Scroller>
      </section>

      <section className="wrap dream">
        <div><p className="label">OUR INVESTMENT JOURNEY</p><h2>Buy Your Dream Home with Confidence</h2><p>Finding the right home doesn&apos;t have to be complicated. Our team guides you from property search to home ownership.</p></div>
        <Img name="dream-clear" alt="A property advisor talking with clients" />
      </section>

      <section className="wrap section">
        <div className="center"><h2>OUR COMMITMENT. YOUR GROWTH.</h2><p>Our experts guide you through every stage with clear advice, honest support, and complete transparency.</p></div>
        <ol className="steps">
          {d.steps.map(([title, sub, text], i) => {
            const file = i < 3 ? `A${i + 1}` : `B${i - 2}`;
            return (
              <li key={title}>
                <Img name={`step${file}-clear`} alt="" />
                <div><SectionIcon name={journeyIcons[i]} className="icon" /><div><h3>{`0${i + 1}`} {title}</h3><h4>{sub}</h4><p>{text}</p></div></div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="wrap section">
        <div className="split"><Heading label="OUR VALUES" title="What We Stand For" text="Guiding every interaction, every relationship, every outcome." /><Img name="team-clear" alt="A real estate team working together" /></div>
        <div className="grid four values">
          {d.values.map(([title, text], i) => <article key={title}><SectionIcon name={valueIcons[i]} className="icon" /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="connect"><div className="wrap split">
        <div><h2>Your Dream Home Is Just One Connection Away</h2><p>A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.</p><a className="btn" href="#contact">Connect With Us Now →</a></div>
        <Img name="family-clear" alt="A bright, modern home interior" />
      </div></section>

      <section id="contact">
        <div className="wrap split section">
          <div><p className="label">FREQUENTLY ASKED QUESTIONS</p><h2>Every Great Investment Starts With <em>A Conversation</em></h2><p>Whether you&apos;re buying your first home or expanding your portfolio, connect with our advisors.</p>
            <div className="actions"><a className="btn" href="mailto:info@investoxpert.com">Schedule a free consultation</a><a className="btn grey" href="tel:+919880083870">Talk to an investment advisor</a></div></div>
          <Img name="faq-clear" alt="Property advisors meeting with clients" />
        </div>
        <div className="wrap faqs">
          <h3>Still have questions?</h3>
          <div>{d.faqs.map((q) => <details key={q}><summary>{q}</summary><p>Contact our advisors for details.</p></details>)}</div>
        </div>
      </section>
    </main>
  );
}
