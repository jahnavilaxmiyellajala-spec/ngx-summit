import { useState, useEffect, useRef } from "react";

// ─── COUNTDOWN HOOK ───────────────────────────────────────────────────────────
function useCountdown(targetDate) {
  const calculate = () => {
    const diff = new Date(targetDate) - new Date();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calculate);
  useEffect(() => {
    const id = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(id);
  }, []); // eslint-disable-line
  return time;
}

// ─── SCROLL HOOK ─────────────────────────────────────────────────────────────
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const fn = () => setY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return y;
}

// ─── WINDOW WIDTH HOOK ───────────────────────────────────────────────────────
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const fn = () => setWidth(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return width;
}

// ─── SCROLL ANIMATION HOOK ───────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── ANIMATED SECTION WRAPPER ─────────────────────────────────────────────────
function AnimatedSection({ children, animation = "fade-up", delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  const transform = visible
    ? "none"
    : animation === "fade-up" ? "translateY(50px)"
    : animation === "fade-left" ? "translateX(-50px)"
    : animation === "fade-right" ? "translateX(50px)"
    : "scale(0.92)";
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform,
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── ANIMATED BACKGROUND ─────────────────────────────────────────────────────
function AnimatedBackground() {
  const shapes = [
    { size: 80, color: "#FF6B35", top: "10%", left: "5%", duration: 12, delay: 0, type: "circle" },
    { size: 50, color: "#00D4FF", top: "20%", left: "88%", duration: 10, delay: 2, type: "square" },
    { size: 100, color: "#FF6B35", top: "60%", left: "3%", duration: 14, delay: 1, type: "circle" },
    { size: 40, color: "#FFD700", top: "75%", left: "92%", duration: 9, delay: 3, type: "triangle" },
    { size: 60, color: "#B45FFF", top: "40%", left: "95%", duration: 11, delay: 0.5, type: "circle" },
    { size: 35, color: "#00D4FF", top: "85%", left: "10%", duration: 13, delay: 2.5, type: "square" },
    { size: 70, color: "#FFD700", top: "30%", left: "1%", duration: 16, delay: 1.5, type: "circle" },
    { size: 45, color: "#FF6B35", top: "50%", left: "97%", duration: 8, delay: 4, type: "square" },
  ];

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {shapes.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            opacity: 0.06,
            borderRadius: s.type === "circle" ? "50%" : s.type === "square" ? "12px" : "4px",
            background: s.type === "triangle"
              ? "transparent"
              : `radial-gradient(circle, ${s.color}, transparent)`,
            border: s.type === "triangle" ? `${s.size / 2}px solid transparent` : "none",
            borderBottom: s.type === "triangle" ? `${s.size}px solid ${s.color}` : undefined,
            animation: `floatShape ${s.duration}s ease-in-out ${s.delay}s infinite alternate`,
          }}
        />
      ))}

      {/* Animated orbs / glows */}
      <div style={{ position: "absolute", top: "15%", right: "10%", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.07), transparent 70%)", animation: "orbPulse 8s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "20%", left: "8%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(180,95,255,0.07), transparent 70%)", animation: "orbPulse 10s ease-in-out 2s infinite" }} />
      <div style={{ position: "absolute", top: "50%", left: "45%", width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,215,0,0.05), transparent 70%)", animation: "orbPulse 12s ease-in-out 1s infinite" }} />

      {/* Animated grid lines */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,107,53,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,53,0.03) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        animation: "gridShift 20s linear infinite",
      }} />
    </div>
  );
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SPEAKERS = [
  {
    name: "Aria Voss",
    role: "Chief AI Strategist · OpenMind Labs",
    talk: "The Sentient Interface: Designing for Emotional AI",
    bio: "Aria has architected AI products used by 200M+ people. Former MIT Media Lab researcher turned startup founder, she champions human-centered machine intelligence.",
    time: "10:00 AM",
    color: "#FF6B35",
    emoji: "🧠",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Rajan Mehta",
    role: "Co-founder · Fractal Systems",
    talk: "Distributed Futures: Building Web4 Infrastructure",
    bio: "Rajan is a full-stack protocol designer with 3 successful exits. He authored the 'Mesh Manifesto' — a framework adopted by 40+ Web3 projects globally.",
    time: "11:30 AM",
    color: "#00D4FF",
    emoji: "⚡",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Zoe Blackwell",
    role: "UX Director · Phantom Design Studio",
    talk: "Motion as Meaning: Animation Psychology in Products",
    bio: "Zoe's motion design work has won 12 international awards. She consults for Fortune 500 brands to encode brand emotion through micro-interactions.",
    time: "2:00 PM",
    color: "#B45FFF",
    emoji: "✨",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
  },
  {
    name: "Cyrus Khan",
    role: "Founder · DeepStack Ventures",
    talk: "The $10M Product: Zero-to-Scale in 18 Months",
    bio: "Cyrus scaled three SaaS products from zero to $10M ARR. He now invests in and mentors early-stage technical founders across Southeast Asia.",
    time: "3:30 PM",
    color: "#FFD700",
    emoji: "🚀",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
  },
];

const TICKETS = [
  {
    id: "spark",
    label: "SPARK",
    price: 1499,
    color: "#FF6B35",
    perks: ["1-Day Access", "Digital Swag Kit", "Networking Lounge", "Recordings (30 days)"],
    badge: null,
  },
  {
    id: "ignite",
    label: "IGNITE",
    price: 2999,
    color: "#00D4FF",
    perks: ["2-Day Full Access", "Physical Swag Box", "VIP Lounge Access", "All Recordings (Lifetime)", "Workshop Seats"],
    badge: "MOST POPULAR",
  },
  {
    id: "blaze",
    label: "BLAZE",
    price: 5999,
    color: "#FFD700",
    perks: ["2-Day Full Access", "1-on-1 Speaker Sessions", "Front-Row Reserved Seating", "Lifetime Recordings", "Exclusive After-Party", "Priority Workshops"],
    badge: "PREMIUM",
  },
];

