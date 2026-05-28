import { useState, useEffect, useRef } from "react";

const fontStyle = document.createElement("style");
fontStyle.textContent = `@import url('https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=IM+Fell+English:ital@0;1&family=Spectral:ital,wght@0,400;0,500;1,400&display=swap');`;
document.head.appendChild(fontStyle);
const katexLink = document.createElement("link");
katexLink.rel = "stylesheet";
katexLink.href = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css";
document.head.appendChild(katexLink);

const ACCENT = "#C44B10";
const BRAND  = "@ibmathdaily";
const P = {
  pageBg:"#EDE8E0", cardBg:"#F5F0E8", cardAlt:"#F0EBE1",
  border:"#C8BFB0", textPrimary:"#1A1410", textSecond:"#3D3028",
  textMuted:"#5C4F42", textSub:"#7A6A5C", textFaint:"#9C8878",
};
const TIER = {
  "TIER 1":{ color:"#14532D", bg:"#DCFCE7", border:"#86EFAC" },
  "TIER 2":{ color:"#78350F", bg:"#FEF3C7", border:"#FCD34D" },
  "TIER 3":{ color:"#7F1D1D", bg:"#FEE2E2", border:"#FCA5A5" },
  "TIER 4":{ color:"#1E3A5F", bg:"#DBEAFE", border:"#93C5FD" },
};

