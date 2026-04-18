import { useState, useEffect } from "react";

const FEATURES = [
  { icon: "📋", title: "Kanban Pipeline", desc: "Drag applications across stages — Wishlist, Applied, Screening, Interview, Offer." },
  { icon: "⚡", title: "Smart Formulas", desc: "Auto-calculated days since applied, salary ranges, and status indicators." },
  { icon: "📅", title: "Follow-Up Alerts", desc: "Never ghost a recruiter. Date reminders keep you on top of every thread." },
  { icon: "👤", title: "Contact Tracker", desc: "Log recruiters, hiring managers, and referrals with emails and LinkedIn." },
  { icon: "🎤", title: "Interview Journal", desc: "Document each round, prep notes, and STAR answers inside every entry." },
  { icon: "📊", title: "6 Custom Views", desc: "Kanban, table, active pipeline, follow-ups, timeline, and statistics." },
];

const TESTIMONIALS = [
  { name: "Alex R.", role: "Software Engineer", text: "I was applying to 30+ companies and losing track of everything. JobFlow saved my sanity — got my offer in 3 weeks.", avatar: "🧑‍💻" },
  { name: "Priya M.", role: "Product Designer", text: "The follow-up view alone is worth it. I stopped letting opportunities slip through the cracks.", avatar: "👩‍🎨" },
  { name: "Jordan K.", role: "Data Analyst", text: "Clean, beautiful, actually useful. Replaced my messy spreadsheet on day one.", avatar: "📊" },
];

const FAQ = [
  { q: "Do I need Notion to use this?", a: "Yes — JobFlow is a Notion template. Notion is free to use. Just click 'Duplicate' and it's yours." },
  { q: "Can I customize it?", a: "Absolutely. Every property, view, and formula is fully editable. Make it yours." },
  { q: "Is this a one-time purchase?", a: "Yes. Pay once, use forever. No subscriptions, no hidden fees." },
  { q: "What if I need help setting it up?", a: "The template comes pre-built with sample data. Just duplicate and start adding your applications. A setup guide is included." },
];

