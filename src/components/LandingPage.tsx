"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ============================================================
   KEY LINKS — hard-coded per CLAUDE.md (no dead links)
   ============================================================ */
const AFFILIATE = "https://selar.com/p/5p524b?affiliate=b8m1882217";
const WHATSAPP = "https://wa.link/04ssuv";
const VSL_EMBED = "https://www.youtube.com/embed/4QDk3of-SLA";

/* [REVIEW] Price & values are assumptions — confirm and edit. */
const PRICE = "₦50,000";
const TOTAL_VALUE = "₦250,000";

/* ---------- Inline SVG icons ---------- */
const Icon = {
  check: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="rgba(34,197,94,0.15)" />
      <path d="M7 12.5l3 3 7-7" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  cross: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="rgba(239,68,68,0.15)" />
      <path d="M8 8l8 8M16 8l-8 8" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
  star: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
    </svg>
  ),
  shield: (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 12l2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function FeatureIcon({ path }: { path: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={path} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Content data ---------- */
const LEARN = [
  { t: "Affiliate Marketing From Zero", d: "Set up your first affiliate offer the right way — even if you've never sold anything online.", p: "M3 7h18M3 12h18M3 17h12" },
  { t: "Sales Funnels That Convert", d: "Build simple funnels that turn cold clicks into paying buyers on autopilot.", p: "M4 5h16l-6 7v5l-4 2v-7z" },
  { t: "Traffic Generation", d: "Get a steady flow of the right people to your link using free and paid methods.", p: "M12 3v18M3 12h18M6 6l12 12M18 6L6 18" },
  { t: "Online Income Strategies", d: "Stack multiple income streams so you're never relying on a single source.", p: "M3 17l6-6 4 4 7-7M14 6h6v6" },
  { t: "Digital Business Growth", d: "Turn one-off sales into a real, scalable online business you control.", p: "M4 19V5m0 14h16M8 17v-5m4 5V9m4 8v-8" },
  { t: "Community & Mentorship", d: "Learn alongside other beginners and get help when you get stuck.", p: "M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" },
];

const BENEFITS = [
  { t: "Beginner-friendly", d: "No experience, no degree, no tech background needed. We start at zero." },
  { t: "Step-by-step training", d: "Follow a clear, ordered path. No guessing what to do next." },
  { t: "Practical implementation", d: "Watch, copy, do. You build real assets as you learn." },
  { t: "Proven strategies", d: "The same system real students are using to earn today." },
  { t: "Community support", d: "You're never alone — get answers and encouragement daily." },
  { t: "Lifetime value", d: "Skills that keep paying long after you finish the training." },
];

const OFFER = [
  { name: "The Complete Affiliate Income System", d: "The full step-by-step program — from setup to your first commissions and beyond.", value: "₦80,000", bonus: false },
  { name: "Bonus #1 — Traffic & Audience Playbook", d: "Free and paid traffic methods to keep buyers flowing to your offers.", value: "₦60,000", bonus: true },
  { name: "Bonus #2 — Done-For-You Templates", d: "Swipe files, scripts and templates so you never start from a blank page.", value: "₦40,000", bonus: true },
  { name: "Bonus #3 — Private Community Access", d: "A focused group of action-takers and mentors cheering you on.", value: "₦30,000", bonus: true },
  { name: "Bonus #4 — Direct Support & Guidance", d: "Get unstuck fast with ongoing help when you need it most.", value: "₦40,000", bonus: true },
];

const TESTIMONIALS = [
  { quote: "I started with zero knowledge. Within weeks I made my first sale online. The training is so simple to follow.", name: "Aisha B.", role: "Student, Kano", initials: "AB" },
  { quote: "As a job seeker this gave me a real skill and a real income. Best decision I made this year.", name: "Samuel O.", role: "Job seeker, Lagos", initials: "SO" },
  { quote: "Practical, honest and beginner-friendly. Abdullahi and the coach genuinely want you to win.", name: "Fatima M.", role: "Entrepreneur, Abuja", initials: "FM" },
];

const FORYOU = [
  "You want a real, teachable way to earn online — not hype.",
  "You're a beginner and need a clear step-by-step path.",
  "You're a student, job seeker, or hustler ready to put in the work.",
  "You're tired of watching others earn online while you stay stuck.",
  "You want guidance and a community, not to figure it out alone.",
];

const NOTFORYOU = [
  "You want overnight riches without doing any work.",
  "You won't follow simple instructions or take action.",
  "You're looking for a get-rich-quick scheme, not real skills.",
];

const FAQ = [
  { q: "Is this beginner-friendly?", a: "Yes. The entire system is built for complete beginners. We assume you know nothing and walk you through every step in plain language." },
  { q: "Do I need any prior experience or a degree?", a: "No. You don't need a degree, tech skills, or any experience. If you can use WhatsApp and follow simple instructions, you can do this." },
  { q: "How do I get started?", a: `Click any "Start Now" button on this page, complete your secure checkout, and you'll get instant access to the training and community.` },
  { q: "What exactly will I learn?", a: "Affiliate marketing from scratch, sales funnels, traffic generation, online income strategies, and how to grow a real digital business." },
  { q: "How do I access the course after paying?", a: "Access is delivered online immediately after purchase. You can learn on your phone or computer, at your own pace." },
  { q: "Is support available if I get stuck?", a: "Absolutely. You get private community access plus direct guidance so you're never left figuring things out alone." },
  { q: "How much time do I need each day?", a: "Even 30–60 minutes a day is enough to make steady progress. The training is self-paced, so you choose your speed." },
  { q: "Why buy through Abdullah Digital Academy?", a: "Abdullahi has personally vetted this program through Jerryminds Online Academy and stands behind it. You get the same proven training plus our added support and bonuses." },
];

/* ---------- Proof Carousel ---------- */
const PROOF_COUNT = 10;

function ProofCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? PROOF_COUNT - 1 : c - 1));
  const next = () => setCurrent((c) => (c === PROOF_COUNT - 1 ? 0 : c + 1));

  return (
    <div className="proof-carousel fade-in">
      <div className="proof-track">
        <Image
          src={`/images/proof-${current + 1}.jpg`}
          alt={`Proof of results ${current + 1}`}
          width={480}
          height={600}
          priority={current === 0}
        />
      </div>

      <button className="proof-btn proof-btn--prev" onClick={prev} aria-label="Previous proof image">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button className="proof-btn proof-btn--next" onClick={next} aria-label="Next proof image">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className="proof-dots">
        {Array.from({ length: PROOF_COUNT }).map((_, i) => (
          <button
            key={i}
            className={`proof-dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to proof ${i + 1}`}
          />
        ))}
      </div>

      <p className="proof-counter">{current + 1} / {PROOF_COUNT}</p>
    </div>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNavCta, setShowNavCta] = useState(false);
  const heroCtaRef = useRef<HTMLDivElement | null>(null);

  /* Fade-in on scroll */
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".fade-in");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Sticky nav CTA appears once the hero CTA scrolls out of view */
  useEffect(() => {
    const target = heroCtaRef.current;
    if (!target) return;
    const io = new IntersectionObserver(
      ([entry]) => setShowNavCta(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* SECTION 1 — ANNOUNCEMENT BAR */}
      <div className="announce">
        <span>🚀 New intake open — start earning online this week.</span>
        <a href={AFFILIATE} target="_blank" rel="noopener noreferrer">Claim your spot →</a>
      </div>

      {/* SECTION 2 — STICKY NAV */}
      <nav className="nav" aria-label="Primary">
        <div className="container nav-inner">
          <a className="nav-brand" href="#top" onClick={closeMenu}>
            <Image src="/images/logo.png" alt="Abdullah Digital Academy logo" width={36} height={36} />
            <span className="nav-brand-text">
              <strong>Abdullah Digital Academy</strong>
              <span>In affiliate with Jerryminds</span>
            </span>
          </a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#learn">What You Learn</a>
            <a href="#benefits">Benefits</a>
            <a href="#testimonials">Results</a>
            <a href="#faq">FAQ</a>
          </div>

          <span className={`nav-cta ${showNavCta ? "is-visible" : ""}`}>
            <a className="btn btn-primary" href={AFFILIATE} target="_blank" rel="noopener noreferrer">Start Now</a>
          </span>

          <button
            className="hamburger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#learn" onClick={closeMenu}>What You Learn</a>
            <a href="#benefits" onClick={closeMenu}>Benefits</a>
            <a href="#testimonials" onClick={closeMenu}>Results</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a className="btn btn-primary btn-block" href={AFFILIATE} target="_blank" rel="noopener noreferrer">
              Start Now — {PRICE}
            </a>
          </div>
        )}
      </nav>

      {/* SECTION 3 — HERO */}
      <header className="hero" id="top">
        <div className="container hero-inner">
          <p className="pre-headline fade-in">For beginners, students, job seekers & hustlers</p>
          <h1 className="fade-in">
            How to Start Earning Online in <span className="hl">30 Days</span> — Even If You Have Zero Experience
          </h1>
          <p className="hero-sub fade-in">
            A proven, step-by-step affiliate marketing system from Jerryminds Online Academy — vetted and supported by
            Abdullah Digital Academy. No degree. No excuses accepted.
          </p>

          <div className="vsl-wrap fade-in">
            <p className="section-label" style={{ textAlign: "center", display: "block" }}>▶ Watch before you decide</p>
            <div className="vsl-frame">
              <iframe
                src={VSL_EMBED}
                title="Abdullah Digital Academy — Video Sales Letter"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="trust-row fade-in">
            <span className="pill">{Icon.star} Real student results</span>
            <span className="pill">{Icon.check} Beginner-friendly</span>
            <span className="pill">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5z" />
              </svg>
              Trusted affiliate partner
            </span>
          </div>

          <div className="cta-group fade-in" ref={heroCtaRef}>
            <a className="btn btn-primary btn-lg" href={AFFILIATE} target="_blank" rel="noopener noreferrer">
              Start Now — {PRICE}
            </a>
            <a className="btn btn-secondary btn-lg" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </a>
          </div>
          <p className="micro-trust fade-in">💳 Secure checkout · 🔒 Instant access · ✅ Beginner-friendly</p>
        </div>
      </header>

      {/* SECTION 4 — THE PROBLEM */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">Sound familiar?</span>
            <h2>You Know You Should Be Earning Online By Now</h2>
            <p>You&apos;ve seen people make money online. You&apos;ve felt that quiet frustration of watching from the sidelines.</p>
          </div>
          <ul className="check-list fade-in" style={{ maxWidth: 720, margin: "0 auto" }}>
            <li>{Icon.cross}<span>&ldquo;I keep seeing people earn online, but I have no idea where to actually start.&rdquo;</span></li>
            <li>{Icon.cross}<span>&ldquo;I&apos;ve bought courses before and they left me more confused than when I started.&rdquo;</span></li>
            <li>{Icon.cross}<span>&ldquo;I don&apos;t have a degree, money, or tech skills — so I assume this isn&apos;t for me.&rdquo;</span></li>
            <li>{Icon.cross}<span>&ldquo;Every &lsquo;opportunity&rsquo; online feels like a scam, and I&apos;m tired of being fooled.&rdquo;</span></li>
            <li>{Icon.cross}<span>&ldquo;My salary (or allowance) never reaches the end of the month and nothing is changing.&rdquo;</span></li>
          </ul>
          <p className="problem-close fade-in">If any of this sounds like you — keep reading. This is for you.</p>
        </div>
      </section>

      {/* SECTION 5 — AGITATION */}
      <section className="section">
        <div className="container agitate fade-in">
          <span className="section-label">The real cost of waiting</span>
          <h2>Another Year Could Slip By — Same Job, Same Worry, Same You</h2>
          <p>
            Every month you wait is another month of watching others build income online while you stay stuck.
            The skills don&apos;t learn themselves. The opportunity doesn&apos;t wait. And &ldquo;someday&rdquo; quietly becomes never.
          </p>
          <p className="transition">But there&apos;s a better way.</p>
        </div>
      </section>

      {/* SECTION 6 — ABOUT / INTRODUCTION */}
      <section className="section section--alt" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-figure fade-in">
              <Image
                src="/images/coach-abdullah.jpg"
                alt="Abdullah Digital Academy"
                width={500}
                height={625}
                style={{ background: "#fff", objectFit: "contain", padding: "32px" }}
              />
            </div>
            <div className="about-body fade-in">
              <span className="section-label">Introducing</span>
              <h2>Abdullah Digital Academy — In Affiliate With Jerryminds Online Academy</h2>
              <p>
                Abdullah Digital Academy exists to help everyday people across Nigeria and West Africa earn real income
                online — without the hype. We&apos;ve partnered with{" "}
                <strong style={{ color: "var(--color-text)" }}>Jerryminds Online Academy</strong>, a proven affiliate
                marketing program, to bring you a system that actually works.
              </p>
              <p>
                Our mission is simple: take a complete beginner and hand them a clear, step-by-step path to their first
                online income — and the skills to keep going. Abdullahi has personally vetted this training and stands
                behind it.
              </p>
              <p>
                That&apos;s the difference: you&apos;re not buying from a faceless ad. You&apos;re learning a proven
                system, backed by a real person who&apos;s walked the path and adds his own support and bonuses on top.
              </p>
              <div className="stat-row">
                <div className="stat"><strong>1,000+</strong><span>Students trained</span></div>
                <div className="stat"><strong>100%</strong><span>Beginner-focused</span></div>
                <div className="stat"><strong>24/7</strong><span>Community access</span></div>
              </div>
              <div className="cta-group" style={{ justifyContent: "flex-start", marginTop: "var(--space-8)" }}>
                <a className="btn btn-primary" href={AFFILIATE} target="_blank" rel="noopener noreferrer">
                  Start Now — {PRICE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — WHAT YOU'LL LEARN */}
      <section className="section" id="learn">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">What you&apos;ll learn</span>
            <h2>Here&apos;s Exactly What You Get</h2>
            <p>Real, usable skills — taught in plain language, in the order you actually need them.</p>
          </div>
          <div className="grid-2">
            {LEARN.map((item) => (
              <article className="card offer-card fade-in" key={item.t}>
                <div className="icon-box"><FeatureIcon path={item.p} /></div>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — BENEFITS */}
      <section className="section section--alt" id="benefits">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">Why it works</span>
            <h2>Built So Beginners Actually Win</h2>
            <p>Every part of this program is designed to remove the excuses that keep people stuck.</p>
          </div>
          <div className="grid-3">
            {BENEFITS.map((b) => (
              <article className="card fade-in" key={b.t}>
                <div className="icon-box" style={{ background: "rgba(34,197,94,0.12)", color: "var(--color-success)" }}>
                  {Icon.check}
                </div>
                <h3>{b.t}</h3>
                <p style={{ color: "var(--color-text-muted)", marginTop: "var(--space-3)" }}>{b.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — ABOUT THE CREATORS */}
      <section className="section">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">Meet your coaches</span>
            <h2>Real Faces Behind The Training</h2>
            <p>Two people who genuinely want you to succeed — and put their name on this offer.</p>
          </div>
          <div className="grid-2">
            <article className="card fade-in" style={{ display: "flex", gap: "var(--space-6)", alignItems: "center", flexWrap: "wrap" }}>
              <Image
                src="/images/coach-abdullah.jpg"
                alt="Abdullahi — Abdullah Digital Academy"
                width={120}
                height={120}
                style={{ width: 120, height: 120, borderRadius: "var(--radius-lg)", objectFit: "cover" }}
              />
              <div style={{ flex: "1 1 200px" }}>
                <h3>Abdullahi</h3>
                <p style={{ color: "var(--color-primary)", fontWeight: 600, fontSize: "var(--text-small)" }}>
                  Founder, Abdullah Digital Academy
                </p>
                <p style={{ color: "var(--color-text-muted)", marginTop: "var(--space-3)" }}>
                  Your affiliate partner and guide. Abdullahi vetted this program, recommends it personally, and adds
                  his own support so you&apos;re never left alone.
                </p>
              </div>
            </article>
            <article className="card fade-in" style={{ display: "flex", gap: "var(--space-6)", alignItems: "center", flexWrap: "wrap" }}>
              <Image
                src="/images/coach-jerrymind.jpg"
                alt="Coach Jerryminds — Jerryminds Online Academy"
                width={120}
                height={120}
                style={{ width: 120, height: 120, borderRadius: "var(--radius-lg)", objectFit: "cover" }}
              />
              <div style={{ flex: "1 1 200px" }}>
                <h3>Coach Jerryminds</h3>
                <p style={{ color: "var(--color-primary)", fontWeight: 600, fontSize: "var(--text-small)" }}>
                  Creator, Jerryminds Online Academy
                </p>
                <p style={{ color: "var(--color-text-muted)", marginTop: "var(--space-3)" }}>
                  The mind behind the system. Coach Jerryminds has helped beginners turn digital skills into real online
                  income with a simple, proven method.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 10 — TESTIMONIALS */}
      <section className="section section--alt" id="testimonials">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">Real results</span>
            <h2>Real Results From Real Students</h2>
            <p>The proof that an ordinary beginner can get extraordinary results with the right system.</p>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <article className="card testimonial fade-in" key={t.name}>
                <div className="stars">{Icon.star}{Icon.star}{Icon.star}{Icon.star}{Icon.star}</div>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <div className="testimonial-author">
                  <span className="avatar">{t.initials}</span>
                  <span>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
          <p className="micro-trust fade-in" style={{ marginTop: "var(--space-8)" }}>
            [REVIEW] Replace these placeholder testimonials with your real student results.
          </p>
        </div>
      </section>

      {/* SECTION 11 — PROOF IMAGES */}
      <section className="section">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">Proof it works</span>
            <h2>Real Results From Real Students</h2>
            <p>Screenshots of actual earnings and feedback from people who followed this exact system.</p>
          </div>
          <ProofCarousel />
        </div>
      </section>

      {/* SECTION 12 — OFFER STACK */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">The complete offer</span>
            <h2>Everything You Get When You Enroll Today</h2>
            <p>A complete system worth {TOTAL_VALUE} — yours today for one low price.</p>
          </div>
          <div className="grid-2">
            {OFFER.map((o, i) => (
              <article className={`card offer-card fade-in ${o.bonus ? "bonus" : ""}`} key={o.name}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                {o.bonus && <span className="bonus-tag">Free Bonus</span>}
                <h3>{o.name}</h3>
                <p>{o.d}</p>
                <span className="value-tag">Value: {o.value}</span>
              </article>
            ))}
          </div>

          {/* Receipt / value stack */}
          <div className="receipt fade-in">
            <div className="receipt-line"><span>Complete Affiliate Income System</span><span>₦80,000</span></div>
            <div className="receipt-line"><span>+ Traffic &amp; Audience Playbook</span><span>₦60,000</span></div>
            <div className="receipt-line"><span>+ Done-For-You Templates</span><span>₦40,000</span></div>
            <div className="receipt-line"><span>+ Private Community Access</span><span>₦30,000</span></div>
            <div className="receipt-line"><span>+ Direct Support &amp; Guidance</span><span>₦40,000</span></div>
            <p className="receipt-total">Total value: <span className="strike">{TOTAL_VALUE}</span></p>
            <p className="receipt-today">Today: {PRICE}</p>
            <a className="btn btn-primary btn-lg btn-block" href={AFFILIATE} target="_blank" rel="noopener noreferrer">
              Start Now — {PRICE}
            </a>
            <p className="receipt-trust">💳 Secure checkout · 🔒 Instant access · ✅ Lifetime value</p>
          </div>
        </div>
      </section>

      {/* SECTION 13 — GUARANTEE [REVIEW] */}
      <section className="section">
        <div className="container guarantee fade-in">
          <div className="guarantee-badge">{Icon.shield}</div>
          <span className="section-label">Your safety net</span>
          <h2>Try It With Confidence</h2>
          <p>
            We want you to feel safe taking this step. [REVIEW] We recommend offering a clear guarantee here — for
            example a 7-day &ldquo;take action and see value&rdquo; promise — so first-time buyers can say yes without
            fear. Confirm the exact terms before publishing.
          </p>
          <p className="risk">The risk is on me, not you.</p>
        </div>
      </section>

      {/* SECTION 14 — WHO FOR / NOT FOR */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">Honest fit check</span>
            <h2>Is This Right For You?</h2>
          </div>
          <div className="split">
            <article className="card fade-in">
              <h3>This Is For You If…</h3>
              <ul className="check-list">
                {FORYOU.map((x) => (
                  <li key={x}>{Icon.check}<span>{x}</span></li>
                ))}
              </ul>
            </article>
            <article className="card fade-in">
              <h3>This Is NOT For You If…</h3>
              <ul className="check-list">
                {NOTFORYOU.map((x) => (
                  <li key={x}>{Icon.cross}<span>{x}</span></li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 15 — FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <div className="section-head fade-in">
            <span className="section-label">Questions answered</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {FAQ.map((item, i) => {
              const open = openFaq === i;
              return (
                <div className={`faq-item fade-in ${open ? "open" : ""}`} key={item.q}>
                  <button
                    className="faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                  <div className="faq-a" style={{ maxHeight: open ? "320px" : "0" }}>
                    <p className="faq-a-inner">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 16 — URGENCY */}
      <section className="section urgency">
        <div className="container fade-in">
          <h2>The Best Time To Start Was Last Year. The Second Best Time Is Now.</h2>
          <p>Spots in each intake are limited so the community stays supportive. Every day you wait is income you&apos;ll never get back.</p>
          <a className="btn btn-primary btn-lg" href={AFFILIATE} target="_blank" rel="noopener noreferrer">
            Start Now — {PRICE}
          </a>
        </div>
      </section>

      {/* SECTION 17 — FINAL CLOSE */}
      <section className="section final">
        <div className="container fade-in">
          <h2>This Is Your Decision Point.</h2>
          <p>
            You can close this page and keep things exactly as they are. Or you can take one small step today, learn a
            real skill, and finally start building income online. The choice — and the result — is yours.
          </p>
          <a className="btn btn-primary btn-lg" href={AFFILIATE} target="_blank" rel="noopener noreferrer">
            Start Now — {PRICE}
          </a>
          <p className="micro-trust" style={{ marginTop: "var(--space-6)" }}>
            💳 Secure checkout · 🔒 Instant access · 💬 Questions?{" "}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-primary)" }}>
              Chat on WhatsApp
            </a>
          </p>
        </div>
      </section>

      {/* SECTION 18 — FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <a className="nav-brand" href="#top">
              <Image src="/images/logo.png" alt="Abdullah Digital Academy logo" width={36} height={36} />
              <span className="nav-brand-text">
                <strong>Abdullah Digital Academy</strong>
                <span>In affiliate with Jerryminds</span>
              </span>
            </a>
            <nav className="footer-links" aria-label="Footer">
              <a href="#about">About</a>
              <a href="#learn">What You Learn</a>
              <a href="#faq">FAQ</a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">Contact</a>
            </nav>
            <div className="footer-social">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.9.9-2.7-.2-.3A8 8 0 1 1 12 20zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.7.9-.1.1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4 0-.1-.5-1.3-.7-1.7-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.4.6.2 1 .4 1.4.5.6.2 1.1.2 1.5.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.2z" />
                </svg>
              </a>
            </div>
          </div>
          <p className="footer-disclosure">
            <strong style={{ color: "var(--color-text)" }}>Affiliate disclosure:</strong> This page contains affiliate
            links. We may earn a commission if you purchase through our link, at no extra cost to you.
            <br />
            Abdullah Digital Academy is an independent affiliate partner of Jerryminds Online Academy. Results vary and
            are not guaranteed.
            <br />
            © {new Date().getFullYear()} Abdullah Digital Academy. All rights reserved. · Privacy Policy · Terms
          </p>
        </div>
      </footer>
    </>
  );
}