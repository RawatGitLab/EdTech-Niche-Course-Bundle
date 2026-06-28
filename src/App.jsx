import { useState, useEffect, useRef } from "react";

const COURSES = [
  {
    id: 1,
    title: "DSA Bundle",
    emoji: "🧠",
    tagline: "Crack any coding interview",
    description: "Master Data Structures & Algorithms from scratch to advanced. Covers arrays, trees, graphs, dynamic programming, sorting, and real interview patterns used at top tech companies.",
    price: 799,
    originalPrice: 1999,
    color: "#6C3CE1",
    lightColor: "#EDE8FD",
    badge: "Interview Ready",
    topics: ["Arrays & Strings", "Trees & Graphs", "Dynamic Programming", "Sorting & Searching", "Interview Patterns", "500+ Problems"],
    students: "12,400+",
    hours: "48hrs",
    projects: "8",
    level: "Beginner → Advanced",
    downloadUrl: "https://bytemartdigital.com/a/downloads/-/491b52bebef13749/15f84eab7dcf8da7",
    fileName: "DSA Bundle By ByteMart.pdf",
  },
  {
    id: 2,
    title: "MERN Full Stack Kit",
    emoji: "🚀",
    tagline: "Build production-grade web apps",
    description: "Go from zero to full-stack developer with MongoDB, Express, React, and Node.js. Build 5 real-world apps including a marketplace, social network, and REST APIs.",
    price: 1199,
    originalPrice: 2999,
    color: "#0E7C53",
    lightColor: "#E1F5EE",
    badge: "Bestseller",
    topics: ["MongoDB & Mongoose", "Express.js REST APIs", "React with Hooks", "Node.js Backend", "JWT Auth & Security", "Deployment on AWS"],
    students: "18,200+",
    hours: "72hrs",
    projects: "5",
    level: "Intermediate",
    downloadUrl: "https://bytemartdigital.com/a/downloads/-/da33e86e09fde319/807ae0e564471278",
    fileName: "mern-full-stack-bytemart.pdf",
  },
  {
    id: 3,
    title: "Modern JavaScript Bundle",
    emoji: "⚡",
    tagline: "Master the language of the web",
    description: "Deep-dive into ES6+ features, async/await, closures, prototypes, modules, and the JavaScript runtime. Essential for any developer wanting to truly understand JS.",
    price: 599,
    originalPrice: 1499,
    color: "#C47A00",
    lightColor: "#FFF3CC",
    badge: "Most Popular",
    topics: ["ES6+ Features", "Closures & Scopes", "Async/Await & Promises", "Prototypes & OOP", "JS Runtime & Event Loop", "Browser APIs"],
    students: "24,100+",
    hours: "36hrs",
    projects: "10",
    level: "All Levels",
    downloadUrl: "https://bytemartdigital.com/a/downloads/-/d5248d31ae0e0913/16f5e1ea01a52843",
    fileName: "ByteMart_Javascript_Bundle.pdf",
  },
  {
    id: 4,
    title: "Git & GitHub Mastery",
    emoji: "🔧",
    tagline: "Collaborate like a pro developer",
    description: "Learn version control the right way — branching strategies, pull requests, CI/CD pipelines, resolving conflicts, and team workflows used in real companies.",
    price: 399,
    originalPrice: 999,
    color: "#B8361C",
    lightColor: "#FAECE7",
    badge: "Quick Win",
    topics: ["Git Internals", "Branching & Merging", "Pull Requests & Reviews", "CI/CD Pipelines", "GitHub Actions", "Team Workflows"],
    students: "9,800+",
    hours: "18hrs",
    projects: "4",
    level: "Beginner → Pro",
    downloadUrl: "https://bytemartdigital.com/a/downloads/-/87c4509fb1292c13/86614513c110bd91",
    fileName: "Git_GitHub_Mastery_Bundle.pdf",
  },
  {
    id: 5,
    title: "React Developer Mastery",
    emoji: "⚛️",
    tagline: "Build stunning UIs with React",
    description: "Everything you need to master React — hooks, context, performance optimization, testing, and state management with Redux Toolkit and Zustand.",
    price: 999,
    originalPrice: 2499,
    color: "#185FA5",
    lightColor: "#E6F1FB",
    badge: "New & Updated",
    topics: ["React Hooks Deep-Dive", "Context & State Mgmt", "Redux Toolkit & Zustand", "Performance & Memoization", "Testing with Vitest", "React 19 Features"],
    students: "15,600+",
    hours: "60hrs",
    projects: "6",
    level: "Intermediate → Advanced",
    downloadUrl: "https://bytemartdigital.com/a/downloads/-/110d0e5fd7ea94d0/a8f328d18de08d15",
    fileName: "React Developer Mastery Bundle By ByteMart.pdf",
  },
];

