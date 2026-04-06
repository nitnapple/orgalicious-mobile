'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const fadeUp = (delay = 0) => ({
  animation: `fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) both`,
  animationDelay: `${delay}s`,
});

export default function Hero() {
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const [scrollY, setScrollY] = useState(0);
  const [heroHeight, setHeroHeight] = useState(0);
  const heroRef = useRef(null);
  const targets = [2018, 5000, 0, 2];

  useEffect(() => {
    const timeout = setTimeout(() => {
      const startTime = performance.now();
      const duration = 1800;
      function tick(now) {
        const p = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setCounts(targets.map((t) => Math.floor(t * eased)));
        if (p < 1) requestAnimationFrame(tick);
        else setCounts(targets);
      }
      requestAnimationFrame(tick);
    }, 950);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    const onResize = () => {
      if (heroRef.current) setHeroHeight(heroRef.current.offsetHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onResize();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const stats = [
    { value: counts[0], suffix: '',  label: 'Est. Year'     },
    { value: counts[1], suffix: '+', label: 'Happy Clients'  },
    { value: 0,         suffix: '',  label: 'Preservatives', fixed: true },
    { value: counts[3], suffix: '',  label: 'Delivery Slots' },
  ];

  // Scroll progress through hero (0 → 1)
  const progress = heroHeight > 0 ? Math.min(scrollY / (heroHeight * 0.55), 1) : 0;

  // Each card floats upward at a different parallax rate as user scrolls
  const c1 = { transform: `translateY(${-progress * 55}px) rotate(-4deg)`, opacity: Math.max(0.15, 1 - progress * 0.35) };
  const c2 = { transform: `translateY(${-progress * 85}px) rotate(2.5deg)`, opacity: Math.max(0.15, 1 - progress * 0.2) };
  const c3 = { transform: `translateY(${-progress * 40}px) rotate(-1.5deg)`, opacity: Math.max(0.15, 1 - progress * 0.45) };

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #071e2b 0%, #0d3347 50%, #071e2b 100%)',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '72px',
      }}
    >
      {/* Ambient glows */}
      <div style={{ position:'absolute', top:'-80px', right:'-80px', width:'360px', height:'360px', borderRadius:'50%', background:'radial-gradient(circle, rgba(140,198,63,0.1) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-80px', left:'-100px', width:'440px', height:'440px', borderRadius:'50%', background:'radial-gradient(circle, rgba(140,198,63,0.06) 0%, transparent 70%)', pointerEvents:'none' }} />

      {/* Floating leaf accents */}
      <div className="animate-[float1_6s_ease-in-out_infinite]" style={{ position:'absolute', top:'18%', left:'4%', width:'50px', height:'50px', opacity:0.12, pointerEvents:'none' }}>
        <svg viewBox="0 0 60 60" fill="none"><ellipse cx="30" cy="30" rx="20" ry="28" fill="#8cc63f" transform="rotate(-30 30 30)" /></svg>
      </div>
      <div className="animate-[float2_8s_ease-in-out_infinite]" style={{ position:'absolute', top:'60%', right:'6%', width:'36px', height:'36px', opacity:0.1, pointerEvents:'none' }}>
        <svg viewBox="0 0 60 60" fill="none"><ellipse cx="30" cy="30" rx="15" ry="22" fill="#8cc63f" transform="rotate(20 30 30)" /></svg>
      </div>

      {/* HERO LAYOUT */}
      <div className="hero-layout" style={{
        maxWidth:'1240px', margin:'0 auto', padding:'0 20px',
        display:'flex', flexDirection:'column', alignItems:'center',
        position:'relative', zIndex:10,
      }}>

        {/* ── TEXT COLUMN ── */}
        <div className="hero-text" style={{ width:'100%', textAlign:'center', paddingTop:'32px' }}>

          <div style={{ ...fadeUp(0.1), display:'inline-flex', alignItems:'center', gap:'8px', marginBottom:'16px', background:'rgba(140,198,63,0.08)', border:'1px solid rgba(140,198,63,0.2)', borderRadius:'999px', padding:'6px 16px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="8" cy="8" r="4" fill="#8cc63f" /><circle cx="16" cy="8" r="4" fill="#8cc63f" /><circle cx="12" cy="16" r="4" fill="#8cc63f" />
            </svg>
            <span style={{ fontSize:'9px', letterSpacing:'4px', color:'rgba(255,255,255,0.6)', fontFamily:'DM Sans, sans-serif', fontWeight:400, textTransform:'uppercase' }}>WHOLE&nbsp;&nbsp;FOODS</span>
          </div>

          <h1 style={{ ...fadeUp(0.25), fontFamily:"'Poppins', sans-serif", fontWeight:900, fontSize:'clamp(56px, 16vw, 88px)', color:'#8cc63f', lineHeight:0.9, letterSpacing:'2px', margin:0 }}>
            orgalicious
          </h1>
          <p style={{ ...fadeUp(0.38), fontFamily:"'Poppins', sans-serif", fontWeight:700, fontSize:'clamp(22px, 7vw, 38px)', color:'rgba(255,255,255,0.85)', letterSpacing:'8px', marginTop:'4px', marginBottom:'20px' }}>
            mealprep
          </p>

          <p style={{ ...fadeUp(0.52), fontSize:'clamp(15px, 4vw, 19px)', fontFamily:'DM Sans, sans-serif', fontWeight:600, color:'white', lineHeight:1.5, maxWidth:'540px', margin:'0 auto 10px' }}>
            Where <span style={{ color:'#8cc63f' }}>health meets flavor</span> &amp; <span style={{ color:'#8cc63f' }}>convenience meets nutrition.</span>
          </p>
          <p style={{ ...fadeUp(0.62), fontSize:'13px', fontFamily:'DM Sans, sans-serif', color:'rgba(255,255,255,0.5)', lineHeight:1.7, maxWidth:'460px', margin:'0 auto 28px' }}>
            Since July 2018, Orgalicious has revolutionized meal prep by serving fresh, flavor-packed meals designed to fuel your fitness goals.
          </p>

          {/* CTAs */}
          <div style={{ ...fadeUp(0.72), display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap', marginBottom:'32px' }}>
            <a href="#menu" style={{ display:'inline-flex', alignItems:'center', gap:'8px', backgroundColor:'#8cc63f', color:'#071e2b', padding:'13px 26px', borderRadius:'8px', fontSize:'14px', fontFamily:'DM Sans, sans-serif', fontWeight:700, textDecoration:'none', letterSpacing:'0.5px', transition:'all 0.2s', minWidth:'140px', justifyContent:'center' }}
              onMouseEnter={(e)=>{ e.currentTarget.style.backgroundColor='#b5e04a'; e.currentTarget.style.transform='translateY(-2px)'; }}
              onMouseLeave={(e)=>{ e.currentTarget.style.backgroundColor='#8cc63f'; e.currentTarget.style.transform='none'; }}>
              <span>Explore Menu</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="#packages" style={{ display:'inline-flex', alignItems:'center', gap:'8px', backgroundColor:'transparent', color:'white', padding:'13px 26px', borderRadius:'8px', border:'1.5px solid rgba(255,255,255,0.25)', fontSize:'14px', fontFamily:'DM Sans, sans-serif', fontWeight:600, textDecoration:'none', transition:'all 0.2s', minWidth:'140px', justifyContent:'center' }}
              onMouseEnter={(e)=>{ e.currentTarget.style.borderColor='#8cc63f'; e.currentTarget.style.color='#8cc63f'; }}
              onMouseLeave={(e)=>{ e.currentTarget.style.borderColor='rgba(255,255,255,0.25)'; e.currentTarget.style.color='white'; }}>
              View Packages
            </a>
          </div>

          {/* Stats */}
          <div style={{ ...fadeUp(0.86), display:'flex', justifyContent:'center', gap:'clamp(16px, 5vw, 44px)', padding:'clamp(16px, 4vw, 24px) 20px', background:'rgba(255,255,255,0.03)', borderRadius:'16px', border:'1px solid rgba(255,255,255,0.06)', maxWidth:'500px', margin:'0 auto' }}>
            {stats.map((stat) => (
              <div key={stat.label} style={{ textAlign:'center' }}>
                <div style={{ fontFamily:'Bebas Neue, sans-serif', fontSize:'clamp(22px, 5vw, 34px)', color:'#8cc63f', lineHeight:1, letterSpacing:'1px' }}>
                  {stat.fixed ? '0' : `${stat.value}${stat.suffix}`}
                </div>
                <div style={{ fontSize:'10px', color:'rgba(255,255,255,0.45)', fontFamily:'DM Sans, sans-serif', letterSpacing:'0.5px', marginTop:'3px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── MEAL IMAGES ── */}
        <div className="meal-images-col" style={{ width:'100%', position:'relative', marginTop:'48px', marginBottom:'52px' }}>
          <div className="meal-stack" style={{ display:'flex', gap:'10px', justifyContent:'center', alignItems:'flex-end', padding:'12px 0 0' }}>

            {/* Card 1 */}
            <div style={{
              ...c1, ...fadeUp(0.95),
              transition:'transform 0.1s linear, opacity 0.1s linear',
              borderRadius:'16px', overflow:'hidden',
              boxShadow:'0 24px 48px rgba(0,0,0,0.5), 0 0 0 1.5px rgba(140,198,63,0.2)',
              flex:'0 0 auto', width:'clamp(110px, 28vw, 190px)', aspectRatio:'3/4', position:'relative',
            }}>
              <Image src="/meals/meal-1.jpg" alt="Brown Rice with Grilled Chicken" fill style={{ objectFit:'cover' }} sizes="(max-width:768px) 28vw, 190px" />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(7,30,43,0.75) 0%, transparent 55%)' }} />
              <div style={{ position:'absolute', bottom:'10px', left:'10px', right:'10px' }}>
                <span style={{ fontSize:'9px', fontFamily:'DM Sans, sans-serif', color:'rgba(255,255,255,0.85)', fontWeight:600, lineHeight:1.3, display:'block' }}>Brown Rice &amp; Grilled Chicken</span>
                <div style={{ display:'flex', alignItems:'center', gap:'4px', marginTop:'4px' }}>
                  <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#ef4444', border:'1px solid #dc2626', display:'inline-block' }} />
                  <span style={{ fontSize:'8px', color:'rgba(255,255,255,0.5)', fontFamily:'DM Sans' }}>480 kcal</span>
                </div>
              </div>
            </div>

            {/* Card 2 — center hero card */}
            <div style={{
              ...c2, ...fadeUp(1.05),
              transition:'transform 0.1s linear, opacity 0.1s linear',
              borderRadius:'16px', overflow:'hidden',
              boxShadow:'0 36px 64px rgba(0,0,0,0.6), 0 0 0 2px rgba(140,198,63,0.45)',
              flex:'0 0 auto', width:'clamp(140px, 36vw, 230px)', aspectRatio:'3/4', position:'relative',
              zIndex:2, marginBottom:'-20px',
            }}>
              <Image src="/meals/meal-2.jpg" alt="Moong Dal Chilla with Paneer" fill style={{ objectFit:'cover' }} sizes="(max-width:768px) 36vw, 230px" />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(7,30,43,0.75) 0%, transparent 55%)' }} />
              <div style={{ position:'absolute', top:'10px', left:'10px', background:'#8cc63f', color:'#071e2b', fontSize:'8px', fontFamily:'DM Sans, sans-serif', fontWeight:700, letterSpacing:'1px', padding:'3px 8px', borderRadius:'20px' }}>FRESH</div>
              <div style={{ position:'absolute', bottom:'12px', left:'12px', right:'12px' }}>
                <span style={{ fontSize:'9px', fontFamily:'DM Sans, sans-serif', color:'rgba(255,255,255,0.85)', fontWeight:600, lineHeight:1.3, display:'block' }}>Moong Dal Chilla &amp; Paneer</span>
                <div style={{ display:'flex', alignItems:'center', gap:'4px', marginTop:'4px' }}>
                  <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#22c55e', border:'1px solid #16a34a', display:'inline-block' }} />
                  <span style={{ fontSize:'8px', color:'rgba(255,255,255,0.5)', fontFamily:'DM Sans' }}>390 kcal</span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div style={{
              ...c3, ...fadeUp(1.15),
              transition:'transform 0.1s linear, opacity 0.1s linear',
              borderRadius:'16px', overflow:'hidden',
              boxShadow:'0 24px 48px rgba(0,0,0,0.5), 0 0 0 1.5px rgba(140,198,63,0.2)',
              flex:'0 0 auto', width:'clamp(110px, 28vw, 190px)', aspectRatio:'3/4', position:'relative',
            }}>
              <Image src="/meals/meal-3.jpg" alt="Paneer Biriyani" fill style={{ objectFit:'cover' }} sizes="(max-width:768px) 28vw, 190px" />
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(7,30,43,0.75) 0%, transparent 55%)' }} />
              <div style={{ position:'absolute', bottom:'10px', left:'10px', right:'10px' }}>
                <span style={{ fontSize:'9px', fontFamily:'DM Sans, sans-serif', color:'rgba(255,255,255,0.85)', fontWeight:600, lineHeight:1.3, display:'block' }}>Paneer Biriyani</span>
                <div style={{ display:'flex', alignItems:'center', gap:'4px', marginTop:'4px' }}>
                  <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#22c55e', border:'1px solid #16a34a', display:'inline-block' }} />
                  <span style={{ fontSize:'8px', color:'rgba(255,255,255,0.5)', fontFamily:'DM Sans' }}>510 kcal</span>
                </div>
              </div>
            </div>

          </div>

          <p style={{ textAlign:'center', marginTop:'24px', fontSize:'10px', letterSpacing:'3px', color:'rgba(255,255,255,0.28)', fontFamily:'DM Sans, sans-serif', textTransform:'uppercase' }}>
            Fresh meals · Delivered daily
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position:'absolute', bottom:'24px', left:'50%', animation:'bounceY 2.2s ease-in-out infinite', display:'flex', flexDirection:'column', alignItems:'center', gap:'6px', opacity:0.4 }}>
        <span style={{ fontSize:'9px', letterSpacing:'2px', color:'white', fontFamily:'DM Sans' }}>SCROLL</span>
        <div style={{ width:'1px', height:'36px', background:'linear-gradient(to bottom, rgba(255,255,255,0.6), transparent)' }} />
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .hero-layout {
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            min-height: calc(100vh - 72px) !important;
            gap: 48px !important;
            padding-top: 20px !important;
            padding-bottom: 40px !important;
          }
          .hero-text {
            text-align: left !important;
            max-width: 520px !important;
            padding-top: 0 !important;
            flex-shrink: 0 !important;
          }
          .meal-images-col {
            margin-top: 0 !important;
            margin-bottom: 0 !important;
            flex: 1 !important;
            max-width: 560px !important;
          }
          .meal-stack {
            justify-content: flex-end !important;
            padding-right: 16px !important;
          }
          .meal-stack > div:nth-child(1) { width: 190px !important; }
          .meal-stack > div:nth-child(2) { width: 230px !important; margin-bottom: -28px !important; }
          .meal-stack > div:nth-child(3) { width: 190px !important; }
        }
      `}</style>
    </section>
  );
}
