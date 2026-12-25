
export default function Home(){
const nav=[["🎮 เกมเด็ก","/games"],["🎬 ดูหนัง","/movies"],["🎵 ฟังเพลง","/music"],["📰 ข่าว","/news"],["📚 บทความ","/blog"],["🛍️ สินค้าแนะนำ","/shop"],["🛎️ บริการ","/services"]];
const tools=[["✍️","AI Caption Pro","เขียนแคปชั่นขายของให้น่าหยุดอ่าน พร้อมใช้ทุกแพลตฟอร์ม","https://gemini.google.com/app?hl=th"],["💡","AI Business Idea","คิดไอเดียธุรกิจจากทุนและทักษะ พร้อมแผนลงมือทำ 7 วัน","https://gemini.google.com/app?hl=th"],["🧮","Profit Calculator","คำนวณกำไรจริง รวมค่าส่งและค่าธรรมเนียม ก่อนตั้งราคา","/tools/calculator"],["👤","Dashboard สมาชิก","รวมเครื่องมือและเกมทั้งหมดไว้ในที่เดียว","/dashboard"]];
const life=[["🎮","เกมเด็ก","5 เกมสนุก ปลอดภัย เล่นฟรี","/games"],["🎬","ดูหนัง","แอปหนังถูกลิขสิทธิ์ครบทุกค่าย","/movies"],["🎵","ฟังเพลง","เพลงไทยและสากลจากแอปดัง","/music"],["📰","ข่าววันนี้","สำนักข่าวเชื่อถือได้ อ่านฟรี","/news"]];
const links=[["📘","Facebook","https://www.facebook.com"],["🛍️","Shopee","https://shopee.co.th"],["📦","Amazon","https://www.amazon.com"],["📸","Instagram","https://www.instagram.com"],["▶️","YouTube","https://www.youtube.com"]];
const faqs=[["ต้องโหลดแอปไหม?","ไม่ต้องครับ ใช้งานผ่านเว็บได้ทั้งมือถือและคอมพิวเตอร์"],["ใช้ฟรีจริงไหม?","ฟรีจริงครับ ทุกเครื่องมือและทุกเกม ไม่มีเครดิต ไม่มีค่าบริการ"],["ต้องสมัครสมาชิกไหม?","เครื่องมือและเกมใช้ได้เลย สมัครไว้เพื่อความสะดวกในการกลับมาใช้งาน"],["AI มาจากไหน?","เราเชื่อมต่อไปยัง Google Gemini ให้ใช้งานได้ทันที ไม่ต้องค้นหาเอง"]];
return <main className="wrap">
<style>{`
@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800&display=swap');
*{box-sizing:border-box} body{font-family:'Kanit',system-ui,sans-serif!important;background:#05070f!important}
.wrap{max-width:1180px;margin:auto;padding:26px 22px 10px;position:relative}
.wrap:before{content:"";position:fixed;inset:0;background:radial-gradient(700px 420px at 15% -5%,rgba(245,197,66,.16),transparent 60%),radial-gradient(800px 500px at 90% 0%,rgba(59,130,246,.14),transparent 60%),radial-gradient(600px 500px at 50% 110%,rgba(217,119,6,.10),transparent 60%);pointer-events:none;z-index:-1}
.nav{position:sticky;top:16px;z-index:40;background:rgba(10,14,28,.72);backdrop-filter:blur(18px);border:1px solid rgba(245,197,66,.22);border-radius:22px;padding:16px 20px;box-shadow:0 24px 60px rgba(0,0,0,.5)}
.navtop{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
.logo{font-size:22px;font-weight:800;letter-spacing:1.5px;color:#f5c542;text-decoration:none}
.logo span{color:#fff;font-weight:300}
.login{color:#e2e8f0;text-decoration:none;padding:10px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.16)}
.signup{background:linear-gradient(135deg,#fde68a,#f5c542 55%,#b45309);color:#111;padding:11px 24px;border-radius:999px;font-weight:800;text-decoration:none;box-shadow:0 10px 28px rgba(245,197,66,.35)}
.menu{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.07)}
.menu a{color:#cbd5e1;text-decoration:none;padding:8px 15px;border-radius:999px;font-size:15px;transition:.25s}
.menu a:hover{color:#111;background:linear-gradient(135deg,#fde68a,#f5c542);transform:translateY(-2px)}
.hero{text-align:center;padding:64px 10px 60px}
.badge{display:inline-block;color:#fde68a;border:1px solid rgba(245,197,66,.4);background:rgba(245,197,66,.08);padding:8px 20px;border-radius:999px;font-size:14px;letter-spacing:1px}
.hero h1{font-size:clamp(42px,7vw,76px);line-height:1.12;margin:26px 0 18px;font-weight:800}
.gold{background:linear-gradient(100deg,#fef3c7,#f5c542 45%,#b45309 80%,#fde68a);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{color:#a8b3c7;font-size:19px;font-weight:300}
.cta{display:inline-block;margin-top:30px;background:linear-gradient(135deg,#fde68a,#f5c542 55%,#b45309);color:#111;padding:17px 42px;border-radius:999px;font-weight:800;font-size:18px;text-decoration:none;box-shadow:0 16px 40px rgba(245,197,66,.35);transition:.25s}
.cta:hover{transform:translateY(-3px) scale(1.02)}
.trust{margin-top:22px;color:#7c8aa5;font-size:14px;letter-spacing:.5px}
.panel{background:linear-gradient(160deg,rgba(255,255,255,.055),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.09);border-radius:28px;padding:34px;box-shadow:0 30px 70px rgba(0,0,0,.4);margin-bottom:26px}
h2.title{text-align:center;font-size:clamp(28px,4vw,40px);margin:70px 0 8px;font-weight:700}
.sub{text-align:center;color:#8b98b0;font-weight:300;margin-bottom:34px}
.search{display:flex;gap:10px;max-width:720px;margin:auto}
.search input{flex:1;padding:17px 24px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.35);color:#fff;font-size:16px;font-family:inherit;outline:none}
.search input:focus{border-color:#f5c542;box-shadow:0 0 0 4px rgba(245,197,66,.15)}
.search button{background:linear-gradient(135deg,#fde68a,#f5c542);border:0;padding:0 34px;border-radius:999px;font-weight:800;cursor:pointer;font-family:inherit;font-size:16px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}
.card{background:linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012));border:1px solid rgba(255,255,255,.09);border-radius:24px;padding:30px 26px;color:#fff;text-decoration:none;transition:.3s;position:relative;overflow:hidden}
.card:before{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(245,197,66,.7),transparent)}
.card:hover{transform:translateY(-6px);border-color:rgba(245,197,66,.45);box-shadow:0 26px 50px rgba(0,0,0,.5)}
.icon{font-size:44px;margin-bottom:14px}
.card h3{margin:0 0 8px;font-size:21px}
.card p{color:#93a2bb;line-height:1.75;font-weight:300;margin:0 0 16px}
.go{color:#f5c542;font-weight:700}
.short{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:14px;margin-top:26px}
.short a{background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:22px 10px;text-align:center;color:#fff;text-decoration:none;transition:.25s}
.short a:hover{transform:translateY(-4px);border-color:rgba(245,197,66,.5)}
.faq{border-bottom:1px solid rgba(255,255,255,.08);padding:20px 4px}
.faq p{color:#93a2bb;font-weight:300;margin:6px 0 0}
.adbanner{background:linear-gradient(120deg,#fde68a,#f5c542 55%,#d97706);color:#111;border-radius:28px;padding:40px;text-align:center;margin:60px 0 26px;box-shadow:0 26px 60px rgba(217,119,6,.3)}
footer{border-top:1px solid rgba(255,255,255,.08);padding:30px 0;color:#7c8aa5;display:flex;justify-content:space-between;flex-wrap:wrap;gap:14px;font-weight:300}
footer a{color:#93a2bb;text-decoration:none}
.adside{position:fixed;right:16px;top:120px;width:185px;display:flex;flex-direction:column;gap:14px;z-index:20}
@media(max-width:1420px){.adside{display:none}}
@media(max-width:640px){.search{flex-direction:column}.search button{padding:15px}.panel{padding:24px 18px}.hero{padding:60px 4px 50px}}
`}</style>

<nav className="nav">
<div className="navtop"><a className="logo" href="/">◆ WEALTH <span>AI STUDIO</span></a>
<div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}><a className="login" href="/login">เข้าสู่ระบบ</a><a className="signup" href="/login">✨ สมัครสมาชิกฟรี</a></div></div>
<div className="menu">{nav.map(n=><a key={n[1]} href={n[1]}>{n[0]}</a>)}</div>
</nav><section style={{marginTop:22,background:"linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012))",border:"1px solid rgba(245,197,66,.28)",borderRadius:28,padding:22,boxShadow:"0 30px 70px rgba(0,0,0,.45)"}}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:16}}>
<b style={{fontSize:22}}>📺 ทีวีสด <span className="gold">ช่อง 8</span> <span style={{background:"#dc2626",color:"#fff",fontSize:13,padding:"4px 12px",borderRadius:999,verticalAlign:3}}>● LIVE</span></b>
<span style={{display:"flex",gap:10,flexWrap:"wrap"}}><a href="https://www.thaich8.com" target="_blank" rel="noreferrer" style={{color:"#fde68a",border:"1px solid rgba(245,197,66,.45)",padding:"9px 18px",borderRadius:999,textDecoration:"none",fontWeight:600}}>ดูสดเว็บทางการช่อง 8 →</a><a href="/news" style={{color:"#e2e8f0",border:"1px solid rgba(255,255,255,.16)",padding:"9px 18px",borderRadius:999,textDecoration:"none"}}>📰 ข่าวทั้งหมด</a></span></div>
<div style={{position:"relative",paddingTop:"56.25%",borderRadius:20,overflow:"hidden",background:"#000",border:"1px solid rgba(255,255,255,.1)"}}>
<iframe src="https://www.youtube.com/embed/live_stream?channel=UCtBu8Wb2BUoduUXJS9Uss7Q&autoplay=1&mute=1&playsinline=1&rel=0" title="ช่อง 8 ถ่ายทอดสด" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}}></iframe></div>
<p style={{color:"#93a2bb",fontWeight:300,margin:"14px 4px 2px"}}>🔇 เบราว์เซอร์บังคับให้เริ่มแบบปิดเสียง กดไอคอนลำโพงในจอเพื่อเปิดเสียง · ไลฟ์จากช่อง YouTube ทางการของช่อง 8 ตามผังรายการสด หากช่วงนั้นไม่มีไลฟ์ จอจะแสดงสถานะรอรายการถัดไป กดปุ่มเว็บทางการด้านบนเพื่อดูสดตลอดผังได้เลยครับ</p>
</section>

