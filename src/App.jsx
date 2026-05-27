import { useState } from "react";

// Load Google Fonts
const style = document.createElement("style");
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=IM+Fell+English:ital@0;1&family=Spectral:ital,wght@0,400;0,500;1,400&display=swap');
`;
document.head.appendChild(style);

const ACCENT = "#C44B10";
const BRAND = "@ibmathdaily";

const PALETTE = {
  pageBg:      "#EDE8E0",
  cardBg:      "#F5F0E8",
  cardAlt:     "#F0EBE1",
  border:      "#C8BFB0",
  textPrimary: "#1A1410",   // very dark warm brown — always readable
  textSecond:  "#3D3028",   // dark warm — readable everywhere
  textMuted:   "#5C4F42",   // medium warm — readable
  textSub:     "#7A6A5C",   // for labels — still readable
  textFaint:   "#9C8878",   // only for decorative large numbers
  accentBar:   ACCENT,
};

const levelMeta = {
  EASY:   { color: "#14532D", bg: "#DCFCE7", border: "#86EFAC", label: "#14532D" },
  MEDIUM: { color: "#78350F", bg: "#FEF3C7", border: "#FCD34D", label: "#78350F" },
  HARD:   { color: "#7F1D1D", bg: "#FEE2E2", border: "#FCA5A5", label: "#7F1D1D" },
};

const slides = [
  { type: "cover", day: 1, theme: "Algebra Foundations", subtitle: "10 problems · 3 levels · AA HL", tag: "Swipe to start →" },
  { type: "problem", num: 1,  level: "EASY",   topic: "Sequences",          problem: "Find the sum of the first 20 terms of the arithmetic sequence:\n3, 7, 11, 15, …",               formula: "Sₙ = n/2 · (2a + (n−1)d)",       answer: "S₂₀ = 820" },
  { type: "problem", num: 2,  level: "EASY",   topic: "Logarithms",         problem: "Solve for x:\nlog₂(x) + log₂(x − 2) = 3",                                                       formula: "logₐ(m) + logₐ(n) = logₐ(mn)",  answer: "x = 4" },
  { type: "problem", num: 3,  level: "EASY",   topic: "Binomial Theorem",   problem: "Find the coefficient of x³ in the expansion of:\n(2 + x)⁵",                                     formula: "ⁿCᵣ · aⁿ⁻ʳ · bʳ",              answer: "Coefficient = 80" },
  { type: "problem", num: 4,  level: "MEDIUM", topic: "Polynomials",        problem: "Given (x − 3) is a factor of\nx³ − 2x² − 5x + 6\nfind all roots.",                              formula: "Factor theorem + long division",  answer: "x = 3, 1, −2" },
  { type: "problem", num: 5,  level: "MEDIUM", topic: "Geometric Series",   problem: "A geometric series has first term 8\nand sum to infinity 24.\nFind the common ratio r.",         formula: "S∞ = a / (1 − r),  |r| < 1",    answer: "r = 2/3" },
  { type: "problem", num: 6,  level: "MEDIUM", topic: "Logarithms",         problem: "Solve:\n2²ˣ − 5 · 2ˣ + 4 = 0",                                                                  formula: "Let u = 2ˣ → quadratic in u",    answer: "x = 0  or  x = 2" },
  { type: "problem", num: 7,  level: "MEDIUM", topic: "Binomial Theorem",   problem: "Find the term independent of x in:\n(x² + 1/x)⁶",                                               formula: "General term: ⁶Cᵣ · x^(12−3r)", answer: "Constant term = 15" },
  { type: "problem", num: 8,  level: "HARD",   topic: "Proof by Induction", problem: "Prove by mathematical induction:\n∑ᵣ₌₁ⁿ r² = n(n+1)(2n+1) / 6",                               formula: "Base case → Assume k → Prove k+1", answer: "Full proof required ✓" },
  { type: "problem", num: 9,  level: "HARD",   topic: "Geometric Series",   problem: "S∞ = 16 and S₃ = 14.\nFind all possible values\nof the first term a.",                          formula: "Two equations, two unknowns",     answer: "a = 8  or  a = 64/5" },
  { type: "problem", num: 10, level: "HARD",   topic: "Logarithms",         problem: "Solve:\nlog₃(x) · log₉(x) = 4",                                                                 formula: "log₉(x) = log₃(x) / 2",         answer: "x = 3^(2√2) ≈ 43.5" },
  { type: "end", cta: "Save this post.\nCome back tomorrow.", next: "Day 2: Functions & Graphs" },
];

// Thin decorative rule
function Rule() {
  return <div style={{ width: "100%", height: 1, background: PALETTE.border, margin: "10px 0", opacity: 0.6 }} />;
}

function CoverSlide({ slide }) {
  return (
    <div style={{
      width: "100%", height: "100%", background: PALETTE.cardBg,
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "30px 28px", position: "relative", boxSizing: "border-box",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 5, height: "100%", background: ACCENT, borderRadius: "12px 0 0 12px" }} />

      {/* Top brand */}
      <div>
        <div style={{ fontFamily: "'IM Fell English', serif", fontSize: 13, color: ACCENT, marginBottom: 3, letterSpacing: "0.05em" }}>{BRAND}</div>
        <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: PALETTE.textMuted, fontStyle: "italic" }}>IB Mathematics AA HL · Daily Series</div>
      </div>

      <Rule />

      {/* Center content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 90, fontFamily: "'IM Fell English', serif", color: ACCENT, lineHeight: 0.9, marginBottom: 6 }}>{slide.day}</div>
        <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: PALETTE.textMuted, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 20 }}>Day</div>
        <div style={{ fontSize: 28, fontFamily: "'IM Fell English', serif", color: PALETTE.textPrimary, lineHeight: 1.25, marginBottom: 10 }}>{slide.theme}</div>
        <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 15, color: PALETTE.textMuted, fontStyle: "italic" }}>{slide.subtitle}</div>
      </div>

      <Rule />

      {/* Bottom */}
      <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: PALETTE.textMuted, fontStyle: "italic", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 24, height: 1, background: PALETTE.border }} />
        {slide.tag}
      </div>
    </div>
  );
}

function ProblemSlide({ slide, showAnswer, onReveal }) {
  const meta = levelMeta[slide.level];
  return (
    <div style={{
      width: "100%", height: "100%", background: PALETTE.cardBg,
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "22px 22px 18px", position: "relative", boxSizing: "border-box",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 5, height: "100%", background: meta.color, borderRadius: "12px 0 0 12px" }} />

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          {/* Brand — dark enough to read */}
          <div style={{ fontFamily: "'IM Fell English', serif", fontSize: 12, color: PALETTE.textSub, marginBottom: 8 }}>{BRAND}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{
              fontFamily: "'Crimson Text', serif", fontSize: 12, padding: "2px 10px", borderRadius: 3,
              background: meta.bg, color: meta.label, fontWeight: 600,
              border: `1px solid ${meta.border}`,
            }}>{slide.level}</span>
            {/* Topic — dark enough */}
            <span style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: PALETTE.textSecond, fontStyle: "italic" }}>{slide.topic}</span>
          </div>
        </div>
        {/* Large decorative number — intentionally faint as decoration only */}
        <div style={{ fontFamily: "'IM Fell English', serif", fontSize: 54, color: PALETTE.textFaint, lineHeight: 1, userSelect: "none" }}>
          {String(slide.num).padStart(2, "0")}
        </div>
      </div>

      <Rule />

      {/* Problem text */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "6px 0" }}>
        <p style={{
          fontFamily: "'Spectral', serif", fontSize: 15.5, lineHeight: 1.75,
          color: PALETTE.textPrimary, margin: "0 0 14px", whiteSpace: "pre-line",
        }}>{slide.problem}</p>

        {/* Hint box — dark readable text */}
        <div style={{
          padding: "9px 13px",
          background: PALETTE.pageBg,
          borderLeft: `3px solid ${ACCENT}`,
          borderRadius: "0 5px 5px 0",
        }}>
          <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 12, color: PALETTE.textSub, fontStyle: "italic", marginBottom: 2 }}>Hint</div>
          <div style={{ fontFamily: "'Spectral', serif", fontSize: 13, color: PALETTE.textSecond }}>{slide.formula}</div>
        </div>
      </div>

      <Rule />

      {/* Answer / button */}
      <div>
        {showAnswer ? (
          <div style={{
            padding: "11px 14px", background: meta.bg, border: `1px solid ${meta.border}`,
            borderRadius: 6, fontFamily: "'Spectral', serif", fontSize: 14,
            color: meta.label, textAlign: "center", fontWeight: 500,
          }}>✓  {slide.answer}</div>
        ) : (
          <button onClick={onReveal} style={{
            width: "100%", padding: "11px", background: PALETTE.pageBg,
            border: `1px solid ${PALETTE.border}`, borderRadius: 6,
            color: PALETTE.textMuted,
            fontFamily: "'Crimson Text', serif", fontSize: 14,
            fontStyle: "italic", cursor: "pointer",
          }}>Tap to reveal answer</button>
        )}

        {/* Progress dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: 4, marginTop: 11 }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} style={{
              width: i === slide.num - 1 ? 14 : 4, height: 3, borderRadius: 2,
              background: i === slide.num - 1 ? ACCENT : PALETTE.border,
              transition: "width 0.3s",
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function EndSlide({ slide }) {
  return (
    <div style={{
      width: "100%", height: "100%", background: PALETTE.cardAlt,
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: "30px 28px", position: "relative", boxSizing: "border-box",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 5, height: "100%", background: ACCENT, borderRadius: "12px 0 0 12px" }} />

      <div style={{ fontFamily: "'IM Fell English', serif", fontSize: 13, color: ACCENT }}>{BRAND}</div>

      <Rule />

      <div>
        <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: PALETTE.textMuted, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Day 1 Complete</div>
        <p style={{ fontFamily: "'IM Fell English', serif", fontSize: 24, color: PALETTE.textPrimary, lineHeight: 1.6, margin: "0 0 24px", whiteSpace: "pre-line" }}>{slide.cta}</p>
        <div style={{ padding: "14px 18px", border: `1px solid ${PALETTE.border}`, borderRadius: 6, background: PALETTE.cardBg }}>
          <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 12, color: PALETTE.textMuted, fontStyle: "italic", marginBottom: 5 }}>Coming tomorrow</div>
          <div style={{ fontFamily: "'IM Fell English', serif", fontSize: 17, color: ACCENT }}>{slide.next}</div>
        </div>
      </div>

      <Rule />

      <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 13, color: PALETTE.textMuted, fontStyle: "italic", lineHeight: 1.9 }}>
        Follow for daily problems<br />Share with your study group
      </div>
    </div>
  );
}

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState({});
  const [dragStart, setDragStart] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [dragDelta, setDragDelta] = useState(0);

  const total = slides.length;
  const slide = slides[current];
  const goTo = (idx) => { if (idx >= 0 && idx < total) setCurrent(idx); };

  const handleDown = (e) => { setDragging(true); setDragStart(e.clientX ?? e.touches?.[0]?.clientX); setDragDelta(0); };
  const handleMove = (e) => { if (!dragging) return; setDragDelta((e.clientX ?? e.touches?.[0]?.clientX) - dragStart); };
  const handleUp   = () => { if (!dragging) return; setDragging(false); if (dragDelta < -40) goTo(current + 1); else if (dragDelta > 40) goTo(current - 1); setDragDelta(0); };

  return (
    <div style={{
      minHeight: "100vh", background: PALETTE.pageBg,
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "32px 16px 48px", boxSizing: "border-box",
    }}>
      {/* Header */}
      <div style={{ fontFamily: "'Crimson Text', serif", fontSize: 14, color: PALETTE.textMuted, fontStyle: "italic", marginBottom: 24 }}>
        Instagram Carousel Preview · Day 1
      </div>

      <div style={{ width: "100%", maxWidth: 400 }}>
        {/* Slide */}
        <div
          onMouseDown={handleDown} onMouseMove={handleMove} onMouseUp={handleUp} onMouseLeave={handleUp}
          onTouchStart={handleDown} onTouchMove={handleMove} onTouchEnd={handleUp}
          style={{
            width: "100%", aspectRatio: "1 / 1", borderRadius: 12, overflow: "hidden",
            cursor: "grab", userSelect: "none",
            boxShadow: "0 4px 20px rgba(80,50,20,0.10), 0 1px 4px rgba(80,50,20,0.08)",
            border: `1px solid ${PALETTE.border}`,
          }}
        >
          {slide.type === "cover"   && <CoverSlide slide={slide} />}
          {slide.type === "problem" && <ProblemSlide slide={slide} showAnswer={!!revealed[slide.num]} onReveal={() => setRevealed(r => ({ ...r, [slide.num]: true }))} />}
          {slide.type === "end"     && <EndSlide slide={slide} />}
        </div>

        {/* Dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: 5, marginTop: 14 }}>
          {slides.map((_, i) => (
            <div key={i} onClick={() => goTo(i)} style={{
              width: i === current ? 18 : 5, height: 5, borderRadius: 3,
              background: i === current ? ACCENT : PALETTE.border,
              cursor: "pointer", transition: "all 0.25s",
            }} />
          ))}
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 24 }}>
        <button onClick={() => goTo(current - 1)} disabled={current === 0} style={{
          padding: "10px 22px", background: PALETTE.cardBg, border: `1px solid ${PALETTE.border}`,
          borderRadius: 6, color: current === 0 ? PALETTE.border : PALETTE.textMuted,
          cursor: current === 0 ? "not-allowed" : "pointer",
          fontFamily: "'Crimson Text', serif", fontSize: 15,
        }}>← Prev</button>

        <span style={{ fontFamily: "'Crimson Text', serif", fontSize: 14, color: PALETTE.textMuted, fontStyle: "italic", minWidth: 52, textAlign: "center" }}>
          {current + 1} / {total}
        </span>

        <button onClick={() => goTo(current + 1)} disabled={current === total - 1} style={{
          padding: "10px 22px",
          background: current === total - 1 ? PALETTE.cardBg : ACCENT,
          border: `1px solid ${current === total - 1 ? PALETTE.border : ACCENT}`,
          borderRadius: 6, color: current === total - 1 ? PALETTE.border : "#fff",
          cursor: current === total - 1 ? "not-allowed" : "pointer",
          fontFamily: "'Crimson Text', serif", fontSize: 15, fontWeight: 600,
        }}>Next →</button>
      </div>

      <div style={{ marginTop: 14, fontFamily: "'Crimson Text', serif", fontSize: 13, color: PALETTE.textMuted, fontStyle: "italic" }}>
        {slide.type === "cover" ? "Cover slide" : slide.type === "end" ? "End slide" : `Problem ${slide.num} of 10`}
      </div>
    </div>
  );
}