const DAYS = [
  {
    day: 1,
    topic: "Laws of Indices & Surds",
    module: "Advanced Algebraic Manipulation",
    color: "#C44B10",
    problems: [
      { num:1, tier:"TIER 1", label:"Core Tool Check", questionText:"Simplify, leaving your answer with positive indices:", latex:"8x^{-2}y^{3}\\cdot\\left(2x^{3}y^{-2}\\right)^{4}", hint:"Expand the bracket first: (a^m)^n = a^{mn}, then collect like bases.", answerLatex:"\\dfrac{128x^{10}}{y^{5}}", workingLatex:"\\left(2x^3y^{-2}\\right)^4=16x^{12}y^{-8}\\\\[4pt]8x^{-2}y^3\\cdot16x^{12}y^{-8}=128x^{10}y^{-5}=\\dfrac{128x^{10}}{y^5}" },
      { num:2, tier:"TIER 1", label:"Core Tool Check", questionText:"Evaluate without a calculator:", latex:"\\left(\\frac{8}{27}\\right)^{\\!-\\frac{3}{2}}", hint:"Flip for negative index, cube-root first, then square.", answerLatex:"\\dfrac{9}{4}", workingLatex:"=\\left(\\frac{27}{8}\\right)^{3/2}\\\\[4pt]\\sqrt[3]{8}=2,\\;\\sqrt[3]{27}=3\\\\[4pt]\\left(\\frac{2}{3}\\right)^2=\\frac{4}{9}\\;\\Rightarrow\\;\\text{flip}=\\frac{9}{4}" },
      { num:3, tier:"TIER 1", label:"Core Tool Check", questionText:"Express as a single surd in the form a√3:", latex:"\\sqrt{75}-\\sqrt{12}+\\sqrt{48}", hint:"Simplify each: √75=5√3, √12=2√3, √48=4√3", answerLatex:"7\\sqrt{3}", workingLatex:"5\\sqrt{3}-2\\sqrt{3}+4\\sqrt{3}=7\\sqrt{3}" },
      { num:4, tier:"TIER 1", label:"Core Tool Check", questionText:"Rationalise the denominator and simplify:", latex:"\\dfrac{6}{3-\\sqrt{3}}", hint:"Multiply top and bottom by the conjugate (3+√3).", answerLatex:"3+\\sqrt{3}", workingLatex:"\\frac{6(3+\\sqrt{3})}{9-3}=\\frac{6(3+\\sqrt{3})}{6}=3+\\sqrt{3}" },
      { num:5, tier:"TIER 2", label:"Multi-Step Twist", questionText:"Solve for x:", latex:"2^{x+2}+2^{x}=40", hint:"Factor 2^x from the left side.", answerLatex:"x=3", workingLatex:"2^x(4+1)=40\\implies2^x=8=2^3\\implies x=3" },
      { num:6, tier:"TIER 2", label:"Multi-Step Twist", questionText:"Simplify completely:", latex:"\\dfrac{2x^2+5x-3}{x^2-9}", hint:"Factorise numerator and denominator, then cancel.", answerLatex:"\\dfrac{2x-1}{x-3},\\;x\\neq\\pm3", workingLatex:"\\frac{(2x-1)(x+3)}{(x+3)(x-3)}=\\frac{2x-1}{x-3}" },
      { num:7, tier:"TIER 2", label:"Multi-Step Twist", questionText:"Solve the simultaneous equations:", latex:"y=2x-1,\\quad x^2+y^2=13", hint:"Substitute the linear equation into the circle.", answerLatex:"(2,3)\\text{ or }\\left(-\\tfrac{6}{5},-\\tfrac{17}{5}\\right)", workingLatex:"5x^2-4x-12=0\\\\[4pt](5x+6)(x-2)=0\\\\[4pt]x=2\\Rightarrow y=3\\quad x=-\\tfrac{6}{5}\\Rightarrow y=-\\tfrac{17}{5}" },
      { num:8, tier:"TIER 3", label:"Show That…", questionText:"Show this simplifies to exactly 2 for all real n:", latex:"\\dfrac{3^{n+2}-3^{n}}{3^{n+1}+3^{n}}", hint:"Factor 3^n from both numerator and denominator.", answerLatex:"\\dfrac{8\\cdot3^n}{4\\cdot3^n}=2\\;\\checkmark", workingLatex:"\\frac{3^n(9-1)}{3^n(3+1)}=\\frac{8}{4}=2" },
      { num:9, tier:"TIER 3", label:"Show That…", questionText:"Show this simplifies to a constant integer:", latex:"\\left(\\sqrt{x}+\\frac{1}{\\sqrt{x}}\\right)^{2}-\\left(\\sqrt{x}-\\frac{1}{\\sqrt{x}}\\right)^{2}", hint:"Expand using (a±b)² then subtract.", answerLatex:"=4", workingLatex:"\\left(x+2+\\tfrac{1}{x}\\right)-\\left(x-2+\\tfrac{1}{x}\\right)=4\\;\\checkmark" },
      { num:10, tier:"TIER 4", label:"Paper 3 Investigation", questionText:"Nested Radical: X = √(6+√(6+√(6+…))). Find the exact value of X.", latex:"X=\\sqrt{6+\\sqrt{6+\\sqrt{6+\\cdots}}}", hint:"Since it repeats forever: X = √(6+X). Square both sides.", answerLatex:"X=3\\;(\\text{reject }X=-2,\\;X>0)", workingLatex:"X^2=6+X\\implies X^2-X-6=0\\\\[4pt](X-3)(X+2)=0\\\\[4pt]X>0\\therefore X=3" },
    ]
  },
  {
    day: 2,
    topic: "Advanced Quadratics & The Discriminant",
    module: "Advanced Algebraic Manipulation",
    color: "#1D4ED8",
    problems: [
      {
        num:1, tier:"TIER 1", label:"Core Tool Check",
        questionText:"Find the discriminant and state the nature of the roots:",
        latex:"3x^2 - 5x + 4 = 0",
        hint:"\\Delta = b^2 - 4ac. If \\Delta < 0: no real roots. If \\Delta = 0: one repeated root. If \\Delta > 0: two distinct real roots.",
        answerLatex:"\\Delta = -23 < 0 \\implies \\text{no real roots}",
        workingLatex:"a=3,\\;b=-5,\\;c=4\\\\[4pt]\\Delta = (-5)^2 - 4(3)(4) = 25 - 48 = -23\\\\[4pt]\\Delta < 0 \\implies \\text{no real roots (complex conjugate pair)}",
      },
      {
        num:2, tier:"TIER 1", label:"Core Tool Check",
        questionText:"Solve by completing the square:",
        latex:"2x^2 + 8x - 5 = 0",
        hint:"Divide through by 2 first, then write as (x+p)^2 = q.",
        answerLatex:"x = -2 \\pm \\dfrac{\\sqrt{26}}{2}",
        workingLatex:"x^2+4x-\\tfrac{5}{2}=0\\\\[4pt](x+2)^2-4-\\tfrac{5}{2}=0\\\\[4pt](x+2)^2=\\tfrac{13}{2}\\\\[4pt]x+2=\\pm\\sqrt{\\tfrac{13}{2}}=\\pm\\dfrac{\\sqrt{26}}{2}\\\\[4pt]x=-2\\pm\\dfrac{\\sqrt{26}}{2}",
      },
      {
        num:3, tier:"TIER 1", label:"Core Tool Check",
        questionText:"Find the coordinates of the vertex of the parabola:",
        latex:"y = x^2 - 6x + 11",
        hint:"Complete the square to write in vertex form y = (x-h)^2 + k.",
        answerLatex:"\\text{Vertex: }(3,\\,2)",
        workingLatex:"y=(x-3)^2-9+11=(x-3)^2+2\\\\[4pt]\\text{Vertex at }(3,\\,2)\\;\\checkmark",
      },
      {
        num:4, tier:"TIER 1", label:"Core Tool Check",
        questionText:"Find the values of x for which:",
        latex:"x^2 - 4x - 12 > 0",
        hint:"Factorise, find the roots, then use a sign diagram.",
        answerLatex:"x < -2 \\text{ or } x > 6",
        workingLatex:"(x-6)(x+2)>0\\\\[4pt]\\text{Roots: }x=-2,\\;x=6\\\\[4pt]\\text{Parabola positive outside roots}\\\\[4pt]\\therefore x<-2\\text{ or }x>6",
      },
      {
        num:5, tier:"TIER 2", label:"Multi-Step Twist",
        questionText:"Find the range of values of k for which the equation has two distinct real roots:",
        latex:"kx^2 + 6x + 3 = 0",
        hint:"Need \\Delta > 0. Also consider what happens if k = 0.",
        answerLatex:"k < 3,\\; k \\neq 0",
        workingLatex:"\\Delta = 36 - 12k > 0\\\\[4pt]12k < 36 \\implies k < 3\\\\[4pt]\\text{Also } k \\neq 0 \\text{ (otherwise not quadratic)}\\\\[4pt]\\therefore k<3,\\;k\\neq 0",
      },
      {
        num:6, tier:"TIER 2", label:"Multi-Step Twist",
        questionText:"A curve has equation y = x²−2x+5. A line has equation y = 2x+k. Find the value of k for which the line is a tangent to the curve.",
        latex:"y = x^2 - 2x + 5 \\quad\\text{and}\\quad y = 2x + k",
        hint:"Set equal and use \\Delta = 0 for tangency (exactly one intersection).",
        answerLatex:"k = 1",
        workingLatex:"x^2-2x+5=2x+k\\\\[4pt]x^2-4x+(5-k)=0\\\\[4pt]\\Delta=0\\text{ (tangent)}\\\\[4pt]16-4(5-k)=0\\\\[4pt]4k=4\\implies k=1\\\\[4pt]\\text{Check: }(x-2)^2=0\\;\\checkmark",
      },
      {
        num:7, tier:"TIER 2", label:"Multi-Step Twist",
        questionText:"Solve the disguised quadratic:",
        latex:"x^4 - 13x^2 + 36 = 0",
        hint:"Let u = x^2. Solve the quadratic in u, then find x.",
        answerLatex:"x = \\pm 2 \\text{ or } x = \\pm 3",
        workingLatex:"\\text{Let }u=x^2:\\quad u^2-13u+36=0\\\\[4pt](u-4)(u-9)=0\\\\[4pt]u=4\\implies x=\\pm2\\\\[4pt]u=9\\implies x=\\pm3",
      },
      {
        num:8, tier:"TIER 3", label:"Show That…",
        questionText:"Show that the following expression is always positive for all real values of x and k:",
        latex:"x^2 - 2kx + (k^2 + 4)",
        hint:"Complete the square with respect to x and interpret the result.",
        answerLatex:"(x-k)^2 + 4 \\geq 4 > 0 \\;\\checkmark",
        workingLatex:"x^2-2kx+(k^2+4)\\\\[4pt]=(x-k)^2-k^2+(k^2+4)\\\\[4pt]=(x-k)^2+4\\\\[4pt](x-k)^2\\geq0\\text{ for all real }x\\\\[4pt]\\therefore(x-k)^2+4\\geq4>0\\;\\checkmark",
      },
      {
        num:9, tier:"TIER 3", label:"Show That…",
        questionText:"The roots of 2x²−7x+3=0 are α and β. Without solving, show that:",
        latex:"\\alpha^2 + \\beta^2 = \\dfrac{37}{4}",
        hint:"Use Vieta's: \\alpha+\\beta = \\tfrac{7}{2},\\; \\alpha\\beta = \\tfrac{3}{2}. Then use (\\alpha+\\beta)^2 = \\alpha^2+2\\alpha\\beta+\\beta^2.",
        answerLatex:"\\alpha^2+\\beta^2 = \\dfrac{49}{4} - 3 = \\dfrac{37}{4}\\;\\checkmark",
        workingLatex:"\\alpha+\\beta=\\tfrac{7}{2},\\quad\\alpha\\beta=\\tfrac{3}{2}\\\\[6pt]\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\\\[4pt]=\\left(\\tfrac{7}{2}\\right)^2-2\\cdot\\tfrac{3}{2}\\\\[4pt]=\\tfrac{49}{4}-3=\\tfrac{49}{4}-\\tfrac{12}{4}=\\tfrac{37}{4}\\;\\checkmark",
      },
      {
        num:10, tier:"TIER 4", label:"Paper 3 Investigation",
        questionText:"The Golden Ratio. A rectangle (width 1, length x, x>1) has this property: removing a 1×1 square leaves a rectangle with the same proportions.",
        multiPart:[
          { label:"(a)", text:"Write the dimensions of the remaining rectangle." },
          { label:"(b)", text:"Set up the ratio equation: length/width of large = length/width of small." },
          { label:"(c)", text:"Show this leads to x² − x − 1 = 0." },
          { label:"(d)", text:"Find the exact positive value of x (the Golden Ratio φ)." },
        ],
        hint:"Remaining rectangle has length 1 and width x-1. Ratios: x/1 = 1/(x-1).",
        answerLatex:"\\varphi = \\dfrac{1+\\sqrt{5}}{2} \\approx 1.618",
        workingLatex:"(a)\\;\\text{Remaining: length }1,\\text{ width }x-1\\\\[4pt](b)\\;\\dfrac{x}{1}=\\dfrac{1}{x-1}\\\\[4pt](c)\\;x(x-1)=1\\implies x^2-x-1=0\\;\\checkmark\\\\[4pt](d)\\;x=\\dfrac{1\\pm\\sqrt{5}}{2}\\\\[4pt]x>0\\therefore\\varphi=\\dfrac{1+\\sqrt{5}}{2}\\approx1.618",
      },
    ]
  },
];