<section className="hero">
<span className="badge">✦ เครื่องมือ AI สำหรับคนขายของและอยากมีรายได้เสริม</span>
<h1>เขียนขาย คิดธุรกิจ คำนวณกำไร<br/><span className="gold">จบในเว็บเดียว</span></h1>
<p>ใช้ฟรีทุกคน ไม่มีเครดิต ไม่ต้องใส่บัตร ไม่ต้องโหลดแอป</p>
<a className="cta" href="https://gemini.google.com/app?hl=th">เปิด Gemini ฟรี →</a>
<div className="trust">🔒 ล็อกอินปลอดภัย &nbsp;·&nbsp; 🤖 Google Gemini AI &nbsp;·&nbsp; 🎉 ใช้ฟรีทุกเครื่องมือ</div>
</section>

<section className="panel">
<h2 style={{textAlign:"center",marginTop:0,fontSize:28}}>🔍 ค้นหา Google</h2>
<form className="search" action="https://www.google.com/search" method="get" target="_blank">
<input name="q" placeholder="พิมพ์สิ่งที่อยากค้นหา..."/><button type="submit">ค้นหา</button></form>
<div className="short">{links.map(l=><a key={l[1]} href={l[2]} target="_blank" rel="noreferrer"><div style={{fontSize:36,marginBottom:8}}>{l[0]}</div><b>{l[1]}</b></a>)}</div>
</section>

