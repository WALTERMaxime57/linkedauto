'use client'
import { useState, useEffect, useCallback } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  :root{
    --bg:#07070e;--s1:#0f0f18;--s2:#16161f;--s3:#1e1e2a;
    --border:#252535;--border2:#32324a;
    --green:#6ee7b7;--purple:#a78bfa;--blue:#60a5fa;--orange:#fb923c;
    --text:#eeeef8;--muted:#6868a0;--dim:#3a3a58;
  }
  body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;font-size:14px}
  .app{display:flex;min-height:100vh}
  .sidebar{width:220px;min-width:220px;background:var(--s1);border-right:1px solid var(--border);display:flex;flex-direction:column;padding:24px 0;position:sticky;top:0;height:100vh;}
  .logo{padding:0 20px 28px;font-family:'Syne',sans-serif;font-size:15px;font-weight:800}
  .logo span{color:var(--green)}
  .logo a{color:var(--muted);font-size:11px;text-decoration:none;display:block;margin-top:4px}
  .logo a:hover{color:var(--green)}
  .nav-item{display:flex;align-items:center;gap:10px;padding:10px 20px;cursor:pointer;font-size:13px;color:var(--muted);border-left:2px solid transparent;transition:all .15s;}
  .nav-item:hover{color:var(--text);background:var(--s2)}
  .nav-item.active{color:var(--text);border-left-color:var(--green);background:var(--s2)}
  .nav-icon{font-size:16px;width:20px;text-align:center}
  .sidebar-footer{margin-top:auto;padding:20px;font-size:11px;color:var(--dim);line-height:1.6}
  .main{flex:1;overflow-y:auto;background:var(--bg);background-image:radial-gradient(ellipse 60% 40% at 80% 0%,rgba(167,139,250,.05) 0%,transparent 60%)}
  .topbar{padding:20px 32px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;background:rgba(7,7,14,.8);backdrop-filter:blur(12px);position:sticky;top:0;z-index:10;}
  .page-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:800}
  .topbar-right{display:flex;align-items:center;gap:10px}
  .content{padding:28px 32px}
  .btn{display:inline-flex;align-items:center;gap:6px;border-radius:10px;padding:9px 16px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;cursor:pointer;transition:all .15s;border:none;}
  .btn-primary{background:linear-gradient(135deg,var(--green),#34d399);color:#07070e;font-weight:700}
  .btn-primary:hover{opacity:.9;transform:translateY(-1px)}
  .btn-secondary{background:var(--s2);border:1px solid var(--border2);color:var(--text)}
  .btn-secondary:hover{border-color:var(--purple);color:var(--purple)}
  .btn-ghost{background:transparent;border:1px solid var(--border);color:var(--muted)}
  .btn-ghost:hover{border-color:var(--border2);color:var(--text)}
  .btn-danger{background:rgba(248,113,113,.1);border:1px solid rgba(248,113,113,.2);color:#f87171}
  .btn-danger:hover{background:rgba(248,113,113,.2)}
  .btn:disabled{opacity:.35;cursor:not-allowed;transform:none!important}
  .btn-sm{padding:6px 12px;font-size:12px;border-radius:8px}
  .card{background:var(--s1);border:1px solid var(--border);border-radius:16px;padding:20px}
  .card-lg{padding:24px}
  .card-title{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
  .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .stat{background:var(--s1);border:1px solid var(--border);border-radius:14px;padding:20px}
  .stat-value{font-family:'Syne',sans-serif;font-size:28px;font-weight:800;margin-bottom:4px}
  .stat-label{font-size:12px;color:var(--muted)}
  .stat-green .stat-value{color:var(--green)}
  .stat-purple .stat-value{color:var(--purple)}
  .stat-blue .stat-value{color:var(--blue)}
  input,textarea,select{background:var(--s2);border:1px solid var(--border);border-radius:10px;padding:10px 14px;color:var(--text);font-family:'DM Sans',sans-serif;font-size:13px;outline:none;transition:border-color .15s;width:100%;}
  input:focus,textarea:focus{border-color:var(--purple)}
  input::placeholder,textarea::placeholder{color:var(--dim)}
  .form-row{display:flex;gap:10px;margin-bottom:12px}
  .form-row input{flex:1}
  label{display:block;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
  .tag{display:inline-flex;align-items:center;gap:4px;border-radius:100px;padding:3px 10px;font-size:11px;font-weight:600;letter-spacing:.06em}
  .tag-green{background:rgba(110,231,183,.12);border:1px solid rgba(110,231,183,.25);color:var(--green)}
  .tag-purple{background:rgba(167,139,250,.12);border:1px solid rgba(167,139,250,.25);color:var(--purple)}
  .tag-dim{background:var(--s3);border:1px solid var(--border);color:var(--muted)}
  .source-item{display:flex;align-items:center;gap:14px;padding:14px 16px;background:var(--s2);border:1px solid var(--border);border-radius:12px;margin-bottom:10px;}
  .source-dot{width:8px;height:8px;border-radius:50%;background:var(--green);flex-shrink:0}
  .source-info{flex:1}
  .source-name{font-weight:500;font-size:13px;margin-bottom:2px}
  .source-url{font-size:11px;color:var(--muted)}
  .queue-item{background:var(--s1);border:1px solid var(--border);border-radius:14px;margin-bottom:12px;overflow:hidden;transition:border-color .15s;}
  .queue-item:hover{border-color:var(--border2)}
  .queue-header{display:flex;align-items:center;gap:12px;padding:14px 16px;cursor:pointer;}
  .queue-day{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;color:var(--muted);letter-spacing:.08em;text-transform:uppercase;width:36px;flex-shrink:0;text-align:center;}
  .queue-preview{flex:1;font-size:13px;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .queue-body{padding:0 16px 16px;border-top:1px solid var(--border)}
  .post-content{background:var(--s2);border-radius:10px;padding:14px;font-size:13px;line-height:1.75;white-space:pre-wrap;margin:12px 0;color:#d8d8f0;}
  .loading-bar{height:2px;background:linear-gradient(90deg,var(--green),var(--purple),var(--green));background-size:200% 100%;animation:shimmer 1.5s infinite;border-radius:2px;}
  @keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
  .spinner{width:18px;height:18px;border:2px solid var(--border);border-top-color:var(--green);border-radius:50%;animation:spin .7s linear infinite;display:inline-block;}
  @keyframes spin{to{transform:rotate(360deg)}}
  .week-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:20px}
  .day-col{background:var(--s1);border:1px solid var(--border);border-radius:14px;padding:14px;min-height:180px}
  .day-name{font-family:'Syne',sans-serif;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:12px;text-align:center}
  .day-empty{font-size:12px;color:var(--dim);text-align:center;margin-top:20px}
  .day-post{background:var(--s2);border:1px solid var(--border);border-radius:10px;padding:10px;font-size:11px;line-height:1.5;color:var(--text);margin-bottom:8px;cursor:pointer;transition:border-color .15s;}
  .day-post:hover{border-color:var(--purple)}
  .alert{border-radius:12px;padding:14px 16px;font-size:13px;margin-bottom:16px;display:flex;gap:10px;align-items:flex-start}
  .alert-info{background:rgba(96,165,250,.1);border:1px solid rgba(96,165,250,.25);color:var(--blue)}
  .alert-success{background:rgba(110,231,183,.1);border:1px solid rgba(110,231,183,.25);color:var(--green)}
  .empty{text-align:center;padding:48px 24px;color:var(--muted)}
  .empty-icon{font-size:36px;margin-bottom:12px}
  .empty-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:var(--text);margin-bottom:6px}
  @media(max-width:768px){.sidebar{display:none}.grid-3,.week-grid{grid-template-columns:1fr}.content{padding:16px}.topbar{padding:14px 16px}}
`;

const DAYS = ["Lundi","Mardi","Mercredi","Jeudi","Vendredi"];
const TONES = [
  {id:"pro",emoji:"💼",label:"Expert"},
  {id:"story",emoji:"📖",label:"Story"},
  {id:"viral",emoji:"🔥",label:"Viral"},
];
const DEFAULT_SOURCES = [
  {id:1,name:"Les Echos",url:"https://www.lesechos.fr",topic:"business & économie"},
  {id:2,name:"Journal du Net",url:"https://www.journaldunet.com",topic:"digital & tech"},
  {id:3,name:"Harvard Business Review FR",url:"https://www.hbrfrance.fr",topic:"management & leadership"},
];

const uid = () => Math.random().toString(36).slice(2,8);

async function callClaude(prompt) {
  const apiKey = process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY;
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST",
    headers:{"Content-Type":"application/json","x-api-key": apiKey, "anthropic-version": "2023-06-01"},
    body: JSON.stringify({
      model:"claude-sonnet-4-20250514",
      max_tokens:1000,
      messages:[{role:"user",content:prompt}],
    }),
  });
  const data = await res.json();
  if(data.error) throw new Error(data.error.message);
  return data.content.map(b=>b.text||"").join("").trim();
}

export default function Dashboard() {
  const [tab, setTab] = useState("dashboard");
  const [sources, setSources] = useState(DEFAULT_SOURCES);
  const [queue, setQueue] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [copied, setCopied] = useState(null);
  const [newSource, setNewSource] = useState({name:"",url:"",topic:""});
  const [customUrl, setCustomUrl] = useState("");
  const [tone, setTone] = useState("viral");

  useEffect(() => {
    const saved = localStorage.getItem("lk_queue");
    if(saved) try { setQueue(JSON.parse(saved)); } catch{}
  },[]);

  const saveQueue = useCallback((q) => {
    localStorage.setItem("lk_queue", JSON.stringify(q));
  },[]);

  const addToQueue = useCallback((post) => {
    setQueue(prev => { const next=[...prev,post]; saveQueue(next); return next; });
  },[saveQueue]);

  const removeFromQueue = useCallback((id) => {
    setQueue(prev => { const next=prev.filter(p=>p.id!==id); saveQueue(next); return next; });
  },[saveQueue]);

  const generateFromSource = async (source) => {
    setGenerating(true);
    setGenProgress(`✍️ Génération depuis ${source.name}…`);
    try {
      const toneDesc = {pro:"Expert/autorité avec chiffres et insights clés",story:"Storytelling personnel, commence par 'Je'",viral:"Très punchy, phrases courtes, emojis, hook ultra-accrocheur"}[tone];
      const prompt = `Tu es un expert LinkedIn. Génère un post LinkedIn sur le thème "${source.topic}" (source : ${source.url}) en style : ${toneDesc}. 150-250 mots, hook fort, français, 3-4 hashtags ciblés. Réponds UNIQUEMENT en JSON sans backticks : {"article_title":"titre","post":"contenu complet"}`;
      const raw = await callClaude(prompt);
      const parsed = JSON.parse(raw.replace(/```json|```/g,"").trim());
      const toneInfo = TONES.find(t=>t.id===tone);
      addToQueue({id:uid(),source:source.name,articleTitle:parsed.article_title,post:parsed.post,tone:toneInfo,day:DAYS[queue.length%5],dayIdx:queue.length%5,createdAt:new Date().toISOString()});
      setGenProgress(""); setTab("queue");
    } catch(e) {
      setGenProgress("❌ "+e.message);
      setTimeout(()=>setGenProgress(""),3000);
    } finally { setGenerating(false); }
  };

  const generateFromUrl = async () => {
    if(!customUrl.trim()) return;
    setGenerating(true); setGenProgress("✍️ Analyse et génération…");
    try {
      const toneDesc = {pro:"Expert/autorité avec chiffres",story:"Storytelling personnel, commence par 'Je'",viral:"Très punchy, phrases courtes, emojis"}[tone];
      const prompt = `Génère un post LinkedIn basé sur : ${customUrl}. Style : ${toneDesc}. 150-250 mots, hook fort, français, 3-4 hashtags. Réponds UNIQUEMENT en JSON sans backticks : {"article_title":"titre","post":"contenu"}`;
      const raw = await callClaude(prompt);
      const parsed = JSON.parse(raw.replace(/```json|```/g,"").trim());
      const toneInfo = TONES.find(t=>t.id===tone);
      addToQueue({id:uid(),source:"URL personnalisée",articleTitle:parsed.article_title,articleUrl:customUrl,post:parsed.post,tone:toneInfo,day:DAYS[queue.length%5],dayIdx:queue.length%5,createdAt:new Date().toISOString()});
      setCustomUrl(""); setGenProgress(""); setTab("queue");
    } catch(e) { setGenProgress("❌ "+e.message); setTimeout(()=>setGenProgress(""),3000); }
    finally { setGenerating(false); }
  };

  const generateWeek = async () => {
    setGenerating(true);
    for(let i=0;i<Math.min(sources.length,5);i++){
      setGenProgress(`Génération ${i+1}/5 — ${sources[i].name}…`);
      await generateFromSource(sources[i]);
      await new Promise(r=>setTimeout(r,600));
    }
    setGenerating(false); setGenProgress(""); setTab("planner");
  };

  const copyPost = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id); setTimeout(()=>setCopied(null),2000);
  };

  const addSource = () => {
    if(!newSource.name||!newSource.url) return;
    setSources(prev=>[...prev,{...newSource,id:uid()}]);
    setNewSource({name:"",url:"",topic:""});
  };

  const postsReady = queue.length;
  const postsByDay = DAYS.map(d=>queue.filter(p=>p.day===d));

  const nav = [
    {id:"dashboard",icon:"⚡",label:"Dashboard"},
    {id:"generate",icon:"✨",label:"Générer"},
    {id:"sources",icon:"📡",label:"Sources"},
    {id:"queue",icon:"📋",label:"File d'attente"},
    {id:"planner",icon:"📅",label:"Planning semaine"},
  ];

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="logo">
            Linked<span>Auto</span>
            <a href="/">← Retour accueil</a>
          </div>
          {nav.map(n=>(
            <div key={n.id} className={`nav-item ${tab===n.id?"active":""}`} onClick={()=>setTab(n.id)}>
              <span className="nav-icon">{n.icon}</span>{n.label}
              {n.id==="queue"&&queue.length>0&&(
                <span style={{marginLeft:"auto",background:"var(--green)",color:"#07070e",borderRadius:"100px",fontSize:"10px",fontWeight:700,padding:"1px 7px"}}>{queue.length}</span>
              )}
            </div>
          ))}
          <div className="sidebar-footer">Posts générés<br/><strong style={{color:"var(--text)",fontSize:"18px",fontFamily:"Syne"}}>{queue.length}</strong></div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div className="page-title">{nav.find(n=>n.id===tab)?.icon} {nav.find(n=>n.id===tab)?.label}</div>
            <div className="topbar-right">
              {generating
                ? <><span className="spinner"/><span style={{fontSize:12,color:"var(--muted)",marginLeft:8}}>{genProgress}</span></>
                : <button className="btn btn-primary" onClick={generateWeek} disabled={generating}>⚡ Générer la semaine</button>
              }
            </div>
          </div>
          {generating&&<div className="loading-bar"/>}

          <div className="content">

            {tab==="dashboard"&&(
              <>
                <div className="grid-3" style={{marginBottom:24}}>
                  <div className="stat stat-green"><div className="stat-value">{postsReady}</div><div className="stat-label">Posts en attente</div></div>
                  <div className="stat stat-purple"><div className="stat-value">{sources.length}</div><div className="stat-label">Sources actives</div></div>
                  <div className="stat stat-blue"><div className="stat-value">{queue.length}</div><div className="stat-label">Total générés</div></div>
                </div>
                <div className="alert alert-info"><span>💡</span><div>Clique sur <strong>⚡ Générer la semaine</strong> pour créer 5 posts automatiquement à partir de tes sources.</div></div>
                <div className="card card-lg">
                  <div className="card-title">Workflow</div>
                  {[
                    {icon:"📡",title:"Sources configurées",desc:"Tes médias sont prêts"},
                    {icon:"🔍",title:"Découverte d'articles",desc:"L'IA cherche les sujets récents"},
                    {icon:"✍️",title:"Génération des posts",desc:"3 styles disponibles"},
                    {icon:"📅",title:"Planning semaine",desc:"1 post par jour"},
                    {icon:"📋",title:"Copie & publication",desc:"1 clic pour copier"},
                  ].map((s,i)=>(
                    <div key={i} style={{display:"flex",gap:14,padding:"12px 0",borderBottom:i<4?"1px solid var(--border)":"none"}}>
                      <div style={{width:28,height:28,borderRadius:8,background:"var(--s2)",border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>{s.icon}</div>
                      <div><div style={{fontWeight:500,marginBottom:2}}>{s.title}</div><div style={{fontSize:12,color:"var(--muted)"}}>{s.desc}</div></div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab==="generate"&&(
              <>
                <div className="card card-lg" style={{marginBottom:20}}>
                  <div className="card-title">Style de post</div>
                  <div style={{display:"flex",gap:10,marginBottom:20}}>
                    {TONES.map(t=>(
                      <button key={t.id} className={`btn ${tone===t.id?"btn-secondary":"btn-ghost"}`}
                        style={tone===t.id?{borderColor:"var(--purple)",color:"var(--purple)"}:{}}
                        onClick={()=>setTone(t.id)}>{t.emoji} {t.label}</button>
                    ))}
                  </div>
                  <div className="card-title">Depuis une URL</div>
                  <div className="form-row">
                    <input type="text" placeholder="https://..." value={customUrl} onChange={e=>setCustomUrl(e.target.value)} onKeyDown={e=>e.key==="Enter"&&generateFromUrl()}/>
                    <button className="btn btn-primary" style={{whiteSpace:"nowrap"}} onClick={generateFromUrl} disabled={generating||!customUrl.trim()}>Générer →</button>
                  </div>
                </div>
                <div className="card card-lg">
                  <div className="card-title">Depuis tes sources</div>
                  {sources.map(s=>(
                    <div key={s.id} className="source-item">
                      <div className="source-dot"/>
                      <div className="source-info"><div className="source-name">{s.name}</div><div className="source-url">{s.topic||s.url}</div></div>
                      <button className="btn btn-secondary btn-sm" onClick={()=>generateFromSource(s)} disabled={generating}>✨ Générer</button>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab==="sources"&&(
              <>
                <div className="card card-lg" style={{marginBottom:20}}>
                  <div className="card-title">Ajouter une source</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                    <div><label>Nom</label><input placeholder="Les Echos" value={newSource.name} onChange={e=>setNewSource(p=>({...p,name:e.target.value}))}/></div>
                    <div><label>URL</label><input placeholder="https://..." value={newSource.url} onChange={e=>setNewSource(p=>({...p,url:e.target.value}))}/></div>
                  </div>
                  <div style={{marginBottom:12}}><label>Thème</label><input placeholder="business, RH, tech…" value={newSource.topic} onChange={e=>setNewSource(p=>({...p,topic:e.target.value}))}/></div>
                  <button className="btn btn-primary" onClick={addSource} disabled={!newSource.name||!newSource.url}>+ Ajouter</button>
                </div>
                <div className="card card-lg">
                  <div className="card-title">Sources actives ({sources.length})</div>
                  {sources.map(s=>(
                    <div key={s.id} className="source-item">
                      <div className="source-dot"/>
                      <div className="source-info"><div className="source-name">{s.name}</div><div className="source-url">{s.url}{s.topic&&` · ${s.topic}`}</div></div>
                      <button className="btn btn-danger btn-sm" onClick={()=>setSources(prev=>prev.filter(x=>x.id!==s.id))}>✕</button>
                    </div>
                  ))}
                </div>
              </>
            )}

            {tab==="queue"&&(
              queue.length===0
                ? <div className="empty"><div className="empty-icon">📭</div><div className="empty-title">Aucun post en attente</div><p style={{marginBottom:16}}>Génère des posts depuis l'onglet Générer</p><button className="btn btn-primary" onClick={()=>setTab("generate")}>✨ Générer maintenant</button></div>
                : queue.map(p=>(
                  <div key={p.id} className="queue-item">
                    <div className="queue-header" onClick={()=>setExpanded(expanded===p.id?null:p.id)}>
                      <div className="queue-day">{p.day?.slice(0,3)?.toUpperCase()}</div>
                      <div style={{flex:1}}>
                        <div className="queue-preview">{p.post}</div>
                        <div style={{display:"flex",gap:6,marginTop:4}}>
                          <span className="tag tag-purple">{p.tone?.emoji} {p.tone?.label}</span>
                          <span className="tag tag-dim">{p.source}</span>
                        </div>
                      </div>
                      <span style={{color:"var(--muted)",fontSize:12}}>{expanded===p.id?"▲":"▼"}</span>
                    </div>
                    {expanded===p.id&&(
                      <div className="queue-body">
                        {p.articleTitle&&<div style={{fontSize:12,color:"var(--muted)",marginBottom:8}}>📰 {p.articleTitle}</div>}
                        <div className="post-content">{p.post}</div>
                        <div style={{display:"flex",gap:8}}>
                          <button className="btn btn-secondary btn-sm" onClick={()=>copyPost(p.post,p.id)}>{copied===p.id?"✓ Copié !":"⎘ Copier"}</button>
                          <a href="https://www.linkedin.com/feed/" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" style={{textDecoration:"none"}}>🔗 LinkedIn</a>
                          <button className="btn btn-danger btn-sm" style={{marginLeft:"auto"}} onClick={()=>removeFromQueue(p.id)}>Supprimer</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
            )}

            {tab==="planner"&&(
              <>
                <div className="alert alert-success" style={{marginBottom:20}}><span>✅</span><div><strong>{postsReady} posts prêts.</strong> Publie mardi-jeudi entre 8h et 9h30 pour maximiser la portée.</div></div>
                <div className="week-grid">
                  {DAYS.map((day,i)=>(
                    <div key={day} className="day-col">
                      <div className="day-name">{day}</div>
                      {postsByDay[i].length===0
                        ? <div className="day-empty">— vide —</div>
                        : postsByDay[i].map(p=>(
                          <div key={p.id} className="day-post" onClick={()=>{setTab("queue");setExpanded(p.id);}}>
                            <div style={{marginBottom:4}}>{p.tone?.emoji} <strong>{p.tone?.label}</strong></div>
                            {p.post.slice(0,80)}…
                          </div>
                        ))
                      }
                    </div>
                  ))}
                </div>
                <div className="card">
                  <div className="card-title">💡 Tips LinkedIn</div>
                  {[["🕗 Meilleurs créneaux","Mardi & Jeudi 8h-9h30 · Mercredi 12h"],["📏 Fréquence","3-5 posts/semaine max. Régularité > quantité"],["💬 Engagement","Réponds à tous les commentaires dans les 2h"],["✏️ Personnalise","Ajoute 1-2 phrases perso avant de publier"]].map(([t,d],i)=>(
                    <div key={i} style={{padding:"10px 0",borderBottom:i<3?"1px solid var(--border)":"none"}}>
                      <div style={{fontWeight:500,marginBottom:3}}>{t}</div>
                      <div style={{fontSize:12,color:"var(--muted)"}}>{d}</div>
                    </div>
                  ))}
                </div>
              </>
            )}

          </div>
        </main>
      </div>
    </>
  );
}