const SCHEDULE = [
  { time: "9:00 AM", title: "Doors Open & Networking Breakfast", type: "break" },
  { time: "10:00 AM", title: "Keynote: The Sentient Interface", speaker: "Aria Voss", type: "talk" },
  { time: "11:30 AM", title: "Tech Talk: Distributed Futures", speaker: "Rajan Mehta", type: "talk" },
  { time: "1:00 PM", title: "Lunch Break & Sponsor Showcase", type: "break" },
  { time: "2:00 PM", title: "Design Lab: Motion as Meaning", speaker: "Zoe Blackwell", type: "workshop" },
  { time: "3:30 PM", title: "Fireside Chat: The $10M Product", speaker: "Cyrus Khan", type: "talk" },
  { time: "5:00 PM", title: "Closing Ceremony & Blaze Afterparty", type: "break" },
];

// ─── FLIP DIGIT ───────────────────────────────────────────────────────────────
function FlipDigit({ value, label }) {
  const [prev, setPrev] = useState(value);
  const [flip, setFlip] = useState(false);
  useEffect(() => {
    if (value !== prev) {
      setFlip(true);
      const t = setTimeout(() => { setPrev(value); setFlip(false); }, 300);
      return () => clearTimeout(t);
    }
  }, [value, prev]);
  const display = String(value).padStart(2, "0");
  return (
    <div style={{ textAlign: "center", minWidth: 60 }}>
      <div style={{
        background: "linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)",
        border: "1px solid rgba(255,107,53,0.3)",
        borderRadius: 10,
        padding: "10px 6px",
        boxShadow: "0 0 30px rgba(255,107,53,0.15)",
        animation: "countdownPulse 2s ease-in-out infinite",
      }}>
        <div style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: "clamp(1.6rem, 5vw, 3rem)",
          fontWeight: 900,
          color: "#FF6B35",
          lineHeight: 1,
          transform: flip ? "translateY(-4px)" : "translateY(0)",
          transition: "transform 0.3s ease",
          textShadow: "0 0 20px rgba(255,107,53,0.6)",
        }}>{display}</div>
      </div>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: "0.55rem",
        letterSpacing: "0.15em",
        color: "rgba(255,255,255,0.4)",
        marginTop: 6,
        textTransform: "uppercase",
      }}>{label}</div>
    </div>
  );
}

