'use client'
import Link from 'next/link'
import { useState } from 'react'

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  :root{
    --bg:#f5f3ee;--ink:#0d0d0d;--ink2:#3a3a3a;--muted:#8a8a8a;
    --green:#00c27a;--green-dark:#00935c;
    --surface:#fff;--surface2:#f0ede6;--border:#e0dbd0;--accent:#ff4d1c;
  }
  html{scroll-behavior:smooth}
  body{background:var(--bg);color:var(--ink);font-family:'DM Sans',sans-serif;font-size:16px;line-height:1.5;overflow-x:hidden}

  nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(245,243,238,.92);backdrop-filter:blur(16px);border-bottom:1px solid var(--border);padding:0 5%;height:64px;display:flex;align-items:center;justify-content:space-between;}
  .nav-logo{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;color:var(--ink);text-decoration:none}
  .nav-logo span{color:var(--green)}
  .nav-links{display:flex;align-items:center;gap:32px}
  .nav-links a{font-size:14px;color:var(--ink2);text-decoration:none;transition:color .15s}
  .nav-links a:hover{color:var(--green)}
  .nav-cta{background:var(--ink);color:#fff!important;border-radius:100px;padding:10px 22px;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;transition:all .15s;}
  .nav-cta:hover{background:var(--green)!important}

  .hero{min-height:100vh;display:flex;align-items:center;padding:120px 5% 80px;position:relative;overflow:hidden;background:var(--bg);}
  .hero::before{content:'';position:absolute;top:-200px;right:-200px;width:700px;height:700px;background:radial-gradient(circle,rgba(0,194,122,.12) 0%,transparent 70%);pointer-events:none;}
  .hero::after{content:'';position:absolute;bottom:-100px;left:-100px;width:500px;height:500px;background:radial-gradient(circle,rgba(255,77,28,.07) 0%,transparent 70%);pointer-events:none;}
  .hero-inner{max-width:1100px;margin:0 auto;width:100%;position:relative;z-index:1}

  .hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(0,194,122,.1);border:1px solid rgba(0,194,122,.3);border-radius:100px;padding:6px 14px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--green);margin-bottom:32px;animation:fadeUp .6s ease both;}
  .badge-dot{width:6px;height:6px;border-radius:50%;background:var(--green);animation:pulse 2s infinite}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}

  h1{font-family:'Syne',sans-serif;font-size:clamp(3rem,7vw,6rem);font-weight:800;line-height:1.0;letter-spacing:-.02em;margin-bottom:8px;animation:fadeUp .6s .1s ease both;}
  .hero-italic{font-family:'Instrument Serif',serif;font-style:italic;font-size:clamp(3rem,7vw,6rem);color:var(--green);display:block;animation:fadeUp .6s .15s ease both;}
  .hero-sub{font-size:clamp(1rem,2vw,1.25rem);color:var(--ink2);max-width:540px;margin:24px 0 40px;font-weight:300;line-height:1.7;animation:fadeUp .6s .2s ease both;}
  .hero-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap;animation:fadeUp .6s .25s ease both;}

  .btn-hero{background:var(--ink);color:#fff;border-radius:100px;padding:16px 32px;font-family:'Syne',sans-serif;font-size:14px;font-weight:700;text-decoration:none;transition:all .2s;display:inline-flex;align-items:center;gap:8px;}
  .btn-hero:hover{background:var(--green);transform:translateY(-2px);box-shadow:0 12px 32px rgba(0,194,122,.25)}
  .btn-hero-ghost{color:var(--ink);font-size:14px;text-decoration:none;display:inline-flex;align-items:center;gap:6px;border-bottom:1px solid var(--border);padding-bottom:2px;transition:all .15s;}
  .btn-hero-ghost:hover{border-color:var(--ink);gap:10px}

  .hero-proof{margin-top:64px;display:flex;align-items:center;gap:24px;flex-wrap:wrap;animation:fadeUp .6s .35s ease both;}
  .hero-avatars{display:flex}
  .avatar{width:36px;height:36px;border-radius:50%;border:2px solid var(--bg);margin-left:-10px;background:var(--surface2);display:flex;align-items:center;justify-content:center;font-size:14px;}
  .avatar:first-child{margin-left:0}
  .proof-text{font-size:13px;color:var(--muted)}
  .proof-text strong{color:var(--ink)}
  .proof-divider{width:1px;height:24px;background:var(--border)}
  .proof-stat{font-size:13px;color:var(--muted)}
  .proof-stat strong{color:var(--ink);font-size:18px;font-family:'Syne',sans-serif;font-weight:800;display:block}

  .section{padding:100px 5%}
  .container{max-width:1100px;margin:0 auto}
  .section-label{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:16px;display:block;}
  .section-title{font-family:'Syne',sans-serif;font-size:clamp(2rem,4vw,3rem);font-weight:800;line-height:1.1;letter-spacing:-.02em;margin-bottom:20px;}
  .section-body{font-size:17px;color:var(--ink2);max-width:560px;line-height:1.7;font-weight:300}

  .problem-grid{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:60px;border:1px solid var(--border);border-radius:24px;overflow:hidden;background:var(--surface);}
  .problem-col{padding:40px}
  .problem-col:first-child{border-right:1px solid var(--border)}
  .problem-tag{display:inline-block;border-radius:8px;padding:4px 12px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:20px;}
  .tag-red{background:rgba(255,77,28,.1);color:var(--accent)}
  .tag-green-light{background:rgba(0,194,122,.1);color:var(--green)}
  .problem-col h3{font-family:'Syne',sans-serif;font-size:20px;font-weight:800;margin-bottom:20px}
  .problem-list{list-style:none}
  .problem-list li{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);font-size:14px;color:var(--ink2);}
  .problem-list li:last-child{border-bottom:none}
  .li-icon{font-size:16px;flex-shrink:0;margin-top:1px}

  .steps{margin-top:60px;display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--border);border:1px solid var(--border);border-radius:20px;overflow:hidden}
  .step{background:var(--surface);padding:32px 24px}
  .step-num{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;letter-spacing:.1em;color:var(--muted);margin-bottom:20px;}
  .step-icon{font-size:28px;margin-bottom:14px}
  .step-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;margin-bottom:8px}
  .step-desc{font-size:13px;color:var(--ink2);line-height:1.6}
  .step-time{margin-top:14px;display:inline-block;background:rgba(0,194,122,.1);color:var(--green);border-radius:100px;padding:3px 10px;font-size:11px;font-weight:700;}

  .features-bg{background:var(--ink);color:#fff;padding:100px 5%}
  .features-bg .section-label{color:rgba(255,255,255,.4)}
  .features-bg .section-title{color:#fff}
  .features-bg .section-body{color:rgba(255,255,255,.6)}
  .features-grid{margin-top:60px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .feature-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:28px;transition:all .2s;}
  .feature-card:hover{background:rgba(255,255,255,.07);border-color:rgba(0,194,122,.3);transform:translateY(-4px)}
  .feature-icon{font-size:28px;margin-bottom:16px}
  .feature-title{font-family:'Syne',sans-serif;font-size:17px;font-weight:800;margin-bottom:8px;color:#fff}
  .feature-desc{font-size:13px;color:rgba(255,255,255,.5);line-height:1.7}

  .testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:60px}
  .testi-card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:28px;}
  .testi-stars{color:#f59e0b;font-size:13px;margin-bottom:16px;letter-spacing:2px}
  .testi-text{font-size:15px;color:var(--ink2);line-height:1.7;margin-bottom:20px;font-style:italic;font-family:'Instrument Serif',serif}
  .testi-author{display:flex;align-items:center;gap:12px}
  .testi-avatar{width:40px;height:40px;border-radius:50%;background:var(--surface2);display:flex;align-items:center;justify-content:center;font-size:18px}
  .testi-name{font-weight:600;font-size:13px}
  .testi-role{font-size:12px;color:var(--muted)}

  .pricing-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:60px}
  .price-card{background:var(--surface);border:1px solid var(--border);border-radius:24px;padding:32px;position:relative;transition:all .2s;}
  .price-card:hover{transform:translateY(-4px);box-shadow:0 20px 60px rgba(0,0,0,.08)}
  .price-card.featured{background:var(--ink);border-color:var(--ink);color:#fff;transform:scale(1.03);box-shadow:0 24px 64px rgba(0,0,0,.2);}
  .price-card.featured:hover{transform:scale(1.03) translateY(-4px)}
  .price-badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--green);color:#fff;border-radius:100px;padding:4px 14px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;}
  .price-name{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
  .price-card.featured .price-name{color:rgba(255,255,255,.5)}
  .price-amount{font-family:'Syne',sans-serif;font-size:52px;font-weight:800;line-height:1;margin-bottom:4px}
  .price-period{font-size:13px;color:var(--muted);margin-bottom:28px}
  .price-card.featured .price-period{color:rgba(255,255,255,.4)}
  .price-features{list-style:none;margin-bottom:32px}
  .price-features li{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:var(--ink2);padding:8px 0;border-bottom:1px solid var(--border);}
  .price-features li:last-child{border-bottom:none}
  .price-card.featured .price-features li{color:rgba(255,255,255,.7);border-bottom-color:rgba(255,255,255,.08)}
  .check{color:var(--green);font-size:14px;flex-shrink:0;margin-top:1px}
  .btn-price{width:100%;padding:14px;border-radius:12px;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;cursor:pointer;border:none;transition:all .2s;display:block;text-align:center;text-decoration:none;}
  .btn-price-dark{background:var(--ink);color:#fff;}
  .btn-price-dark:hover{background:var(--green);color:#fff}
  .btn-price-green{background:var(--green);color:#fff;}
  .btn-price-green:hover{background:var(--green-dark)}
  .btn-price-outline{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.2);}
  .btn-price-outline:hover{background:rgba(255,255,255,.1)}

  .faq-list{margin-top:48px;max-width:720px;margin-left:auto;margin-right:auto}
  .faq-item{border-bottom:1px solid var(--border);}
  .faq-q{width:100%;background:none;border:none;text-align:left;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:20px 0;font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:var(--ink);transition:color .15s;}
  .faq-q:hover{color:var(--green)}
  .faq-icon{font-size:20px;color:var(--muted);transition:transform .2s;display:inline-block}
  .faq-icon.open{transform:rotate(45deg)}
  .faq-a{font-size:14px;color:var(--ink2);line-height:1.8;padding-bottom:20px}

  .cta-section{background:var(--ink);padding:100px 5%;text-align:center;position:relative;overflow:hidden;}
  .cta-section::before{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:800px;height:400px;background:radial-gradient(ellipse,rgba(0,194,122,.15) 0%,transparent 70%);}
  .cta-section .section-title{color:#fff;font-size:clamp(2.5rem,5vw,4rem);position:relative;z-index:1}
  .cta-section .section-body{color:rgba(255,255,255,.5);margin:20px auto 40px;position:relative;z-index:1}
  .cta-green{background:var(--green)!important;position:relative;z-index:1}
  .cta-green:hover{background:#00e890!important;box-shadow:0 16px 48px rgba(0,194,122,.4)!important}

  footer{background:var(--ink);border-top:1px solid rgba(255,255,255,.08);padding:40px 5%;display:flex;align-items:center;justify-content:space-between;}
  .footer-logo{font-family:'Syne',sans-serif;font-size:16px;font-weight:800;color:#fff}
  .footer-logo span{color:var(--green)}
  .footer-text{font-size:12px;color:rgba(255,255,255,.3)}

  @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}

  @media(max-width:768px){
    .nav-links{display:none}
    .problem-grid{grid-template-columns:1fr}
    .problem-col:first-child{border-right:none;border-bottom:1px solid var(--border)}
    .steps{grid-template-columns:1fr 1fr}
    .features-grid,.testi-grid,.pricing-grid{grid-template-columns:1fr}
    .price-card.featured{transform:none}
    footer{flex-direction:column;gap:12px;text-align:center}
  }
`

// ── Remplace ces URLs par tes vrais liens Stripe ──
const STRIPE_PRO_URL = 'https://buy.stripe.com/REMPLACE_PAR_TON_LIEN_PRO'
const STRIPE_AGENCE_URL = 'https://buy.stripe.com/REMPLACE_PAR_TON_LIEN_AGENCE'

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null)

  const faqs = [
    {
      q: "Est-ce que l'IA écrit vraiment pour moi ?",
      a: "Oui. Tu fournis une URL ou un thème, l'IA génère un post complet optimisé pour LinkedIn. Tu peux publier directement ou ajouter une touche personnelle. La plupart des utilisateurs ajoutent 1-2 phrases pour l'authenticité."
    },
    {
      q: "Faut-il des connaissances techniques ?",
      a: "Zéro. L'interface est conçue pour être utilisée en 2 minutes sans formation. Tu cliques, tu copies, tu publies."
    },
    {
      q: "Les posts sont-ils détectés comme générés par IA ?",
      a: "Les posts sont calibrés pour sonner naturels et humains. En ajoutant 1-2 phrases personnelles, ils sont indétectables. Et de toute façon, l'utilisation d'outils IA pour rédiger est parfaitement normale en 2026."
    },
    {
      q: "Puis-je annuler à tout moment ?",
      a: "Oui, sans engagement, sans frais de résiliation. Tu annules en un clic depuis ton espace client. Aucune question posée."
    },
    {
      q: "Fonctionnera pour ma niche spécifique ?",
      a: "Oui. Tu configures tes propres sources (sites, thèmes, secteurs). L'outil s'adapte à n'importe quelle niche : RH, tech, finance, immobilier, coaching, marketing, e-commerce, etc."
    },
  ]

  return (
    <>
      <style>{CSS}</style>

      {/* NAV */}
      <nav>
        <a href="/" className="nav-logo">Linked<span>Auto</span></a>
        <div className="nav-links">
          <a href="#how">Comment ça marche</a>
          <a href="#pricing">Tarifs</a>
          <a href="#faq">FAQ</a>
        </div>
        <Link href="/dashboard" className="nav-cta">Essayer gratuitement →</Link>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-badge"><span className="badge-dot"></span> Outil IA n°1 pour LinkedIn en 2026</div>
          <h1>Poste sur LinkedIn<br/><span className="hero-italic">sans y passer ta vie.</span></h1>
          <p className="hero-sub">LinkedAuto génère automatiquement tes posts LinkedIn à partir de tes sources préférées. 15 minutes par semaine, et ton profil est actif tous les jours.</p>
          <div className="hero-actions">
            <Link href="/dashboard" className="btn-hero">Essayer gratuitement →</Link>
            <a href="#how" className="btn-hero-ghost">Voir comment ça marche ↓</a>
          </div>
          <div className="hero-proof">
            <div className="hero-avatars">
              {['👨‍💼','👩‍💻','👨‍🎨','👩‍🏫','＋'].map((e,i) => <div key={i} className="avatar">{e}</div>)}
            </div>
            <div className="proof-text"><strong>+230 professionnels</strong><br/>l'utilisent chaque semaine</div>
            <div className="proof-divider"></div>
            <div className="proof-stat"><strong>15 min</strong>par semaine en moyenne</div>
            <div className="proof-divider"></div>
            <div className="proof-stat"><strong>3×</strong>plus d'engagement</div>
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="section">
        <div className="container">
          <span className="section-label">Le problème</span>
          <h2 className="section-title">Tu sais que LinkedIn est essentiel.<br/>Mais tu n'as jamais le temps.</h2>
          <div className="problem-grid">
            <div className="problem-col">
              <span className="problem-tag tag-red">❌ Sans LinkedAuto</span>
              <h3>Ce que tu vis en ce moment</h3>
              <ul className="problem-list">
                {[
                  ['😩', "Tu passes 2h à fixer une page blanche pour trouver quoi écrire"],
                  ['😰', "Tu postes 1 fois par mois au lieu de 3 fois par semaine"],
                  ['📉', "Ton profil est invisible, tes concurrents captent les opportunités"],
                  ['🤯', "Quand tu trouves une idée, tu ne sais pas comment la structurer"],
                  ['⏰', "Tu repousses LinkedIn à « quand j'aurai le temps » — qui n'arrive jamais"],
                ].map(([icon, text], i) => (
                  <li key={i}><span className="li-icon">{icon}</span>{text}</li>
                ))}
              </ul>
            </div>
            <div className="problem-col">
              <span className="problem-tag tag-green-light">✅ Avec LinkedAuto</span>
              <h3>Ce que tu vis chaque lundi matin</h3>
              <ul className="problem-list">
                {[
                  ['⚡', "1 clic = 5 posts générés pour toute la semaine, en 30 secondes"],
                  ['📈', "Tu postes 3-5 fois par semaine sans effort, ton audience grandit"],
                  ['🎯', "Des posts calibrés pour l'algo LinkedIn : hooks, format, hashtags"],
                  ['🧠', "3 styles au choix : Expert, Storytelling, Viral — selon ton humeur"],
                  ['💰', "Plus de visibilité = plus d'inbounds, de clients, d'opportunités"],
                ].map(([icon, text], i) => (
                  <li key={i}><span className="li-icon">{icon}</span>{text}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" style={{background:'var(--surface2)',paddingTop:80,paddingBottom:80}} id="how">
        <div className="container">
          <span className="section-label">Comment ça marche</span>
          <h2 className="section-title">4 étapes, 15 minutes.<br/>C'est tout.</h2>
          <div className="steps">
            {[
              {num:'01',icon:'📡',title:'Configure tes sources',desc:"Ajoute tes médias et thèmes préférés une seule fois. Les Echos, TechCrunch, ta niche…",time:'Une seule fois'},
              {num:'02',icon:'⚡',title:'Génère la semaine',desc:"Un clic sur Générer la semaine. L'IA trouve des articles récents et crée 5 posts.",time:'30 secondes'},
              {num:'03',icon:'✏️',title:'Retouche si tu veux',desc:"Ajoute 1-2 phrases perso pour l'authenticité. Ou publie direct — c'est déjà optimisé.",time:'5-10 min'},
              {num:'04',icon:'🚀',title:'Copie et publie',desc:"Copie en 1 clic, ouvre LinkedIn, colle. Mardi-jeudi 8h-9h30 pour maximiser la portée.",time:'2 min/post'},
            ].map((s,i) => (
              <div key={i} className="step">
                <div className="step-num">ÉTAPE {s.num}</div>
                <div className="step-icon">{s.icon}</div>
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
                <span className="step-time">{s.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-bg">
        <div className="container">
          <span className="section-label">Fonctionnalités</span>
          <h2 className="section-title">Tout ce dont tu as besoin.<br/>Rien de superflu.</h2>
          <div className="features-grid">
            {[
              {icon:'🤖',title:'IA calibrée LinkedIn',desc:"Nos prompts sont optimisés pour l'algorithme LinkedIn 2026. Hooks, structure, longueur, hashtags — tout est calibré."},
              {icon:'📡',title:'Sources illimitées',desc:"Ajoute autant de sources que tu veux. N'importe quel site, RSS, thème ou niche. L'outil s'adapte à ton secteur."},
              {icon:'🎭',title:'3 styles de posts',desc:"Expert/autorité, Storytelling personnel, ou Viral punchy. Change de style selon ton objectif du moment."},
              {icon:'📅',title:'Planning semaine',desc:"Vue calendrier du lundi au vendredi. Tes posts répartis automatiquement avec les meilleures heures."},
              {icon:'💾',title:'Sauvegarde auto',desc:"Tous tes posts sauvegardés automatiquement. Retrouve l'historique de tout ce que tu as généré."},
              {icon:'📱',title:'100% responsive',desc:"Génère tes posts depuis ton téléphone le matin dans les transports. Interface optimisée mobile."},
            ].map((f,i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <span className="section-label">Ils l'utilisent déjà</span>
          <h2 className="section-title">Ce qu'ils en disent.</h2>
          <div className="testi-grid">
            {[
              {stars:'★★★★★',text:"J'ai triplé mon nombre d'abonnés en 2 mois. Je passe 15 min le lundi et mon LinkedIn tourne tout seul.",avatar:'👩‍💼',name:'Sophie L.',role:'Consultante RH indépendante'},
              {stars:'★★★★★',text:"En tant que dirigeant de PME, je n'avais pas le temps pour LinkedIn. 3 prospects inbounds ce mois-ci grâce à l'outil.",avatar:'👨‍💼',name:'Marc D.',role:'CEO, agence digitale'},
              {stars:'★★★★★',text:"Je l'ai recommandé à toute mon équipe commerciale. Chacun a sa propre voix, le ROI est évident.",avatar:'👩‍🔬',name:'Camille R.',role:'Directrice commerciale, SaaS B2B'},
            ].map((t,i) => (
              <div key={i} className="testi-card">
                <div className="testi-stars">{t.stars}</div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.avatar}</div>
                  <div><div className="testi-name">{t.name}</div><div className="testi-role">{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section" style={{background:'var(--surface2)'}} id="pricing">
        <div className="container">
          <span className="section-label">Tarifs</span>
          <h2 className="section-title">Simple et transparent.</h2>
          <p className="section-body">Sans engagement. Annule quand tu veux. Rentabilisé dès le premier client que LinkedIn t'apporte.</p>
          <div className="pricing-grid">
            <div className="price-card">
              <div className="price-name">Starter</div>
              <div className="price-amount">Gratuit</div>
              <div className="price-period">Pour tester</div>
              <ul className="price-features">
                {['5 posts générés/mois','3 sources maximum','2 styles de posts','Copie en 1 clic'].map((f,i)=><li key={i}><span className="check">✓</span>{f}</li>)}
                {['Planning semaine','Sauvegarde illimitée'].map((f,i)=><li key={i}><span className="check" style={{color:'var(--muted)'}}>✕</span><span style={{color:'var(--muted)'}}>{f}</span></li>)}
              </ul>
              <Link href="/dashboard" className="btn-price btn-price-dark">Commencer gratuitement</Link>
            </div>

            <div className="price-card featured">
              <div className="price-badge">⚡ Le plus populaire</div>
              <div className="price-name">Pro</div>
              <div className="price-amount">29€</div>
              <div className="price-period">par mois · sans engagement</div>
              <ul className="price-features">
                {['Posts illimités','Sources illimitées','3 styles (Expert, Story, Viral)','Planning semaine complet','Sauvegarde illimitée','Support prioritaire'].map((f,i)=><li key={i}><span className="check">✓</span>{f}</li>)}
              </ul>
              <a href={STRIPE_PRO_URL} className="btn-price btn-price-green" target="_blank" rel="noreferrer">Commencer — 29€/mois →</a>
            </div>

            <div className="price-card">
              <div className="price-name">Agence</div>
              <div className="price-amount">99€</div>
              <div className="price-period">par mois · jusqu'à 10 comptes</div>
              <ul className="price-features">
                {['Tout du plan Pro','Gestion multi-comptes','Marque blanche possible','Dashboard client séparé','Onboarding dédié','Facturation client incluse'].map((f,i)=><li key={i}><span className="check">✓</span>{f}</li>)}
              </ul>
              <a href={STRIPE_AGENCE_URL} className="btn-price btn-price-dark" target="_blank" rel="noreferrer">Contacter →</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container">
          <span className="section-label">FAQ</span>
          <h2 className="section-title" style={{textAlign:'center'}}>Questions fréquentes.</h2>
          <div className="faq-list">
            {faqs.map((f,i) => (
              <div key={i} className="faq-item">
                <button className="faq-q" onClick={() => setOpenFaq(openFaq===i ? null : i)}>
                  {f.q}
                  <span className={`faq-icon ${openFaq===i?'open':''}`}>+</span>
                </button>
                {openFaq===i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="cta-section">
        <div className="container">
          <h2 className="section-title">Arrête de remettre LinkedIn<br/>à demain.</h2>
          <p className="section-body">Rejoins +230 professionnels qui postent régulièrement sans y passer des heures.</p>
          <Link href="/dashboard" className={`btn-hero cta-green`}>Commencer gratuitement →</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Linked<span>Auto</span></div>
        <div className="footer-text">© 2026 LinkedAuto · Fait avec ⚡ et de l'IA</div>
      </footer>
    </>
  )
}