<h2 className="title">เครื่องมือทำเงิน <span className="gold">ระดับโปร</span></h2>
<p className="sub">เลือกเครื่องมือที่ต้องการ แล้วเริ่มได้ทันที ไม่ต้องติดตั้งอะไรเลย</p>
<section className="grid">{tools.map(t=><a className="card" key={t[1]} href={t[3]}><div className="icon">{t[0]}</div><h3>{t[1]}</h3><p>{t[2]}</p><span className="go">เปิดใช้งาน →</span></a>)}</section>

<h2 className="title">พักผ่อนและติดตามโลก <span className="gold">ในที่เดียว</span></h2>
<p className="sub">เกมสำหรับเด็ก หนัง เพลง และข่าว จากแหล่งถูกลิขสิทธิ์ทั้งหมด</p>
<section className="grid">{life.map(t=><a className="card" key={t[1]} href={t[3]} style={{textAlign:"center"}}><div className="icon">{t[0]}</div><h3>{t[1]}</h3><p>{t[2]}</p><span className="go">เข้าไปเลย →</span></a>)}</section>

<h2 className="title">ใช้งานง่าย <span className="gold">3 ขั้นตอน</span></h2>
<p className="sub">จากศูนย์ถึงขายจริง ในเวลาไม่กี่นาที</p>
<section className="grid">{[["01","เลือกเครื่องมือ","แคปชั่น ไอเดียธุรกิจ หรือคำนวณกำไร กดเปิดได้เลย"],["02","ให้ AI ช่วยคิด","พิมพ์สิ่งที่ต้องการ Gemini ช่วยร่างให้ในไม่กี่วินาที"],["03","นำไปขายจริง","คัดลอกไปโพสต์ขาย ตั้งราคาแบบมีกำไรจริง"]].map(s=><div className="card" key={s[0]}><div style={{fontSize:38,fontWeight:800}} className="gold">{s[0]}</div><h3>{s[1]}</h3><p>{s[2]}</p></div>)}</section>