const BUNDLE_DEAL = {
  originalTotal: COURSES.reduce((s, c) => s + c.price, 0),
  bundlePrice: 2499,
};

function CountdownTimer() {
  const [time, setTime] = useState({ h: 4, m: 47, s: 23 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 4, m: 59, s: 59 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = n => String(n).padStart(2, "0");
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {[["h", time.h], ["m", time.m], ["s", time.s]].map(([label, val]) => (
        <div key={label} style={{ textAlign: "center" }}>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 6, padding: "4px 10px", fontFamily: "monospace", fontSize: 18, fontWeight: 700, color: "#fff", minWidth: 40 }}>
            {pad(val)}
          </div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", marginTop: 2 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

function StarRating({ n = 5 }) {
  return (
    <span style={{ color: "#FBBF24", fontSize: 13 }}>
      {"★".repeat(n)}{"☆".repeat(5 - n)}
    </span>
  );
}

function CourseCard({ course, onBuy }) {
  const [expanded, setExpanded] = useState(false);
  const discount = Math.round((1 - course.price / course.originalPrice) * 100);

  return (
    <div style={{
      background: "#fff",
      borderRadius: 20,
      overflow: "hidden",
      boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      transition: "transform 0.2s, box-shadow 0.2s",
      display: "flex",
      flexDirection: "column",
      border: "1px solid #f0f0f0",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.14)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)"; }}
    >
      {/* Top accent bar */}
      <div style={{ height: 5, background: course.color }} />

      {/* Header */}
      <div style={{ padding: "24px 24px 16px", background: course.lightColor }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
          <div style={{ fontSize: 40 }}>{course.emoji}</div>
          <span style={{
            background: course.color, color: "#fff", fontSize: 11, fontWeight: 700,
            padding: "4px 10px", borderRadius: 20, letterSpacing: 0.5, textTransform: "uppercase"
          }}>{course.badge}</span>
        </div>
        <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 700, color: "#1a1a1a" }}>{course.title}</h3>
        <p style={{ margin: 0, fontSize: 13, color: course.color, fontWeight: 600 }}>{course.tagline}</p>
      </div>

      {/* Body */}
      <div style={{ padding: "16px 24px", flex: 1 }}>
        <p style={{ margin: "0 0 16px", fontSize: 14, color: "#555", lineHeight: 1.6 }}>{course.description}</p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 16, marginBottom: 16, padding: "12px 0", borderTop: "1px solid #f0f0f0", borderBottom: "1px solid #f0f0f0" }}>
          {[
            ["👨‍🎓", course.students, "Students"],
            ["⏱️", course.hours, "Content"],
            ["🛠️", course.projects + " apps", "Projects"],
          ].map(([icon, val, lbl]) => (
            <div key={lbl} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#999", marginBottom: 2 }}>{icon} {lbl}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#222" }}>{val}</div>
            </div>
          ))}
        </div>

        {/* Topics */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>What's inside</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 8px" }}>
            {course.topics.slice(0, expanded ? 6 : 4).map(t => (
              <div key={t} style={{ fontSize: 12, color: "#444", display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ color: course.color, fontWeight: 700 }}>✓</span> {t}
              </div>
            ))}
          </div>
          {course.topics.length > 4 && (
            <button onClick={() => setExpanded(!expanded)}
              style={{ background: "none", border: "none", color: course.color, fontSize: 12, cursor: "pointer", marginTop: 6, padding: 0, fontWeight: 600 }}>
              {expanded ? "Show less ▲" : `+${course.topics.length - 4} more topics ▼`}
            </button>
          )}
        </div>

        <div style={{ fontSize: 12, color: "#888" }}>📊 Level: <strong style={{ color: "#444" }}>{course.level}</strong></div>
        <div style={{ marginTop: 4 }}><StarRating /> <span style={{ fontSize: 12, color: "#999" }}>4.9 (2,400+ reviews)</span></div>
      </div>

      {/* Price & CTA */}
      <div style={{ padding: "16px 24px 24px", borderTop: "1px solid #f4f4f4" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: "#1a1a1a" }}>₹{course.price.toLocaleString()}</span>
          <span style={{ fontSize: 15, color: "#bbb", textDecoration: "line-through" }}>₹{course.originalPrice.toLocaleString()}</span>
          <span style={{ background: "#dcfce7", color: "#15803d", fontSize: 12, fontWeight: 700, padding: "3px 8px", borderRadius: 20 }}>{discount}% off</span>
        </div>
        <button
          onClick={() => onBuy(course)}
          style={{
            width: "100%", padding: "14px", background: course.color, color: "#fff",
            border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer",
            transition: "opacity 0.2s, transform 0.15s",
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = "0.9"; e.currentTarget.style.transform = "scale(1.02)"; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "scale(1)"; }}
        >
          Buy & Download Now →
        </button>
        <div style={{ textAlign: "center", fontSize: 12, color: "#999", marginTop: 8 }}>🔒 Instant access · No subscription</div>
      </div>
    </div>
  );
}

function PaymentModal({ course, onClose, onSuccess }) {
  const [step, setStep] = useState("form"); // form | processing | success
  const [form, setForm] = useState({ name: "", email: "", card: "", expiry: "", cvv: "", upi: "" });
  const [method, setMethod] = useState("card");
  const [errors, setErrors] = useState({});

  const formatCard = v => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = v => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (method === "card") {
      if (form.card.replace(/\s/g, "").length < 16) e.card = "Enter a valid 16-digit card number";
      if (form.expiry.length < 5) e.expiry = "Enter expiry as MM/YY";
      if (form.cvv.length < 3) e.cvv = "Enter 3-digit CVV";
    }
    if (method === "upi" && !form.upi.includes("@")) e.upi = "Enter a valid UPI ID (e.g. name@upi)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = () => {
    if (!validate()) return;
    setStep("processing");
    setTimeout(() => setStep("success"), 2800);
  };

  const inputStyle = (err) => ({
    width: "100%", padding: "12px 14px", borderRadius: 10, fontSize: 15,
    border: `1.5px solid ${err ? "#ef4444" : "#e0e0e0"}`,
    outline: "none", boxSizing: "border-box", marginTop: 4,
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  });

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: "#fff", borderRadius: 24, maxWidth: 480, width: "100%",
        boxShadow: "0 20px 80px rgba(0,0,0,0.25)", overflow: "hidden",
        maxHeight: "90vh", overflowY: "auto",
      }}>
        {step === "form" && <>
          {/* Modal header */}
          <div style={{ background: course.lightColor, padding: "20px 24px", borderBottom: "1px solid #f0f0f0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13, color: "#888", marginBottom: 2 }}>Purchasing</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#1a1a1a" }}>{course.emoji} {course.title}</div>
              </div>
              <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#666", lineHeight: 1 }}>✕</button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
              <span style={{ fontSize: 24, fontWeight: 800, color: course.color }}>₹{course.price.toLocaleString()}</span>
              <span style={{ fontSize: 13, color: "#bbb", textDecoration: "line-through" }}>₹{course.originalPrice.toLocaleString()}</span>
              <span style={{ background: "#dcfce7", color: "#15803d", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 20 }}>
                {Math.round((1 - course.price / course.originalPrice) * 100)}% off
              </span>
            </div>
          </div>

          <div style={{ padding: "20px 24px" }}>
            {/* Name & Email */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Full name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Rahul Sharma" style={inputStyle(errors.name)} />
              {errors.name && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 3 }}>{errors.name}</div>}
            </div>
            <div style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Email address</label>
              <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="you@email.com" style={inputStyle(errors.email)} />
              {errors.email && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 3 }}>{errors.email}</div>}
              <div style={{ fontSize: 12, color: "#999", marginTop: 4 }}>Download link will be sent here</div>
            </div>

            {/* Payment method tabs */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#444", marginBottom: 10 }}>Payment method</div>
              <div style={{ display: "flex", gap: 8 }}>
                {[["card", "💳 Card"], ["upi", "📱 UPI"], ["netbanking", "🏦 Net Banking"]].map(([m, label]) => (
                  <button key={m} onClick={() => setMethod(m)} style={{
                    flex: 1, padding: "10px 8px", borderRadius: 10, fontSize: 12, fontWeight: 600,
                    border: method === m ? `2px solid ${course.color}` : "1.5px solid #e0e0e0",
                    background: method === m ? course.lightColor : "#fff",
                    color: method === m ? course.color : "#666",
                    cursor: "pointer", transition: "all 0.15s",
                  }}>{label}</button>
                ))}
              </div>
            </div>

            {method === "card" && (
              <>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Card number</label>
                  <input value={form.card} onChange={e => setForm({ ...form, card: formatCard(e.target.value) })}
                    placeholder="1234 5678 9012 3456" maxLength={19} style={inputStyle(errors.card)} />
                  {errors.card && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 3 }}>{errors.card}</div>}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Expiry</label>
                    <input value={form.expiry} onChange={e => setForm({ ...form, expiry: formatExpiry(e.target.value) })}
                      placeholder="MM/YY" maxLength={5} style={inputStyle(errors.expiry)} />
                    {errors.expiry && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 3 }}>{errors.expiry}</div>}
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>CVV</label>
                    <input value={form.cvv} type="password" onChange={e => setForm({ ...form, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })}
                      placeholder="•••" maxLength={3} style={inputStyle(errors.cvv)} />
                    {errors.cvv && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 3 }}>{errors.cvv}</div>}
                  </div>
                </div>
              </>
            )}
            {method === "upi" && (
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>UPI ID</label>
                <input value={form.upi} onChange={e => setForm({ ...form, upi: e.target.value })}
                  placeholder="yourname@paytm" style={inputStyle(errors.upi)} />
                {errors.upi && <div style={{ color: "#ef4444", fontSize: 12, marginTop: 3 }}>{errors.upi}</div>}
                <div style={{ fontSize: 12, color: "#999", marginTop: 4 }}>Works with PhonePe, GPay, Paytm & all UPI apps</div>
              </div>
            )}
            {method === "netbanking" && (
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "#444" }}>Select bank</label>
                <select style={{ ...inputStyle(false), marginTop: 4 }}>
                  <option>State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                </select>
              </div>
            )}

            {/* Trust badges */}
            <div style={{ display: "flex", gap: 12, marginBottom: 18, padding: "12px 0", borderTop: "1px solid #f4f4f4" }}>
              {["🔒 SSL Encrypted", "⚡ Instant Access", "💌 Email Delivery"].map(b => (
                <div key={b} style={{ flex: 1, textAlign: "center", fontSize: 11, color: "#888", fontWeight: 500 }}>{b}</div>
              ))}
            </div>

            <button onClick={handlePay} style={{
              width: "100%", padding: "15px", background: course.color, color: "#fff",
              border: "none", borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: "pointer",
              transition: "opacity 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              Pay ₹{course.price.toLocaleString()} & Get Instant Access
            </button>
          </div>
        </>}

        {step === "processing" && (
          <div style={{ padding: 48, textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 20 }}>
              <span style={{ display: "inline-block", animation: "spin 1s linear infinite" }}>⏳</span>
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#1a1a1a", marginBottom: 8 }}>Processing payment…</div>
            <div style={{ fontSize: 14, color: "#888" }}>Please don't close this window</div>
            <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
          </div>
        )}

        {step === "success" && (
          <div style={{ padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>🎉</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#1a1a1a", marginBottom: 8 }}>Payment Successful!</div>
            <div style={{ fontSize: 14, color: "#555", marginBottom: 6 }}>
              Your <strong>{course.title}</strong> download link has been sent to
            </div>
            <div style={{ fontSize: 15, color: course.color, fontWeight: 700, marginBottom: 20 }}>{form.email}</div>
            <div style={{
              background: course.lightColor, borderRadius: 12, padding: "16px 20px", marginBottom: 24,
              border: `1px solid ${course.color}33`
            }}>
              <div style={{ fontSize: 13, color: "#666", marginBottom: 4 }}>Order ID</div>
              <div style={{ fontFamily: "monospace", fontSize: 14, fontWeight: 700, color: "#222" }}>
                ORD-{Math.random().toString(36).slice(2, 10).toUpperCase()}
              </div>
            </div>
            <button onClick={() => {
              onSuccess();
              if (course.downloadUrl) {
                window.open(course.downloadUrl, "_blank");
              }
              onClose();
            }} style={{
              width: "100%", padding: "14px", background: course.color, color: "#fff",
              border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer",
            }}>
              ⬇️ Download Course Bundle
            </button>
            {course.downloadUrl && (
              <div style={{ marginTop: 10, textAlign: "center" }}>
                <a href={course.downloadUrl} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: 12, color: course.color, textDecoration: "underline" }}>
                  {course.fileName || "Click here if download doesn't start"}
                </a>
              </div>
            )}
            {course.bundleDownloads && (
              <div style={{ marginTop: 14, background: "#f8f8fa", borderRadius: 12, padding: "14px 16px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#555", marginBottom: 10 }}>All 5 download links:</div>
                {course.bundleDownloads.map((dl, i) => (
                  <a key={i} href={dl.url} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: i < 4 ? "1px solid #eee" : "none", textDecoration: "none" }}>
                    <span style={{ fontSize: 14 }}>{COURSES[i]?.emoji}</span>
                    <span style={{ fontSize: 12, color: course.color, flex: 1 }}>{dl.name}</span>
                    <span style={{ fontSize: 11, color: "#999" }}>⬇️</span>
                  </a>
                ))}
              </div>
            )}
            <div style={{ fontSize: 12, color: "#aaa", marginTop: 6 }}>Check your inbox for the link too</div>
          </div>
        )}
      </div>
    </div>
  );
}