// ── KaTeX renderer ──────────────────────────────────────────────────────────
function KTex({ tex, display=false }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!tex || !ref.current) return;
    const render = () => {
      try { ref.current.innerHTML = window.katex.renderToString(tex,{throwOnError:false,displayMode:display}); }
      catch(e) { if(ref.current) ref.current.textContent = tex; }
    };
    if (window.katex) { render(); return; }
    if (document.querySelector('script[data-katex]')) {
      const t = setInterval(()=>{ if(window.katex){clearInterval(t);render();} },50);
      return ()=>clearInterval(t);
    }
    const s = document.createElement("script");
    s.src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js";
    s.dataset.katex="1"; s.onload=render;
    document.head.appendChild(s);
  },[tex,display]);
  return <span ref={ref} style={{lineHeight:display?1.8:1.4}} />;
}

function Rule() { return <div style={{height:1,background:P.border,opacity:0.5,margin:"7px 0",flexShrink:0}} />; }

// ── HOME ────────────────────────────────────────────────────────────────────
function HomeScreen({ onSelectDay }) {
  return (
    <div style={{minHeight:"100vh",background:P.pageBg,display:"flex",flexDirection:"column",alignItems:"center",padding:"40px 20px 60px",boxSizing:"border-box"}}>
      <div style={{fontFamily:"'IM Fell English',serif",fontSize:13,color:ACCENT,marginBottom:3}}>{BRAND}</div>
      <div style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:P.textMuted,fontStyle:"italic",marginBottom:32}}>IB Mathematics AA HL · Daily Problem Series</div>
      <div style={{width:"100%",maxWidth:400}}>
        <div style={{fontFamily:"'IM Fell English',serif",fontSize:22,color:P.textPrimary,marginBottom:6}}>Choose a Day</div>
        <div style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:P.textMuted,fontStyle:"italic",marginBottom:24}}>Each day builds on the last. Tap a day to begin or catch up.</div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {DAYS.map((d) => (
            <button key={d.day} onClick={()=>onSelectDay(d.day)} style={{width:"100%",padding:"18px 20px",background:P.cardBg,border:`1px solid ${P.border}`,borderRadius:10,cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:16,boxShadow:"0 1px 4px rgba(80,50,20,0.07)"}}>
              <div style={{width:44,height:44,borderRadius:8,background:d.color,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{fontFamily:"'IM Fell English',serif",fontSize:20,color:"#fff",fontWeight:700}}>{d.day}</span>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontFamily:"'IM Fell English',serif",fontSize:15,color:P.textPrimary,marginBottom:3}}>{d.topic}</div>
                <div style={{fontFamily:"'Crimson Text',serif",fontSize:12,color:P.textMuted,fontStyle:"italic"}}>{d.module} · {d.problems.length} problems</div>
              </div>
              <div style={{fontFamily:"'Crimson Text',serif",fontSize:18,color:P.textFaint}}>→</div>
            </button>
          ))}
          {[3,4,5,6,7].map(n=>(
            <div key={n} style={{width:"100%",padding:"18px 20px",background:P.cardBg,border:`1px solid ${P.border}`,borderRadius:10,display:"flex",alignItems:"center",gap:16,opacity:0.4,boxSizing:"border-box"}}>
              <div style={{width:44,height:44,borderRadius:8,background:P.border,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{fontFamily:"'IM Fell English',serif",fontSize:20,color:P.textFaint}}>{n}</span>
              </div>
              <div>
                <div style={{fontFamily:"'IM Fell English',serif",fontSize:15,color:P.textMuted}}>Coming soon</div>
                <div style={{fontFamily:"'Crimson Text',serif",fontSize:12,color:P.textFaint,fontStyle:"italic"}}>Day {n} · Advanced Algebraic Manipulation</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── PROBLEM PICKER ──────────────────────────────────────────────────────────
function ProblemPicker({ day, onSelect, onBack }) {
  return (
    <div style={{minHeight:"100vh",background:P.pageBg,display:"flex",flexDirection:"column",alignItems:"center",padding:"32px 20px 60px",boxSizing:"border-box"}}>
      <div style={{width:"100%",maxWidth:400}}>
        <button onClick={onBack} style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:P.textMuted,fontStyle:"italic",background:"none",border:"none",cursor:"pointer",marginBottom:20,padding:0}}>← Back to days</button>
        <div style={{fontFamily:"'IM Fell English',serif",fontSize:22,color:P.textPrimary,marginBottom:4}}>Day {day.day}</div>
        <div style={{fontFamily:"'Crimson Text',serif",fontSize:14,color:P.textMuted,fontStyle:"italic",marginBottom:24}}>{day.topic}</div>
        <div style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:P.textSub,marginBottom:12}}>Jump to a problem:</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:24}}>
          {day.problems.map((prob)=>{
            const tm=TIER[prob.tier];
            return (
              <button key={prob.num} onClick={()=>onSelect(prob.num-1)} style={{padding:"14px 12px",background:P.cardBg,border:`1px solid ${P.border}`,borderRadius:8,cursor:"pointer",textAlign:"left",display:"flex",flexDirection:"column",gap:4}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontFamily:"'IM Fell English',serif",fontSize:18,color:P.textPrimary}}>Q{prob.num}</span>
                  <span style={{fontFamily:"'Crimson Text',serif",fontSize:9,padding:"1px 6px",borderRadius:3,background:tm.bg,color:tm.color,border:`1px solid ${tm.border}`,fontWeight:600}}>{prob.tier}</span>
                </div>
                <div style={{fontFamily:"'Crimson Text',serif",fontSize:11,color:P.textMuted,fontStyle:"italic",lineHeight:1.3}}>{prob.label}</div>
              </button>
            );
          })}
        </div>
        <button onClick={()=>onSelect(0)} style={{width:"100%",padding:"14px",background:ACCENT,border:"none",borderRadius:8,color:"#fff",fontFamily:"'IM Fell English',serif",fontSize:16,cursor:"pointer"}}>
          Start from the beginning →
        </button>
      </div>
    </div>
  );
}