<section className="adbanner"><b style={{fontSize:26}}>📢 สนใจลงโฆษณาบนเว็บนี้?</b>
<p style={{margin:"10px 0 20px"}}>พื้นที่ด้านข้างและแบนเนอร์หน้าแรก ว่างให้จองแล้ววันนี้</p>
<a href="/advertise" style={{background:"#111",color:"#f5c542",padding:"13px 30px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>ติดต่อลงโฆษณา →</a></section>

<section className="panel" style={{textAlign:"center"}}>
<h2 style={{marginTop:0}}>🎁 รับแคปชั่นขายของฟรี 20 แบบ</h2>
<p style={{color:"#93a2bb",fontWeight:300}}>กรอกอีเมล เราส่งให้ฟรี พร้อมเคล็ดลับขายของเป็นครั้งคราว ยกเลิกได้ทุกเมื่อ</p>
<form className="search" action="mailto:pondymt21@gmail.com" method="get" style={{maxWidth:560}}>
<input type="hidden" name="subject" value="ขอรับแคปชั่นฟรี 20 แบบ"/>
<input name="body" type="email" required placeholder="อีเมลของคุณ"/><button type="submit">ส่งให้ฉัน</button></form>
</section>

<h2 className="title">คำถามที่พบบ่อย</h2><p className="sub">ทุกอย่างที่อยากรู้ก่อนเริ่มใช้</p>
<section style={{maxWidth:820,margin:"0 auto 60px"}}>{faqs.map(f=><div className="faq" key={f[0]}><b>{f[0]}</b><p>{f[1]}</p></div>)}</section>

<footer><span>© 2026 WEALTH AI STUDIO</span>
<span><a href="/about">เกี่ยวกับเรา</a> · <a href="/privacy">ความเป็นส่วนตัว</a> · <a href="/terms">เงื่อนไขการใช้บริการ</a> · <a href="/refund">นโยบายคืนเงิน</a></span></footer>

<aside className="adside">
<a href="/advertise" style={{background:"linear-gradient(160deg,#fde68a,#f5c542 55%,#d97706)",color:"#111",borderRadius:22,padding:"26px 16px",textAlign:"center",textDecoration:"none",boxShadow:"0 20px 44px rgba(217,119,6,.35)"}}><div style={{fontSize:40}}>📢</div><b style={{fontSize:18}}>พื้นที่โฆษณา</b><p style={{margin:"8px 0 14px"}}>ว่าง! ลงโฆษณาของคุณตรงนี้</p><span style={{background:"#111",color:"#f5c542",padding:"9px 16px",borderRadius:999,fontWeight:800,display:"inline-block"}}>ติดต่อลงโฆษณา</span></a>
<a href="/advertise" style={{background:"rgba(255,255,255,.04)",border:"1.5px dashed rgba(245,197,66,.6)",color:"#fff",borderRadius:22,padding:"26px 16px",textAlign:"center",textDecoration:"none",backdropFilter:"blur(10px)"}}><div style={{fontSize:34}}>🛍️</div><b>ร้านค้าของคุณ</b><p style={{color:"#93a2bb"}}>เห็นทุกครั้งที่คนเข้าเว็บ</p><span style={{color:"#f5c542",fontWeight:700}}>จองพื้นที่นี้ →</span></a>
</aside>
</main>}