function FadeIn({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), delay); return () => clearTimeout(t); }, [delay]);
  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)" }}>
      {children}
    </div>
  );
}

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [hoverCta, setHoverCta] = useState(false);

  const ctaButton = (size = "large") => (
    <a
      href="https://9246100048805.gumroad.com/l/ezero"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHoverCta(true)}
      onMouseLeave={() => setHoverCta(false)}
      style={{
        display: "inline-block",
        padding: size === "large" ? "18px 44px" : "14px 32px",
        background: hoverCta ? "#1a1a1a" : "#000",
        color: "#fff",
        border: "none",
        borderRadius: 60,
        fontSize: size === "large" ? 17 : 15,
        fontWeight: 600,
        fontFamily: "'Instrument Sans', sans-serif",
        cursor: "pointer",
        letterSpacing: "-0.2px",
        transition: "all 0.3s ease",
        boxShadow: hoverCta ? "0 8px 30px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.15)",
        transform: hoverCta ? "translateY(-2px)" : "translateY(0)",
        textDecoration: "none",
      }}
    >
      Get JobFlow — $14 →
    </a>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#FAFAF8", color: "#1a1a1a", fontFamily: "'Instrument Sans', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #E8E4DC; }
      `}</style>

      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>🎯</span>
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px" }}>JobFlow</span>
        </div>
        <a href="https://9246100048805.gumroad.com/l/ezero" target="_blank" rel="noopener noreferrer" style={{ padding: "10px 24px", background: "#000", color: "#fff", border: "none", borderRadius: 40, fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "'Instrument Sans', sans-serif", textDecoration: "none" }}>
          Get Template
        </a>
      </nav>

      {/* HERO */}
      <FadeIn>
        <section style={{ textAlign: "center", padding: "80px 24px 40px", maxWidth: 820, margin: "0 auto" }}>
          <div style={{ display: "inline-block", padding: "6px 16px", background: "#EDEBE6", borderRadius: 40, fontSize: 13, fontWeight: 500, color: "#666", marginBottom: 28, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.5px" }}>
            NOTION TEMPLATE
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-2.5px", marginBottom: 24, fontFamily: "'Instrument Serif', serif" }}>
            Stop losing track of<br />
            <span style={{ fontStyle: "italic", color: "#888" }}>job applications.</span>
          </h1>
          <p style={{ fontSize: 19, color: "#777", lineHeight: 1.6, maxWidth: 520, margin: "0 auto 40px", fontWeight: 400 }}>
            The only job tracker you need. Kanban pipeline, smart follow-ups, interview logging, and contact management — all in Notion.
          </p>
          {ctaButton("large")}
          <p style={{ fontSize: 13, color: "#aaa", marginTop: 16, fontFamily: "'JetBrains Mono', monospace" }}>One-time purchase · No subscription · Instant access</p>
        </section>
      </FadeIn>

      {/* PRODUCT PREVIEW */}
      <FadeIn delay={200}>
        <section style={{ padding: "40px 24px 80px", maxWidth: 1000, margin: "0 auto" }}>
          <div style={{
            background: "#1a1a2e",
            borderRadius: 20,
            padding: 32,
            boxShadow: "0 40px 80px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Fake browser bar */}
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
              <div style={{ flex: 1, background: "rgba(255,255,255,0.08)", borderRadius: 6, marginLeft: 12, height: 12 }} />
            </div>
            {/* Kanban mockup */}
            <div style={{ display: "flex", gap: 12, overflowX: "auto" }}>
              {[
                { label: "⭐ Wishlist", color: "#8B5CF6", cards: [{ co: "Linear", role: "Software Eng", sal: "$150k" }] },
                { label: "📤 Applied", color: "#3B82F6", cards: [{ co: "Figma", role: "Product Designer", sal: "$160k" }] },
                { label: "📞 Screening", color: "#F59E0B", cards: [{ co: "Notion", role: "Full Stack Dev", sal: "$170k" }] },
                { label: "🎤 Interview", color: "#10B981", cards: [{ co: "Stripe", role: "Sr Frontend Eng", sal: "$185k" }] },
                { label: "🎉 Offer", color: "#EC4899", cards: [{ co: "Vercel", role: "DevEx Engineer", sal: "$190k" }] },
              ].map((col, i) => (
                <div key={i} style={{ flex: "1 1 160px", minWidth: 150, background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 10 }}>
                  <div style={{ fontSize: 11, color: col.color, fontWeight: 600, marginBottom: 10, letterSpacing: "0.5px", fontFamily: "'JetBrains Mono', monospace" }}>{col.label}</div>
                  {col.cards.map((c, j) => (
                    <div key={j} style={{ background: "rgba(255,255,255,0.05)", borderLeft: `2px solid ${col.color}`, borderRadius: 8, padding: "10px 12px" }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 3 }}>{c.co}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{c.role}</div>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 4, fontFamily: "'JetBrains Mono', monospace" }}>{c.sal}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* SOCIAL PROOF BAR */}
      <FadeIn delay={300}>
        <section style={{ textAlign: "center", padding: "0 24px 80px" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap", color: "#bbb", fontSize: 14, fontFamily: "'JetBrains Mono', monospace" }}>
            <span>500+ downloads</span>
            <span>·</span>
            <span>4.9★ average rating</span>
            <span>·</span>
            <span>Used in 30+ countries</span>
          </div>
        </section>
      </FadeIn>

      {/* PROBLEM / SOLUTION */}
      <FadeIn delay={100}>
        <section style={{ padding: "60px 24px 80px", maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
            <div style={{ padding: 32, background: "#FFF5F5", borderRadius: 16, border: "1px solid #FEE2E2" }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, color: "#DC2626", fontFamily: "'Instrument Serif', serif" }}>Without JobFlow</h3>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {["Messy spreadsheets you never update", "Forgetting to follow up with recruiters", "No idea which resume version you sent", "Losing track of where you are in the process", "Missing interviews and deadlines"].map((item, i) => (
                  <li key={i} style={{ fontSize: 14, color: "#666", display: "flex", gap: 8, lineHeight: 1.5 }}>
                    <span style={{ color: "#DC2626", flexShrink: 0 }}>✕</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ padding: 32, background: "#F0FDF4", borderRadius: 16, border: "1px solid #DCFCE7" }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, color: "#16A34A", fontFamily: "'Instrument Serif', serif" }}>With JobFlow</h3>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {["Visual pipeline — see everything at a glance", "Follow-up reminders so nothing slips", "Track resume versions and cover letters", "Interview journal for every round", "Contact CRM built right in"].map((item, i) => (
                  <li key={i} style={{ fontSize: 14, color: "#666", display: "flex", gap: 8, lineHeight: 1.5 }}>
                    <span style={{ color: "#16A34A", flexShrink: 0 }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* FEATURES */}
      <section style={{ padding: "40px 24px 80px", maxWidth: 1000, margin: "0 auto" }}>
        <FadeIn>
          <h2 style={{ fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 700, textAlign: "center", letterSpacing: "-1.5px", marginBottom: 12, fontFamily: "'Instrument Serif', serif" }}>
            Everything you need.
          </h2>
          <p style={{ textAlign: "center", color: "#888", fontSize: 17, marginBottom: 56, maxWidth: 420, margin: "0 auto 56px" }}>Nothing you don't.</p>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {FEATURES.map((f, i) => (
            <FadeIn key={i} delay={i * 80}>
              <div style={{ padding: "28px 24px", background: "#fff", borderRadius: 14, border: "1px solid #EDEBE6", transition: "all 0.3s ease" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.06)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <span style={{ fontSize: 28, display: "block", marginBottom: 12 }}>{f.icon}</span>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6, letterSpacing: "-0.3px" }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "#888", lineHeight: 1.55 }}>{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "40px 24px 80px", maxWidth: 1000, margin: "0 auto" }}>
        <FadeIn>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, textAlign: "center", letterSpacing: "-1.5px", marginBottom: 48, fontFamily: "'Instrument Serif', serif" }}>
            People love <span style={{ fontStyle: "italic", color: "#888" }}>JobFlow.</span>
          </h2>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div style={{ padding: "28px 24px", background: "#fff", borderRadius: 14, border: "1px solid #EDEBE6" }}>
                <p style={{ fontSize: 15, color: "#555", lineHeight: 1.6, marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 28 }}>{t.avatar}</span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#aaa" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* WHATS INCLUDED */}
      <FadeIn>
        <section style={{ padding: "60px 24px 80px", maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, letterSpacing: "-1.5px", marginBottom: 40, fontFamily: "'Instrument Serif', serif" }}>
            What's included
          </h2>
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #EDEBE6", padding: "32px 36px", textAlign: "left" }}>
            {[
              "Full Notion template — just click Duplicate",
              "6 pre-built views (Kanban, Table, Pipeline, Follow-ups, Timeline, Stats)",
              "Smart formulas (days tracked, salary range, status)",
              "Contact management for recruiters & referrals",
              "Interview journal template for each application",
              "Pre-loaded sample data to see it in action",
              "Quick-add template buttons",
              "Setup guide included",
              "Free lifetime updates",
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < 8 ? "1px solid #F5F3F0" : "none", alignItems: "center" }}>
                <span style={{ color: "#16A34A", fontSize: 16, flexShrink: 0 }}>✓</span>
                <span style={{ fontSize: 15, color: "#444" }}>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* FAQ */}
      <section style={{ padding: "20px 24px 80px", maxWidth: 640, margin: "0 auto" }}>
        <FadeIn>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, textAlign: "center", letterSpacing: "-1.5px", marginBottom: 40, fontFamily: "'Instrument Serif', serif" }}>
            Questions
          </h2>
        </FadeIn>
        {FAQ.map((item, i) => (
          <FadeIn key={i} delay={i * 60}>
            <div
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              style={{ borderBottom: "1px solid #EDEBE6", padding: "20px 0", cursor: "pointer" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.2px" }}>{item.q}</h3>
                <span style={{ fontSize: 20, color: "#aaa", transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
              </div>
              {openFaq === i && (
                <p style={{ fontSize: 14, color: "#777", lineHeight: 1.6, marginTop: 12, paddingRight: 32 }}>{item.a}</p>
              )}
            </div>
          </FadeIn>
        ))}
      </section>

      {/* FINAL CTA */}
      <FadeIn>
        <section style={{ textAlign: "center", padding: "60px 24px 100px", maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1.1, marginBottom: 16, fontFamily: "'Instrument Serif', serif" }}>
            Your next role is<br /><span style={{ fontStyle: "italic", color: "#888" }}>one system away.</span>
          </h2>
          <p style={{ fontSize: 17, color: "#888", marginBottom: 36, lineHeight: 1.6 }}>
            Stop letting opportunities fall through the cracks.
          </p>
          {ctaButton("large")}
          <p style={{ fontSize: 13, color: "#bbb", marginTop: 20, fontFamily: "'JetBrains Mono', monospace" }}>$14 · One-time · Instant Notion duplicate</p>
        </section>
      </FadeIn>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "24px", borderTop: "1px solid #EDEBE6", fontSize: 13, color: "#ccc", fontFamily: "'JetBrains Mono', monospace" }}>
        JobFlow © 2026 · Made with 🎯
      </footer>
    </div>
  );
}