// ── PROBLEM SLIDE ───────────────────────────────────────────────────────────
function ProblemSlide({ s, showAnswer, showWorking, onReveal, onWorking }) {
  const m = TIER[s.tier];
  return (
    <div style={{width:"100%",height:"100%",background:P.cardBg,display:"flex",flexDirection:"column",padding:"16px 18px 12px",boxSizing:"border-box",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:0,left:0,width:5,height:"100%",background:m.color,borderRadius:"12px 0 0 12px"}} />

      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexShrink:0}}>
        <div>
          <div style={{fontFamily:"'IM Fell English',serif",fontSize:10,color:P.textSub,marginBottom:5}}>{BRAND}</div>
          <div style={{display:"flex",gap:6,alignItems:"center"}}>
            <span style={{fontFamily:"'Crimson Text',serif",fontSize:10,padding:"1px 7px",borderRadius:3,background:m.bg,color:m.color,border:`1px solid ${m.border}`,fontWeight:600}}>{s.tier}</span>
            <span style={{fontFamily:"'Crimson Text',serif",fontSize:11,color:P.textSecond,fontStyle:"italic"}}>{s.label}</span>
          </div>
        </div>
        <div style={{fontFamily:"'IM Fell English',serif",fontSize:40,color:P.textFaint,lineHeight:1,userSelect:"none"}}>{String(s.num).padStart(2,"0")}</div>
      </div>

      <Rule />

      {/* Question */}
      <div style={{flexShrink:1,overflowY:"auto",maxHeight:"180px"}}>
        {s.questionText && <div style={{fontFamily:"'Spectral',serif",fontSize:12,color:P.textPrimary,lineHeight:1.5,marginBottom:6}}>{s.questionText}</div>}
        {s.multiPart && (
          <div style={{display:"flex",flexDirection:"column",gap:4,marginBottom:6}}>
            {s.multiPart.map((p,i)=>(
              <div key={i} style={{display:"flex",gap:7}}>
                <span style={{fontFamily:"'IM Fell English',serif",fontSize:12,color:ACCENT,minWidth:22,flexShrink:0}}>{p.label}</span>
                <span style={{fontFamily:"'Spectral',serif",fontSize:11,color:P.textSecond,lineHeight:1.5}}>{p.text}</span>
              </div>
            ))}
          </div>
        )}
        {s.latex && (
          <div style={{textAlign:"center",padding:"7px 4px",background:P.pageBg,borderRadius:6,border:`1px solid ${P.border}`,overflowX:"auto",marginBottom:6}}>
            <KTex tex={s.latex} display={true} />
          </div>
        )}
      </div>

      {/* Hint — always visible */}
      <div style={{flexShrink:0,padding:"6px 10px",background:P.pageBg,borderLeft:`3px solid ${ACCENT}`,borderRadius:"0 4px 4px 0",marginBottom:6}}>
        <div style={{fontFamily:"'Crimson Text',serif",fontSize:10,color:P.textSub,fontStyle:"italic",marginBottom:1}}>Hint</div>
        <div style={{fontFamily:"'Spectral',serif",fontSize:11,color:P.textSecond}}><KTex tex={s.hint} /></div>
      </div>

      {/* Answer / Working */}
      <div style={{flexShrink:0}}>
        {showWorking ? (
          <div style={{padding:"8px 10px",background:m.bg,border:`1px solid ${m.border}`,borderRadius:6,overflowX:"auto",overflowY:"auto",maxHeight:"110px"}}>
            <KTex tex={s.workingLatex} display={true} />
          </div>
        ) : showAnswer ? (
          <div style={{display:"flex",gap:6}}>
            <div style={{flex:1,padding:"8px 10px",background:m.bg,border:`1px solid ${m.border}`,borderRadius:6,textAlign:"center",overflowX:"auto"}}>
              <KTex tex={s.answerLatex} />
            </div>
            <button onClick={onWorking} style={{padding:"8px 10px",background:P.pageBg,border:`1px solid ${P.border}`,borderRadius:6,color:P.textMuted,fontFamily:"'Crimson Text',serif",fontSize:11,fontStyle:"italic",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>Working →</button>
          </div>
        ) : (
          <button onClick={onReveal} style={{width:"100%",padding:"9px",background:P.pageBg,border:`1px solid ${P.border}`,borderRadius:6,color:P.textMuted,fontFamily:"'Crimson Text',serif",fontSize:13,fontStyle:"italic",cursor:"pointer"}}>Tap to reveal answer</button>
        )}
        <div style={{display:"flex",justifyContent:"center",gap:4,marginTop:8,flexShrink:0}}>
          {Array.from({length:10}).map((_,i)=>(
            <div key={i} style={{width:i===s.num-1?14:4,height:3,borderRadius:2,background:i===s.num-1?ACCENT:P.border,transition:"width 0.3s"}} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── CAROUSEL VIEW ───────────────────────────────────────────────────────────
function CarouselView({ day, startIndex, onBack }) {
  const [current,setCurrent]   = useState(startIndex);
  const [revealed,setRevealed] = useState({});
  const [working,setWorking]   = useState({});
  const [dragStart,setDragStart] = useState(null);
  const [dragging,setDragging]   = useState(false);
  const [dragDelta,setDragDelta] = useState(0);

  const problems=day.problems, total=problems.length, prob=problems[current];
  const goTo=(i)=>{ if(i>=0&&i<total) setCurrent(i); };
  const dn=(e)=>{ setDragging(true); setDragStart(e.clientX??e.touches?.[0]?.clientX); setDragDelta(0); };
  const mv=(e)=>{ if(!dragging) return; setDragDelta((e.clientX??e.touches?.[0]?.clientX)-dragStart); };
  const up=()=>{ if(!dragging) return; setDragging(false); if(dragDelta<-40) goTo(current+1); else if(dragDelta>40) goTo(current-1); setDragDelta(0); };

  return (
    <div style={{minHeight:"100vh",background:P.pageBg,display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 40px",boxSizing:"border-box"}}>
      <div style={{width:"100%",maxWidth:400,display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <button onClick={onBack} style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:P.textMuted,fontStyle:"italic",background:"none",border:"none",cursor:"pointer",padding:0}}>← All days</button>
        <div style={{fontFamily:"'IM Fell English',serif",fontSize:13,color:P.textPrimary,textAlign:"right"}}>Day {day.day} · {day.topic}</div>
      </div>

      <div style={{width:"100%",maxWidth:400}}>
        <div
          onMouseDown={dn} onMouseMove={mv} onMouseUp={up} onMouseLeave={up}
          onTouchStart={dn} onTouchMove={mv} onTouchEnd={up}
          style={{width:"100%",aspectRatio:"1/1",borderRadius:12,overflow:"hidden",cursor:"grab",userSelect:"none",boxShadow:"0 2px 16px rgba(80,50,20,0.10)",border:`1px solid ${P.border}`}}
        >
          <ProblemSlide s={prob} showAnswer={!!revealed[prob.num]} showWorking={!!working[prob.num]}
            onReveal={()=>setRevealed(r=>({...r,[prob.num]:true}))}
            onWorking={()=>setWorking(w=>({...w,[prob.num]:true}))}
          />
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:5,marginTop:12}}>
          {problems.map((_,i)=>(
            <div key={i} onClick={()=>goTo(i)} style={{width:i===current?18:5,height:5,borderRadius:3,background:i===current?ACCENT:P.border,cursor:"pointer",transition:"all 0.25s"}} />
          ))}
        </div>
      </div>

      <div style={{display:"flex",alignItems:"center",gap:16,marginTop:18}}>
        <button onClick={()=>goTo(current-1)} disabled={current===0} style={{padding:"9px 20px",background:P.cardBg,border:`1px solid ${P.border}`,borderRadius:6,color:current===0?P.border:P.textMuted,cursor:current===0?"not-allowed":"pointer",fontFamily:"'Crimson Text',serif",fontSize:14}}>← Prev</button>
        <span style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:P.textMuted,fontStyle:"italic",minWidth:52,textAlign:"center"}}>{current+1} / {total}</span>
        <button onClick={()=>goTo(current+1)} disabled={current===total-1} style={{padding:"9px 20px",background:current===total-1?P.cardBg:ACCENT,border:`1px solid ${current===total-1?P.border:ACCENT}`,borderRadius:6,color:current===total-1?P.border:"#fff",cursor:current===total-1?"not-allowed":"pointer",fontFamily:"'Crimson Text',serif",fontSize:14,fontWeight:600}}>Next →</button>
      </div>

      {/* Jump bar */}
      <div style={{width:"100%",maxWidth:400,marginTop:18}}>
        <div style={{fontFamily:"'Crimson Text',serif",fontSize:11,color:P.textFaint,fontStyle:"italic",marginBottom:8,textAlign:"center"}}>Jump to question</div>
        <div style={{display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap"}}>
          {problems.map((_,i)=>{
            const tm=TIER[problems[i].tier];
            return (
              <button key={i} onClick={()=>goTo(i)} style={{width:34,height:34,borderRadius:6,background:i===current?ACCENT:tm.bg,border:`1px solid ${i===current?ACCENT:tm.border}`,color:i===current?"#fff":tm.color,fontFamily:"'IM Fell English',serif",fontSize:14,cursor:"pointer",fontWeight:600,transition:"all 0.2s"}}>{i+1}</button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── ROOT ────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,setScreen]           = useState("home");
  const [selectedDay,setSelectedDay] = useState(null);
  const [startIndex,setStartIndex]   = useState(0);

  const handleSelectDay=(dayNum)=>{ setSelectedDay(DAYS.find(d=>d.day===dayNum)); setScreen("picker"); };
  const handleSelectProblem=(idx)=>{ setStartIndex(idx); setScreen("carousel"); };

  if(screen==="home")     return <HomeScreen onSelectDay={handleSelectDay} />;
  if(screen==="picker")   return <ProblemPicker day={selectedDay} onSelect={handleSelectProblem} onBack={()=>setScreen("home")} />;
  if(screen==="carousel") return <CarouselView  day={selectedDay} startIndex={startIndex} onBack={()=>setScreen("picker")} />;
}