// ─── REGISTRATION FORM WITH VALIDATION ───────────────────────────────────────
function RegistrationForm({ selectedTicket, onClose }) {
  const [step, setStep] = useState(1);
  const [ticket, setTicket] = useState(selectedTicket || "ignite");
  const [form, setForm] = useState({ name: "", email: "", phone: "", org: "" });
  const [payment, setPayment] = useState({ card: "", expiry: "", cvv: "", name: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const chosen = TICKETS.find(t => t.id === ticket);
  const steps = ["Ticket", "Details", "Payment", "Confirm"];

  const validateStep2 = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit number";
    return e;
  };

  const validateStep3 = () => {
    const e = {};
    if (!payment.name.trim()) e.name = "Cardholder name is required";
    if (!payment.card.trim()) e.card = "Card number is required";
    else if (payment.card.replace(/\s/g, "").length < 16) e.card = "Enter a valid 16-digit card number";
    if (!payment.expiry.trim()) e.expiry = "Expiry date is required";
    else if (!/^\d{2}\/\d{2}$/.test(payment.expiry)) e.expiry = "Format: MM/YY";
    if (!payment.cvv.trim()) e.cvv = "CVV is required";
    else if (payment.cvv.length < 3) e.cvv = "Enter a valid CVV";
    return e;
  };

  const handleNext = () => {
    if (step === 2) {
      const e = validateStep2();
      if (Object.keys(e).length > 0) { setErrors(e); return; }
    }
    if (step === 3) {
      const e = validateStep3();
      if (Object.keys(e).length > 0) { setErrors(e); return; }
    }
    setErrors({});
    setStep(s => s + 1);
  };

  if (done) return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <div style={{ fontSize: "3.5rem", marginBottom: 16, animation: "bounceIn 0.6s ease" }}>🎉</div>
      <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2.2rem", color: "#FF6B35", letterSpacing: "0.1em" }}>YOU'RE IN!</div>
      <div style={{ color: "rgba(255,255,255,0.6)", marginTop: 8, fontSize: "0.9rem" }}>
        Confirmation sent to <span style={{ color: "#00D4FF" }}>{form.email}</span>
      </div>
      <div style={{ margin: "24px auto", padding: "16px 24px", background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.3)", borderRadius: 12, display: "inline-block" }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "1.4rem", color: "#FFD700", letterSpacing: "0.3em" }}>
          NGX-{Math.random().toString(36).substring(2, 8).toUpperCase()}
        </div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.7rem", marginTop: 4 }}>Your Ticket ID</div>
      </div>
      <button onClick={onClose} style={{ display: "block", margin: "0 auto", padding: "12px 32px", background: "#FF6B35", border: "none", borderRadius: 8, color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, cursor: "pointer", fontSize: "1rem" }}>Close</button>
    </div>
  );

  const inputStyle = (key) => ({
    width: "100%",
    background: errors[key] ? "rgba(255,80,80,0.08)" : "rgba(255,255,255,0.05)",
    border: `1px solid ${errors[key] ? "#ff5050" : "rgba(255,255,255,0.1)"}`,
    borderRadius: 8,
    padding: "12px 16px",
    color: "#fff",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.95rem",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  });

  const labelStyle = {
    display: "block",
    fontSize: "0.65rem",
    letterSpacing: "0.15em",
    color: "rgba(255,255,255,0.4)",
    marginBottom: 6,
    textTransform: "uppercase",
    fontFamily: "'Space Mono', monospace",
  };

  const errorStyle = {
    color: "#ff6b6b",
    fontSize: "0.72rem",
    marginTop: 4,
    fontFamily: "'DM Sans', sans-serif",
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
        {steps.map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center" }}>
            <div style={{ height: 3, borderRadius: 2, background: i + 1 <= step ? "#FF6B35" : "rgba(255,255,255,0.1)", marginBottom: 5, transition: "background 0.4s" }} />
            <div style={{ fontSize: "0.6rem", letterSpacing: "0.1em", color: i + 1 === step ? "#FF6B35" : "rgba(255,255,255,0.2)", textTransform: "uppercase", fontFamily: "'Space Mono', monospace" }}>{s}</div>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.6rem", color: "#fff", letterSpacing: "0.1em", marginBottom: 16 }}>CHOOSE YOUR PASS</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {TICKETS.map(t => (
              <div key={t.id} onClick={() => setTicket(t.id)} style={{ padding: "14px 18px", borderRadius: 10, border: `2px solid ${ticket === t.id ? t.color : "rgba(255,255,255,0.1)"}`, background: ticket === t.id ? `${t.color}15` : "rgba(255,255,255,0.03)", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.2s" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", color: t.color, letterSpacing: "0.1em" }}>{t.label}</span>
                    {t.badge && <span style={{ fontSize: "0.55rem", padding: "2px 7px", borderRadius: 20, background: t.color, color: "#000", fontWeight: 700, letterSpacing: "0.1em" }}>{t.badge}</span>}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{t.perks.slice(0, 2).join(" · ")}</div>
                </div>
                <div style={{ fontFamily: "'Orbitron', monospace", color: t.color, fontWeight: 900, fontSize: "1rem" }}>₹{t.price.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.6rem", color: "#fff", letterSpacing: "0.1em", marginBottom: 16 }}>YOUR DETAILS</div>
          {[["Full Name", "name", "text"], ["Email Address", "email", "email"], ["Phone Number", "phone", "tel"], ["Organisation", "org", "text"]].map(([label, key, type]) => (
            <div key={key} style={{ marginBottom: 14 }}>
              <label style={labelStyle}>{label}</label>
              <input type={type} value={form[key]} onChange={e => { setForm({ ...form, [key]: e.target.value }); if (errors[key]) setErrors({ ...errors, [key]: "" }); }} style={inputStyle(key)} placeholder={key === "phone" ? "10-digit mobile number" : ""} />
              {errors[key] && <div style={errorStyle}>⚠ {errors[key]}</div>}
            </div>
          ))}
        </div>
      )}

      {step === 3 && (
        <div>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.6rem", color: "#fff", letterSpacing: "0.1em", marginBottom: 6 }}>PAYMENT</div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", background: "rgba(255,107,53,0.1)", borderRadius: 8, marginBottom: 18, border: "1px solid rgba(255,107,53,0.2)" }}>
            <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem" }}>{chosen?.label} Pass</span>
            <span style={{ color: "#FF6B35", fontFamily: "'Orbitron', monospace", fontWeight: 700 }}>₹{chosen?.price.toLocaleString()}</span>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Cardholder Name</label>
            <input type="text" value={payment.name} onChange={e => { setPayment({ ...payment, name: e.target.value }); if (errors.name) setErrors({ ...errors, name: "" }); }} style={inputStyle("name")} />
            {errors.name && <div style={errorStyle}>⚠ {errors.name}</div>}
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={labelStyle}>Card Number</label>
            <input type="text" value={payment.card} maxLength={19} onChange={e => { const v = e.target.value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim(); setPayment({ ...payment, card: v }); if (errors.card) setErrors({ ...errors, card: "" }); }} style={inputStyle("card")} placeholder="•••• •••• •••• ••••" />
            {errors.card && <div style={errorStyle}>⚠ {errors.card}</div>}
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Expiry</label>
              <input type="text" value={payment.expiry} maxLength={5} onChange={e => { let v = e.target.value.replace(/\D/g, ""); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); setPayment({ ...payment, expiry: v }); if (errors.expiry) setErrors({ ...errors, expiry: "" }); }} style={inputStyle("expiry")} placeholder="MM/YY" />
              {errors.expiry && <div style={errorStyle}>⚠ {errors.expiry}</div>}
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>CVV</label>
              <input type="password" value={payment.cvv} maxLength={4} onChange={e => { setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, "") }); if (errors.cvv) setErrors({ ...errors, cvv: "" }); }} style={inputStyle("cvv")} placeholder="•••" />
              {errors.cvv && <div style={errorStyle}>⚠ {errors.cvv}</div>}
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.6rem", color: "#fff", letterSpacing: "0.1em", marginBottom: 16 }}>CONFIRM ORDER</div>
          {[["Pass Type", `${chosen?.label} — ₹${chosen?.price.toLocaleString()}`], ["Name", form.name], ["Email", form.email], ["Phone", form.phone], ["Organisation", form.org || "—"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem" }}>{k}</span>
              <span style={{ color: "#fff", fontSize: "0.85rem", fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        {step > 1 ? (
          <button onClick={() => { setStep(s => s - 1); setErrors({}); }} style={{ padding: "11px 22px", background: "transparent", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif", cursor: "pointer", fontSize: "0.9rem" }}>← Back</button>
        ) : <div />}
        <button onClick={() => step < 4 ? handleNext() : setDone(true)} style={{ padding: "11px 28px", background: "linear-gradient(135deg, #FF6B35, #ff8c5a)", border: "none", borderRadius: 8, color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, cursor: "pointer", fontSize: "0.9rem", boxShadow: "0 0 20px rgba(255,107,53,0.3)" }}>
          {step === 4 ? "🎟 Confirm & Pay" : "Continue →"}
        </button>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const scrollY = useScrollY();
  const width = useWindowWidth();
  const time = useCountdown("2026-05-15T09:00:00");
  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [openSchedule, setOpenSchedule] = useState(null);
  const [hoveredSpeaker, setHoveredSpeaker] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const isMobile = width < 768;
  const navScrolled = scrollY > 60;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Orbitron:wght@700;900&family=DM+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ background: "#050508", minHeight: "100vh", color: "#fff", overflowX: "hidden", fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── ALL ANIMATIONS ──────────────────────────────────────────────── */}
      <style>{`
        @keyframes pulse { 0%,100%{opacity:0.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes floatShape { 0%{transform:translateY(0) rotate(0deg)} 100%{transform:translateY(-30px) rotate(180deg)} }
        @keyframes orbPulse { 0%,100%{transform:scale(1);opacity:0.6} 50%{transform:scale(1.3);opacity:1} }
        @keyframes gridShift { from{backgroundPosition:0 0} to{backgroundPosition:80px 80px} }
        @keyframes countdownPulse { 0%,100%{box-shadow:0 0 30px rgba(255,107,53,0.15)} 50%{box-shadow:0 0 50px rgba(255,107,53,0.35)} }
        @keyframes bounceIn { 0%{transform:scale(0)} 60%{transform:scale(1.2)} 100%{transform:scale(1)} }
        @keyframes shimmer { 0%{opacity:0.04} 50%{opacity:0.12} 100%{opacity:0.04} }
        @keyframes neonFlicker { 0%,100%{opacity:1;text-shadow:0 0 10px #FF6B35,0 0 30px #FF6B35,0 0 60px #FF6B35} 45%{opacity:0.85;text-shadow:0 0 5px #FF6B35} 50%{opacity:1;text-shadow:0 0 20px #FF6B35,0 0 60px #FF6B35,0 0 100px #FF6B35} 55%{opacity:0.9} }
        @keyframes scanLine { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
        @keyframes particleRise { 0%{transform:translateY(0) translateX(0) scale(1);opacity:0.8} 100%{transform:translateY(-200px) translateX(var(--drift)) scale(0);opacity:0} }
        @keyframes morphBg { 0%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%} 50%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%} 100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%} }
        @keyframes typeReveal { from{width:0;opacity:0} to{width:100%;opacity:1} }
        @keyframes ripple { 0%{transform:scale(0.6);opacity:1} 100%{transform:scale(2.5);opacity:0} }
        @keyframes rotateSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes slideTrack { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes glowPulse { 0%,100%{box-shadow:0 0 20px rgba(255,107,53,0.3)} 50%{box-shadow:0 0 60px rgba(255,107,53,0.7),0 0 100px rgba(255,107,53,0.3)} }
        @keyframes fadeInStagger { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        * { box-sizing: border-box; }
      `}</style>

      {/* ── ANIMATED BACKGROUND ─────────────────────────────────────────── */}
      <AnimatedBackground />

      {/* ── STICKY NAV ──────────────────────────────────────────────────── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: navScrolled ? (isMobile ? "10px 16px" : "12px 40px") : (isMobile ? "16px 16px" : "24px 40px"),
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: navScrolled ? "rgba(5,5,8,0.95)" : "transparent",
        backdropFilter: navScrolled ? "blur(20px)" : "none",
        borderBottom: navScrolled ? "1px solid rgba(255,107,53,0.15)" : "1px solid transparent",
        boxShadow: navScrolled ? "0 4px 30px rgba(0,0,0,0.4)" : "none",
        transition: "all 0.4s ease",
      }}>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", letterSpacing: "0.15em", color: "#FF6B35" }}>
          NGX<span style={{ color: "#fff" }}>SUMMIT</span>
        </div>
        {!isMobile && (
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {["speakers", "schedule", "tickets"].map(id => (
              <button key={id} onClick={() => scrollTo(id)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", padding: 0 }}>{id}</button>
            ))}
            <button onClick={() => setShowForm(true)} style={{ padding: "8px 20px", background: navScrolled ? "linear-gradient(135deg,#FF6B35,#ff8c5a)" : "transparent", border: "1px solid #FF6B35", borderRadius: 6, color: "#fff", fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.1em", cursor: "pointer", transition: "all 0.3s" }}>GET TICKETS</button>
          </div>
        )}
        {isMobile && (
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <div style={{ width: 22, height: 2, background: "#FF6B35", marginBottom: 5, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
            <div style={{ width: 22, height: 2, background: "#FF6B35", marginBottom: 5, opacity: menuOpen ? 0 : 1 }} />
            <div style={{ width: 22, height: 2, background: "#FF6B35", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
          </button>
        )}
      </nav>

      {isMobile && menuOpen && (
        <div style={{ position: "fixed", top: 56, left: 0, right: 0, zIndex: 999, background: "rgba(5,5,8,0.98)", backdropFilter: "blur(20px)", padding: "20px 24px", borderBottom: "1px solid rgba(255,107,53,0.15)" }}>
          {["speakers", "schedule", "tickets"].map(id => (
            <button key={id} onClick={() => scrollTo(id)} style={{ display: "block", width: "100%", background: "none", border: "none", color: "rgba(255,255,255,0.7)", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", padding: "14px 0", textAlign: "left", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>{id}</button>
          ))}
          <button onClick={() => { setShowForm(true); setMenuOpen(false); }} style={{ display: "block", width: "100%", marginTop: 16, padding: "12px", background: "linear-gradient(135deg,#FF6B35,#ff8c5a)", border: "none", borderRadius: 8, color: "#fff", fontFamily: "'Bebas Neue', cursive", fontSize: "1rem", letterSpacing: "0.15em", cursor: "pointer" }}>GET TICKETS</button>
        </div>
      )}

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section id="home" style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        position: "relative", padding: isMobile ? "100px 16px 60px" : "120px 20px 80px", textAlign: "center", overflow: "hidden",
      }}>
        {/* Background image */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80')",
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.12,
          animation: "shimmer 8s ease-in-out infinite",
        }} />
        {/* Dark overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,5,8,0.6) 0%, rgba(5,5,8,0.85) 50%, rgba(5,5,8,1) 100%)" }} />
        {/* Grid */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,107,53,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,53,0.04) 1px, transparent 1px)", backgroundSize: "60px 60px", maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)" }} />
        {/* Glow */}
        <div style={{ position: "absolute", top: "20%", left: "15%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,53,0.15) 0%, transparent 70%)", filter: "blur(40px)", animation: "pulse 4s ease-in-out infinite" }} />
        <div style={{ position: "absolute", top: "30%", right: "10%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)", filter: "blur(30px)", animation: "pulse 6s ease-in-out 2s infinite" }} />

        <div style={{ position: "relative", zIndex: 1, animation: "fadeUp 0.8s ease both" }}>
          <div style={{ display: "inline-block", padding: "4px 16px", border: "1px solid rgba(255,107,53,0.4)", borderRadius: 20, fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.25em", color: "#FF6B35", marginBottom: 20, background: "rgba(255,107,53,0.08)" }}>
            MAY 15–16 · 2026 · HYDERABAD
          </div>

          <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "5rem" : "clamp(5rem, 12vw, 10rem)", lineHeight: 0.9, letterSpacing: "0.02em", margin: "0 0 8px", background: "linear-gradient(135deg, #ffffff 30%, #FF6B35 60%, #FFD700 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            NGX<br />SUMMIT
          </h1>
          <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "0.9rem" : "clamp(1rem, 3vw, 2rem)", letterSpacing: "0.4em", color: "rgba(255,255,255,0.3)", margin: "0 0 28px", fontWeight: 400 }}>
            WHERE TECH MEETS TOMORROW
          </h2>

          <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: 480, lineHeight: 1.7, marginBottom: 36, fontSize: isMobile ? "0.9rem" : "1rem", margin: "0 auto 36px" }}>
            Two days. Four visionary speakers. One defining moment for the next generation of builders, designers, and founders.
          </p>

          {/* Countdown */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", letterSpacing: "0.25em", color: "rgba(255,255,255,0.3)", marginBottom: 14, textTransform: "uppercase" }}>Event starts in</div>
            <div style={{ display: "flex", gap: isMobile ? 8 : 12, justifyContent: "center", alignItems: "flex-start" }}>
              <FlipDigit value={time.days} label="Days" />
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: isMobile ? "1.8rem" : "2.5rem", color: "rgba(255,107,53,0.5)", marginTop: 8, lineHeight: 1 }}>:</div>
              <FlipDigit value={time.hours} label="Hours" />
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: isMobile ? "1.8rem" : "2.5rem", color: "rgba(255,107,53,0.5)", marginTop: 8, lineHeight: 1 }}>:</div>
              <FlipDigit value={time.minutes} label="Mins" />
              <div style={{ fontFamily: "'Orbitron', monospace", fontSize: isMobile ? "1.8rem" : "2.5rem", color: "rgba(255,107,53,0.5)", marginTop: 8, lineHeight: 1 }}>:</div>
              <FlipDigit value={time.seconds} label="Secs" />
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => { setShowForm(true); setSelectedTicket("ignite"); }} style={{ padding: isMobile ? "13px 28px" : "15px 36px", background: "linear-gradient(135deg,#FF6B35,#ff8c5a)", border: "none", borderRadius: 10, color: "#fff", fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "1rem" : "1.1rem", letterSpacing: "0.15em", cursor: "pointer", boxShadow: "0 0 40px rgba(255,107,53,0.4)", animation: "float 3s ease-in-out infinite" }}>
              🎟 SECURE YOUR SEAT
            </button>
            <button onClick={() => scrollTo("speakers")} style={{ padding: isMobile ? "13px 22px" : "15px 28px", background: "transparent", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, color: "rgba(255,255,255,0.7)", fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "1rem" : "1.1rem", letterSpacing: "0.15em", cursor: "pointer" }}>
              MEET SPEAKERS ↓
            </button>
          </div>

          <div style={{ marginTop: 28, padding: "8px 20px", background: "rgba(255,107,53,0.08)", border: "1px solid rgba(255,107,53,0.2)", borderRadius: 8, fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "#FF6B35", letterSpacing: "0.12em", display: "inline-block" }}>
            ⚡ EARLY BIRD ENDS IN {time.days}D {time.hours}H — ONLY 47 IGNITE PASSES LEFT
          </div>
        </div>
      </section>

      {/* ── TICKER STRIP ────────────────────────────────────────────────── */}
      <div style={{ overflow: "hidden", borderTop: "1px solid rgba(255,107,53,0.15)", borderBottom: "1px solid rgba(255,107,53,0.15)", background: "rgba(255,107,53,0.04)", padding: "10px 0", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", animation: "slideTrack 18s linear infinite", width: "max-content" }}>
          {[...Array(2)].map((_, ri) => (
            <div key={ri} style={{ display: "flex", gap: 0 }}>
              {["⚡ MAY 15–16 · HYDERABAD", "🧠 4 VISIONARY SPEAKERS", "🎟 LIMITED PASSES", "🚀 WEB4 · AI · DESIGN", "⚡ EARLY BIRD ENDS SOON", "✨ MOTION AS MEANING", "🔥 NGX SUMMIT 2026"].map((t, i) => (
                <span key={i} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.2em", color: "rgba(255,107,53,0.7)", padding: "0 32px", whiteSpace: "nowrap", borderRight: "1px solid rgba(255,107,53,0.15)" }}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── BACKGROUND EXAMPLES ─────────────────────────────────────────── */}
      <section style={{ padding: isMobile ? "60px 16px" : "100px 20px", position: "relative", overflow: "hidden" }}>
        <AnimatedSection animation="fade-up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: 48, position: "relative", zIndex: 1 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.3em", color: "#B45FFF", marginBottom: 10 }}>VISUAL SHOWCASE</div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "3rem" : "clamp(3rem, 7vw, 5rem)", letterSpacing: "0.05em", margin: 0 }}>
              ANIMATION <span style={{ color: "#B45FFF" }}>EXAMPLES</span>
            </h2>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: 20, maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>

          {/* Card 1: Image + Morphing blob overlay */}
          <AnimatedSection animation="fade-left" delay={0}>
            <div style={{ borderRadius: 20, overflow: "hidden", minHeight: 280, position: "relative", border: "1px solid rgba(180,95,255,0.25)" }}>
              {/* Background image */}
              <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80" alt="tech background" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", animation: "shimmer 8s ease-in-out infinite" }} />
              {/* Dark overlay */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,5,20,0.82) 0%, rgba(10,5,20,0.65) 100%)" }} />
              {/* Morphing blob */}
              <div style={{ position: "absolute", width: 220, height: 220, background: "radial-gradient(circle, rgba(180,95,255,0.45) 0%, rgba(0,212,255,0.2) 50%, transparent 70%)", animation: "morphBg 6s ease-in-out infinite, orbPulse 4s ease-in-out infinite", filter: "blur(24px)", top: "10%", left: "5%" }} />
              <div style={{ position: "absolute", width: 140, height: 140, background: "radial-gradient(circle, rgba(255,107,53,0.3) 0%, transparent 70%)", animation: "morphBg 8s ease-in-out 2s infinite reverse, orbPulse 6s ease-in-out infinite", filter: "blur(18px)", bottom: "10%", right: "8%" }} />
              {/* Content */}
              <div style={{ position: "relative", zIndex: 2, padding: 32, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.5rem", letterSpacing: "0.3em", color: "#B45FFF", marginBottom: 6 }}>EXAMPLE 01</div>
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2rem", letterSpacing: "0.08em", color: "#fff", lineHeight: 1 }}>MORPHING <span style={{ color: "#B45FFF" }}>BLOBS</span></div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", marginTop: 8 }}>Image bg + animated gradient overlay</div>
                <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
                  {["CSS ANIMATION", "RADIAL GRADIENT", "BLUR FX"].map(tag => (
                    <span key={tag} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.45rem", letterSpacing: "0.12em", padding: "3px 10px", borderRadius: 20, border: "1px solid rgba(180,95,255,0.4)", color: "#B45FFF" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Card 2: Image + Particle field */}
          <AnimatedSection animation="fade-right" delay={100}>
            <div style={{ borderRadius: 20, overflow: "hidden", minHeight: 280, position: "relative", border: "1px solid rgba(0,212,255,0.25)" }}>
              <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80" alt="space background" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", animation: "shimmer 10s ease-in-out 2s infinite" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(3,13,18,0.88) 0%, rgba(3,13,18,0.6) 100%)" }} />
              {/* Particles */}
              {[...Array(18)].map((_, i) => (
                <div key={i} style={{
                  position: "absolute",
                  width: [4,6,3,8,5,4,7,3,5,6,4,8,3,5,6,4,5,7][i],
                  height: [4,6,3,8,5,4,7,3,5,6,4,8,3,5,6,4,5,7][i],
                  borderRadius: "50%",
                  background: i % 3 === 0 ? "#00D4FF" : i % 3 === 1 ? "#B45FFF" : "#FF6B35",
                  left: `${[5,12,20,28,36,44,52,60,68,76,84,92,16,32,48,64,80,96][i]}%`,
                  bottom: `${[2,5,3,4,2,6,3,5,2,4,3,5,3,4,2,5,3,4][i]}%`,
                  opacity: 0.85,
                  "--drift": `${[-20,15,-30,25,-10,30,-25,20,-15,10,-35,28,-12,22,-18,16,20,-22][i]}px`,
                  animation: `particleRise ${[2.5,3,2,3.5,2.8,2.2,3.2,2.6,3,2.4,2.9,3.4,2.1,2.7,3.1,2.3,2.6,3.3][i]}s ease-out ${[0,0.3,0.7,1.1,0.2,0.5,0.9,1.3,0.1,0.6,1.0,0.4,0.8,1.2,0.0,1.4,0.5,1.0][i]}s infinite`,
                  zIndex: 2,
                }} />
              ))}
              <div style={{ position: "relative", zIndex: 3, padding: 32, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.5rem", letterSpacing: "0.3em", color: "#00D4FF", marginBottom: 6 }}>EXAMPLE 02</div>
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2rem", letterSpacing: "0.08em", color: "#fff", lineHeight: 1 }}>PARTICLE <span style={{ color: "#00D4FF" }}>FIELD</span></div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", marginTop: 8 }}>Space image bg + rising particles</div>
                <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["PARTICLES", "JS ANIMATION", "STAGGER DELAY"].map(tag => (
                    <span key={tag} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.45rem", letterSpacing: "0.12em", padding: "3px 10px", borderRadius: 20, border: "1px solid rgba(0,212,255,0.4)", color: "#00D4FF" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Card 3: Image + Cyber grid scan line */}
          <AnimatedSection animation="fade-left" delay={150}>
            <div style={{ borderRadius: 20, overflow: "hidden", minHeight: 280, position: "relative", border: "1px solid rgba(255,215,0,0.25)" }}>
              <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80" alt="conference background" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", animation: "shimmer 9s ease-in-out 1s infinite" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(8,8,0,0.9) 0%, rgba(8,8,0,0.65) 100%)" }} />
              {/* Animated grid */}
              <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,215,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.07) 1px, transparent 1px)", backgroundSize: "40px 40px", animation: "gridShift 5s linear infinite", zIndex: 1 }} />
              {/* Scan line */}
              <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.7), transparent)", animation: "scanLine 2.5s linear infinite", zIndex: 2 }} />
              <div style={{ position: "relative", zIndex: 3, padding: 32, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.5rem", letterSpacing: "0.3em", color: "#FFD700", marginBottom: 6 }}>EXAMPLE 03</div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "1.6rem", fontWeight: 900, letterSpacing: "0.06em", color: "#FFD700", animation: "glowPulse 2.5s ease-in-out infinite", lineHeight: 1 }}>CYBER GRID</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", marginTop: 8 }}>Event photo + grid + scan line overlay</div>
                <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["GRID SHIFT", "SCAN LINE", "NEON GLOW"].map(tag => (
                    <span key={tag} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.45rem", letterSpacing: "0.12em", padding: "3px 10px", borderRadius: 20, border: "1px solid rgba(255,215,0,0.4)", color: "#FFD700" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Card 4: Image + Ripple pulse rings */}
          <AnimatedSection animation="fade-right" delay={200}>
            <div style={{ borderRadius: 20, overflow: "hidden", minHeight: 280, position: "relative", border: "1px solid rgba(255,107,53,0.25)" }}>
              <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" alt="summit background" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", animation: "shimmer 7s ease-in-out 3s infinite" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(13,5,0,0.88) 0%, rgba(13,5,0,0.6) 100%)" }} />
              {/* Ripple rings centered */}
              <div style={{ position: "absolute", top: "38%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 2 }}>
                {[0, 0.5, 1.0, 1.5].map((d, i) => (
                  <div key={i} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 50 + i * 44, height: 50 + i * 44, borderRadius: "50%", border: `1px solid rgba(255,107,53,${0.55 - i * 0.1})`, animation: `ripple 2.2s ease-out ${d}s infinite` }} />
                ))}
                <div style={{ position: "relative", zIndex: 3, width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#FF6B35,#FFD700)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", animation: "glowPulse 2s ease-in-out infinite, rotateSlow 10s linear infinite" }}>⚡</div>
              </div>
              <div style={{ position: "relative", zIndex: 3, padding: 32, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.5rem", letterSpacing: "0.3em", color: "#FF6B35", marginBottom: 6 }}>EXAMPLE 04</div>
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "2rem", letterSpacing: "0.08em", color: "#fff", lineHeight: 1 }}>RIPPLE <span style={{ color: "#FF6B35" }}>PULSE</span></div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", marginTop: 8 }}>Summit photo + concentric ring animation</div>
                <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["RIPPLE FX", "ROTATE", "GLOW PULSE"].map(tag => (
                    <span key={tag} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.45rem", letterSpacing: "0.12em", padding: "3px 10px", borderRadius: 20, border: "1px solid rgba(255,107,53,0.4)", color: "#FF6B35" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

        </div>

        {/* Wide showcase card — full-width image with layered animations */}
        <AnimatedSection animation="fade-up" delay={250}>
          <div style={{ maxWidth: 1100, margin: "20px auto 0", borderRadius: 20, overflow: "hidden", minHeight: 300, position: "relative", border: "1px solid rgba(255,107,53,0.2)" }}>
            <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1400&q=80" alt="conference stage" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", animation: "shimmer 12s ease-in-out infinite" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(5,5,8,0.95) 0%, rgba(5,5,8,0.5) 60%, rgba(5,5,8,0.2) 100%)" }} />
            {/* Animated grid overlay */}
            <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,107,53,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,53,0.04) 1px, transparent 1px)", backgroundSize: "60px 60px", animation: "gridShift 12s linear infinite", zIndex: 1 }} />
            {/* Orbs */}
            <div style={{ position: "absolute", top: "20%", right: "5%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)", animation: "orbPulse 5s ease-in-out infinite", filter: "blur(20px)", zIndex: 1 }} />
            <div style={{ position: "absolute", bottom: "10%", right: "20%", width: 150, height: 150, borderRadius: "50%", background: "radial-gradient(circle, rgba(180,95,255,0.2) 0%, transparent 70%)", animation: "orbPulse 7s ease-in-out 1.5s infinite", filter: "blur(16px)", zIndex: 1 }} />
            {/* Scan line */}
            <div style={{ position: "absolute", left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent 0%, rgba(255,107,53,0.4) 40%, rgba(255,107,53,0.4) 60%, transparent 100%)", animation: "scanLine 4s linear infinite", zIndex: 2 }} />
            {/* Text content */}
            <div style={{ position: "relative", zIndex: 3, padding: isMobile ? "40px 24px" : "56px 56px", maxWidth: 560 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", letterSpacing: "0.3em", color: "#FF6B35", marginBottom: 12 }}>FULL SHOWCASE — ALL EFFECTS COMBINED</div>
              <h3 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "2.5rem" : "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "0.05em", margin: "0 0 16px", lineHeight: 1, color: "#fff" }}>
                WHERE EVERY<br /><span style={{ color: "#FF6B35" }}>FRAME MOVES</span>
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", lineHeight: 1.7, margin: "0 0 24px", maxWidth: 420 }}>
                This card combines a real conference photo with grid shift, scan line, orb pulse, and shimmer — exactly how your live site sections will look.
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {["GRID SHIFT", "ORB PULSE", "SCAN LINE", "SHIMMER", "FADE-IN"].map((tag, i) => (
                  <span key={tag} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.5rem", letterSpacing: "0.1em", padding: "4px 12px", borderRadius: 20, background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.3)", color: "#FF6B35", animation: `fadeInStagger 0.5s ease ${i * 0.1}s both` }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

      </section>

      {/* ── SPEAKERS ────────────────────────────────────────────────────── */}
      <section id="speakers" style={{ padding: isMobile ? "60px 16px" : "100px 20px", maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection animation="fade-up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.3em", color: "#FF6B35", marginBottom: 10 }}>LINE-UP 2026</div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "3rem" : "clamp(3rem, 7vw, 5rem)", letterSpacing: "0.05em", margin: 0 }}>THE <span style={{ color: "#FF6B35" }}>SPEAKERS</span></h2>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {SPEAKERS.map((s, i) => (
            <AnimatedSection key={i} animation="fade-up" delay={i * 120}>
              <div
                onMouseEnter={() => setHoveredSpeaker(i)}
                onMouseLeave={() => setHoveredSpeaker(null)}
                style={{
                  position: "relative", background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
                  border: `1px solid ${hoveredSpeaker === i ? s.color + "60" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: 16, padding: 24, cursor: "default",
                  transition: "all 0.35s ease",
                  transform: hoveredSpeaker === i ? "translateY(-6px)" : "none",
                  boxShadow: hoveredSpeaker === i ? `0 20px 40px ${s.color}18` : "none",
                  overflow: "hidden",
                }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${s.color}, transparent)`, opacity: hoveredSpeaker === i ? 1 : 0, transition: "opacity 0.35s" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                  <img src={s.img} alt={s.name} style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover", border: `2px solid ${s.color}60` }} />
                  <div>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", letterSpacing: "0.2em", color: s.color, marginBottom: 3 }}>{s.time}</div>
                    <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.4rem", letterSpacing: "0.05em", lineHeight: 1 }}>{s.name}</div>
                  </div>
                </div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.38)", marginBottom: 10, lineHeight: 1.4 }}>{s.role}</div>
                <div style={{ fontSize: "0.83rem", color: "rgba(255,255,255,0.7)", fontStyle: "italic", lineHeight: 1.5, marginBottom: 10 }}>"{s.talk}"</div>
                <div style={{ overflow: "hidden", maxHeight: hoveredSpeaker === i ? 200 : 0, opacity: hoveredSpeaker === i ? 1 : 0, transition: "max-height 0.4s ease, opacity 0.4s ease" }}>
                  <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.08)", marginBottom: 10 }} />
                  <p style={{ fontSize: "0.76rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, margin: 0 }}>{s.bio}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── SCHEDULE ────────────────────────────────────────────────────── */}
      <section id="schedule" style={{ padding: isMobile ? "60px 16px" : "100px 20px", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <AnimatedSection animation="fade-up" delay={0}>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.3em", color: "#00D4FF", marginBottom: 10 }}>DAY 1 PROGRAMME</div>
              <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "3rem" : "clamp(3rem, 7vw, 5rem)", letterSpacing: "0.05em", margin: 0 }}>THE <span style={{ color: "#00D4FF" }}>SCHEDULE</span></h2>
            </div>
          </AnimatedSection>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {SCHEDULE.map((item, i) => (
              <AnimatedSection key={i} animation="fade-left" delay={i * 80}>
                <div onClick={() => setOpenSchedule(openSchedule === i ? null : i)} style={{ background: openSchedule === i ? "rgba(0,212,255,0.06)" : "rgba(255,255,255,0.02)", border: `1px solid ${openSchedule === i ? "rgba(0,212,255,0.25)" : "rgba(255,255,255,0.06)"}`, borderRadius: 10, padding: isMobile ? "14px 14px" : "16px 20px", cursor: "pointer", transition: "all 0.25s" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? 10 : 16, flexDirection: isMobile ? "column" : "row" }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: item.type === "workshop" ? "#B45FFF" : item.type === "talk" ? "#00D4FF" : "rgba(255,255,255,0.3)", minWidth: 64 }}>{item.time}</span>
                      <div>
                        <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "#fff" }}>{item.title}</div>
                        {item.speaker && <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{item.speaker}</div>}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                      {!isMobile && <span style={{ fontSize: "0.58rem", padding: "2px 8px", borderRadius: 20, background: item.type === "workshop" ? "rgba(180,95,255,0.15)" : item.type === "talk" ? "rgba(0,212,255,0.15)" : "rgba(255,255,255,0.06)", color: item.type === "workshop" ? "#B45FFF" : item.type === "talk" ? "#00D4FF" : "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'Space Mono', monospace" }}>{item.type}</span>}
                      <span style={{ color: "rgba(255,255,255,0.3)", display: "inline-block", transform: openSchedule === i ? "rotate(180deg)" : "none", transition: "transform 0.25s" }}>▾</span>
                    </div>
                  </div>
                  <div style={{ overflow: "hidden", maxHeight: openSchedule === i ? 100 : 0, opacity: openSchedule === i ? 1 : 0, transition: "max-height 0.35s ease, opacity 0.35s ease" }}>
                    <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 10, paddingTop: 10, fontSize: "0.78rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>
                      {item.speaker ? `Join ${item.speaker} for an in-depth ${item.type === "workshop" ? "workshop" : "presentation"} on "${item.title}". Doors open 10 minutes prior.` : "Open to all attendees. Refreshments and sponsor exhibits available."}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TICKETS ─────────────────────────────────────────────────────── */}
      <section id="tickets" style={{ padding: isMobile ? "60px 16px" : "100px 20px", maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection animation="fade-up" delay={0}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.3em", color: "#FFD700", marginBottom: 10 }}>LIMITED AVAILABILITY</div>
            <h2 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: isMobile ? "3rem" : "clamp(3rem, 7vw, 5rem)", letterSpacing: "0.05em", margin: 0 }}>GET YOUR <span style={{ color: "#FFD700" }}>PASS</span></h2>
          </div>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {TICKETS.map((t, i) => (
            <AnimatedSection key={t.id} animation="fade-up" delay={i * 150}>
              <div style={{ background: "linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))", border: `1px solid ${t.color}35`, borderRadius: 20, padding: isMobile ? 24 : 32, position: "relative", overflow: "hidden", height: "100%" }}>
                {t.badge && <div style={{ position: "absolute", top: 20, right: -28, background: t.color, color: "#000", fontFamily: "'Space Mono', monospace", fontSize: "0.5rem", fontWeight: 700, letterSpacing: "0.1em", padding: "4px 40px", transform: "rotate(45deg)" }}>{t.badge}</div>}
                <div style={{ position: "absolute", bottom: -40, right: -20, width: 150, height: 150, borderRadius: "50%", background: `radial-gradient(circle, ${t.color}12 0%, transparent 70%)`, filter: "blur(20px)", animation: "orbPulse 6s ease-in-out infinite" }} />
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.8rem", letterSpacing: "0.15em", color: t.color }}>{t.label}</div>
                <div style={{ fontFamily: "'Orbitron', monospace", fontSize: "2rem", fontWeight: 900, color: "#fff", margin: "6px 0 16px" }}>₹{t.price.toLocaleString()}</div>
                <div style={{ width: "100%", height: 1, background: `${t.color}25`, marginBottom: 16 }} />
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px" }}>
                  {t.perks.map((p, pi) => (
                    <li key={pi} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 9, fontSize: "0.83rem", color: "rgba(255,255,255,0.7)" }}>
                      <span style={{ color: t.color, fontSize: "0.55rem" }}>◆</span>{p}
                    </li>
                  ))}
                </ul>
                <button onClick={() => { setSelectedTicket(t.id); setShowForm(true); }} style={{ width: "100%", padding: "13px", background: `linear-gradient(135deg, ${t.color}, ${t.color}bb)`, border: "none", borderRadius: 10, color: t.id === "blaze" ? "#000" : "#fff", fontFamily: "'Bebas Neue', cursive", fontSize: "1rem", letterSpacing: "0.15em", cursor: "pointer", boxShadow: `0 8px 24px ${t.color}30` }}>
                  SELECT {t.label}
                </button>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 28, color: "rgba(255,255,255,0.2)", fontSize: "0.7rem", fontFamily: "'Space Mono', monospace", letterSpacing: "0.1em" }}>
          🔒 SECURE PAYMENT · GST INVOICE PROVIDED · FULL REFUND BEFORE MAY 1
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: isMobile ? "28px 16px" : "36px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.2rem", color: "#FF6B35", letterSpacing: "0.15em" }}>NGX<span style={{ color: "rgba(255,255,255,0.3)" }}>SUMMIT 2026</span></div>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>© 2026 NEXTGENIX TECH AND MEDIA PVT LTD</div>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy", "Terms", "Contact"].map(l => <span key={l} style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em", cursor: "pointer" }}>{l}</span>)}
        </div>
      </footer>

      {/* ── MODAL ───────────────────────────────────────────────────────── */}
      {showForm && (
        <div onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(12px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: isMobile ? 12 : 20 }}>
          <div style={{ background: "linear-gradient(145deg, #0d0d18, #080810)", border: "1px solid rgba(255,107,53,0.2)", borderRadius: 20, padding: isMobile ? "28px 20px" : "36px 32px", width: "100%", maxWidth: 520, maxHeight: "92vh", overflowY: "auto", position: "relative", boxShadow: "0 40px 80px rgba(0,0,0,0.6)", animation: "fadeUp 0.3s ease" }}>
            <button onClick={() => setShowForm(false)} style={{ position: "absolute", top: 14, right: 16, background: "none", border: "none", color: "rgba(255,255,255,0.3)", fontSize: "1.2rem", cursor: "pointer", lineHeight: 1 }}>✕</button>
            <RegistrationForm selectedTicket={selectedTicket} onClose={() => setShowForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