function BundleDeal({ onBuyAll }) {
  const discount = Math.round((1 - BUNDLE_DEAL.bundlePrice / BUNDLE_DEAL.originalTotal) * 100);
  return (
    <div style={{
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      borderRadius: 24, padding: "32px 36px", color: "#fff",
      position: "relative", overflow: "hidden", marginBottom: 60,
    }}>
      <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, background: "rgba(255,255,255,0.03)", borderRadius: "50%" }} />
      <div style={{ position: "absolute", bottom: -60, left: -20, width: 260, height: 260, background: "rgba(255,255,255,0.02)", borderRadius: "50%" }} />

      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", position: "relative" }}>
        <div style={{ flex: 1, minWidth: 260 }}>
          <div style={{ display: "inline-block", background: "#FBBF24", color: "#78350F", fontSize: 12, fontWeight: 800, padding: "4px 12px", borderRadius: 20, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>
            🔥 Best Value Deal
          </div>
          <h2 style={{ margin: "0 0 8px", fontSize: 26, fontWeight: 800, lineHeight: 1.2 }}>All 5 Courses Bundle</h2>
          <p style={{ margin: "0 0 16px", color: "rgba(255,255,255,0.7)", fontSize: 14, lineHeight: 1.6 }}>
            Get every course at a massive discount. One payment, lifetime access, everything included.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {COURSES.map(c => (
              <span key={c.id} style={{ background: "rgba(255,255,255,0.1)", borderRadius: 20, padding: "4px 12px", fontSize: 12, color: "rgba(255,255,255,0.85)" }}>
                {c.emoji} {c.title.split(" ")[0]}
              </span>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>Total value</div>
          <div style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", textDecoration: "line-through", marginBottom: 4 }}>
            ₹{BUNDLE_DEAL.originalTotal.toLocaleString()}
          </div>
          <div style={{ fontSize: 42, fontWeight: 900, color: "#FBBF24", lineHeight: 1, marginBottom: 4 }}>
            ₹{BUNDLE_DEAL.bundlePrice.toLocaleString()}
          </div>
          <div style={{ background: "#22c55e", color: "#fff", fontSize: 13, fontWeight: 700, padding: "4px 14px", borderRadius: 20, marginBottom: 16, display: "inline-block" }}>
            {discount}% off · Save ₹{(BUNDLE_DEAL.originalTotal - BUNDLE_DEAL.bundlePrice).toLocaleString()}
          </div>
          <br />
          <button onClick={onBuyAll} style={{
            background: "#FBBF24", color: "#78350F", border: "none", borderRadius: 12,
            padding: "14px 28px", fontSize: 15, fontWeight: 800, cursor: "pointer",
            transition: "transform 0.15s, box-shadow 0.15s",
            boxShadow: "0 4px 20px rgba(251,191,36,0.4)",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(251,191,36,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(251,191,36,0.4)"; }}
          >
            Get All 5 Courses →
          </button>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const list = [
    { name: "Ankit Mehra", role: "SDE at Flipkart", course: "DSA Bundle", text: "Cleared 6 coding rounds back-to-back. The DP section alone is worth 10x the price.", avatar: "AM" },
    { name: "Priya Nair", role: "Full Stack Dev", course: "MERN Full Stack Kit", text: "I had zero backend experience. Landed my first developer job 3 months after finishing this.", avatar: "PN" },
    { name: "Sahil Verma", role: "Frontend Engineer", course: "React Mastery", text: "Finally understood hooks, memo, and performance. This is the course I wish I had 2 years ago.", avatar: "SV" },
  ];
  return (
    <div style={{ marginBottom: 60 }}>
      <h2 style={{ textAlign: "center", fontSize: 26, fontWeight: 800, color: "#1a1a1a", marginBottom: 8 }}>Students who levelled up</h2>
      <p style={{ textAlign: "center", color: "#888", marginBottom: 32, fontSize: 15 }}>Over 60,000 developers have taken these courses</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
        {list.map(t => (
          <div key={t.name} style={{ background: "#fff", borderRadius: 16, padding: "20px 22px", boxShadow: "0 2px 16px rgba(0,0,0,0.07)", border: "1px solid #f0f0f0" }}>
            <StarRating />
            <p style={{ fontSize: 14, color: "#333", lineHeight: 1.65, margin: "10px 0 16px", fontStyle: "italic" }}>"{t.text}"</p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#1a1a2e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>{t.avatar}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1a1a" }}>{t.name}</div>
                <div style={{ fontSize: 12, color: "#888" }}>{t.role} · <span style={{ color: "#6C3CE1" }}>{t.course}</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  const items = [
    ["How do I get the course after payment?", "Within seconds of payment, you'll receive an email with a secure download link. The file is a ZIP bundle you can open on any device."],
    ["Is this a one-time payment?", "Yes. Pay once, download it, and it's yours forever. No subscriptions, no hidden fees."],
    ["What formats are included?", "All courses include video lectures (MP4), PDF notes, code files, and exercises. Everything in one ZIP."],
    ["Can I get a refund?", "We offer a full refund within 7 days if you're not satisfied — no questions asked."],
    ["Do I need any prerequisites?", "Each course page mentions the level. The DSA and JavaScript bundles are beginner-friendly; React and MERN assume basic JS knowledge."],
  ];
  return (
    <div style={{ marginBottom: 60 }}>
      <h2 style={{ textAlign: "center", fontSize: 26, fontWeight: 800, color: "#1a1a1a", marginBottom: 32 }}>Common questions</h2>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        {items.map(([q, a], i) => (
          <div key={i} style={{ borderBottom: "1px solid #f0f0f0", padding: "0" }}>
            <button onClick={() => setOpen(open === i ? null : i)} style={{
              width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "16px 4px", background: "none", border: "none", cursor: "pointer", textAlign: "left",
              fontSize: 15, fontWeight: 600, color: "#1a1a1a",
            }}>
              {q}
              <span style={{ fontSize: 18, color: "#888", marginLeft: 12, flexShrink: 0 }}>{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <div style={{ fontSize: 14, color: "#555", lineHeight: 1.7, padding: "0 4px 16px" }}>{a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [buying, setBuying] = useState(null);
  const [purchased, setPurchased] = useState([]);

  const bundleCourse = {
    id: 0, title: "All 5 Courses Bundle", emoji: "🎓",
    color: "#0f3460", lightColor: "#e8edf5",
    price: BUNDLE_DEAL.bundlePrice, originalPrice: BUNDLE_DEAL.originalTotal,
    downloadUrl: null, // bundle opens all 5 links
    bundleDownloads: COURSES.map(c => ({ url: c.downloadUrl, name: c.fileName })),
  };

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", background: "#f8f8fa", minHeight: "100vh" }}>
      {/* Sticky top banner */}
      <div style={{ background: "#1a1a2e", color: "#fff", textAlign: "center", padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>⚡ Limited-time offer — prices go up when the timer hits zero</span>
        <CountdownTimer />
      </div>

      {/* Header */}
      <header style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, background: "#1a1a2e", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📚</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, color: "#1a1a1a", lineHeight: 1 }}>DevCourses</div>
            <div style={{ fontSize: 11, color: "#888" }}>by developers, for developers</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ fontSize: 13, color: "#555" }}>🔒 Secure checkout</div>
          {purchased.length > 0 && (
            <div style={{ background: "#dcfce7", color: "#15803d", fontSize: 12, fontWeight: 700, padding: "6px 12px", borderRadius: 20 }}>
              ✓ {purchased.length} course{purchased.length > 1 ? "s" : ""} purchased
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section style={{ background: "linear-gradient(160deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ display: "inline-block", background: "rgba(255,255,255,0.1)", borderRadius: 20, padding: "6px 16px", fontSize: 13, marginBottom: 20, color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.15)" }}>
            👇 5 premium bundles · No fluff · Lifetime access
          </div>
          <h1 style={{ margin: "0 0 16px", fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 900, lineHeight: 1.15 }}>
            Go from learner to<br />
            <span style={{ color: "#FBBF24" }}>hired developer</span>
          </h1>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", maxWidth: 520, margin: "0 auto 28px", lineHeight: 1.7 }}>
            Handpicked, deeply practical course bundles that teach you exactly what the industry demands — not textbook theory.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            {[["60K+", "Students"], ["4.9★", "Average rating"], ["190+", "Hours of content"], ["7 days", "Money back"]].map(([val, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#FBBF24" }}>{val}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px" }}>

        {/* Bundle deal */}
        <BundleDeal onBuyAll={() => setBuying(bundleCourse)} />

        {/* Course grid */}
        <div style={{ marginBottom: 60 }}>
          <h2 style={{ textAlign: "center", fontSize: 26, fontWeight: 800, color: "#1a1a1a", marginBottom: 6 }}>Or pick the course you need</h2>
          <p style={{ textAlign: "center", color: "#888", marginBottom: 36, fontSize: 15 }}>Each bundle is self-contained and includes lifetime access</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {COURSES.map(c => (
              <div key={c.id} style={{ position: "relative" }}>
                {purchased.includes(c.id) && (
                  <div style={{ position: "absolute", top: 12, right: 12, zIndex: 10, background: "#22c55e", color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20 }}>
                    ✓ Purchased
                  </div>
                )}
                <CourseCard course={c} onBuy={course => setBuying(course)} />
              </div>
            ))}
          </div>
        </div>

        {/* Why trust us */}
        <div style={{ background: "#fff", borderRadius: 24, padding: "36px 32px", marginBottom: 60, boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}>
          <h2 style={{ textAlign: "center", fontSize: 22, fontWeight: 800, color: "#1a1a1a", marginBottom: 28 }}>Everything you get</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
            {[
              ["📦", "Downloadable ZIP", "All content in one file you keep forever"],
              ["🎥", "HD Video Lectures", "Recorded in studio quality, not a webcam"],
              ["📄", "PDF Notes & Cheatsheets", "Print them or refer on screen"],
              ["💻", "All Source Code", "Clone and run every project instantly"],
              ["♾️", "Lifetime Access", "Pay once, use it for your entire career"],
              ["🔐", "7-Day Refund", "Not happy? Full refund, no questions"],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <div style={{ fontSize: 28, flexShrink: 0 }}>{icon}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", marginBottom: 3 }}>{title}</div>
                  <div style={{ fontSize: 13, color: "#777", lineHeight: 1.5 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Testimonials />
        <FAQ />

        {/* Final CTA */}
        <div style={{ background: "linear-gradient(135deg, #6C3CE1, #185FA5)", borderRadius: 24, padding: "40px 32px", textAlign: "center", color: "#fff" }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>🚀</div>
          <h2 style={{ margin: "0 0 10px", fontSize: 26, fontWeight: 800 }}>Ready to invest in your career?</h2>
          <p style={{ color: "rgba(255,255,255,0.75)", marginBottom: 24, fontSize: 15 }}>Join 60,000+ developers who didn't wait for the "right time".</p>
          <button onClick={() => setBuying(bundleCourse)} style={{
            background: "#FBBF24", color: "#78350F", border: "none", borderRadius: 12,
            padding: "16px 36px", fontSize: 16, fontWeight: 800, cursor: "pointer",
            boxShadow: "0 4px 20px rgba(251,191,36,0.5)", transition: "transform 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            Get All 5 Courses for ₹2,499 →
          </button>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 12 }}>💳 Card · UPI · Net Banking · 7-day refund</div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ background: "#1a1a2e", color: "rgba(255,255,255,0.5)", textAlign: "center", padding: "24px", fontSize: 13 }}>
        © 2025 DevCourses · All payments are secure & encrypted · support@devcourses.in
      </footer>

      {/* Payment modal */}
      {buying && (
        <PaymentModal
          course={buying}
          onClose={() => setBuying(null)}
          onSuccess={() => {
            if (buying.id === 0) {
              setPurchased(COURSES.map(c => c.id));
              // Open all 5 download links for bundle
              if (buying.bundleDownloads) {
                buying.bundleDownloads.forEach((dl, i) => {
                  setTimeout(() => window.open(dl.url, "_blank"), i * 600);
                });
              }
            } else {
              setPurchased(prev => [...new Set([...prev, buying.id])]);
            }
            setBuying(null);
          }}
        />
      )}
    </div>
  );
}
