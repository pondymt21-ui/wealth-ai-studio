
export default function Page(){
const movies=[["The Further Mis-Adventures of Cliff Booth", "แอ็กชัน · ดราม่า", "Netflix", "linear-gradient(160deg,#7f1d1d,#111827 70%)", "🎬", "https://www.netflix.com/search?q=Cliff%20Booth"], ["Ray Gunn", "แอนิเมชัน · นัวร์", "Netflix", "linear-gradient(160deg,#1e3a8a,#0f172a 70%)", "🕵️", "https://www.netflix.com/search?q=Ray%20Gunn"], ["Bad Day", "คอมเมดี้ · หนังใหม่", "Netflix", "linear-gradient(160deg,#b45309,#111827 70%)", "😅", "https://www.netflix.com/search?q=Bad%20Day"], ["KPop Demon Hunters", "แอนิเมชัน · เพลงฮิต", "Netflix", "linear-gradient(160deg,#86198f,#111827 70%)", "🎤", "https://www.netflix.com/search?q=KPop%20Demon%20Hunters"], ["Home Alone", "ครอบครัว · คริสต์มาส", "Disney+", "linear-gradient(160deg,#065f46,#0f172a 70%)", "🏠", "https://www.hotstar.com/th/search?q=Home%20Alone"], ["Diary of a Wimpy Kid: Christmas", "ครอบครัว · แอนิเมชัน", "Disney+", "linear-gradient(160deg,#0e7490,#0f172a 70%)", "🎄", "https://www.hotstar.com/th/search?q=Diary%20of%20a%20Wimpy%20Kid"], ["Shrek", "แอนิเมชัน · ตลก", "Netflix", "linear-gradient(160deg,#3f6212,#0f172a 70%)", "👹", "https://www.netflix.com/search?q=Shrek"], ["In a Holidaze", "โรแมนติก · คริสต์มาส", "Netflix", "linear-gradient(160deg,#9d174d,#111827 70%)", "💝", "https://www.netflix.com/search?q=In%20a%20Holidaze"]];
const apps=[["▶️", "YouTube", "หนังและรายการฟรีถูกลิขสิทธิ์จำนวนมาก", "https://www.youtube.com"], ["🎬", "Netflix", "หนังและซีรีส์ต้นฉบับระดับโลก", "https://www.netflix.com/th"], ["🏰", "Disney+ Hotstar", "หนัง Disney Marvel และอนิเมะ", "https://www.hotstar.com/th"], ["📦", "Prime Video", "หนังและซีรีส์จาก Amazon", "https://www.primevideo.com"], ["📺", "TrueID", "หนังไทย รายการทีวี และกีฬาสด", "https://trueid.net"], ["🎞️", "AIS PLAY", "หนัง ซีรีส์ และช่องทีวีไทย", "https://www.ais.th/play"]];
return <main className="wrap">
<style>{`
@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800&display=swap');
*{box-sizing:border-box}body{font-family:'Kanit',system-ui,sans-serif!important;background:#05070f!important}
.wrap{max-width:1180px;margin:auto;padding:34px 22px 60px;position:relative}
.wrap:before{content:"";position:fixed;inset:0;background:radial-gradient(720px 430px at 12% -5%,rgba(245,197,66,.16),transparent 60%),radial-gradient(820px 520px at 92% 0%,rgba(220,38,38,.12),transparent 60%),radial-gradient(640px 500px at 50% 112%,rgba(59,130,246,.12),transparent 60%);pointer-events:none;z-index:-1}
.back{color:#f5c542;text-decoration:none;font-weight:500}
.hero{text-align:center;padding:54px 8px 42px}
.badge{display:inline-block;color:#fde68a;border:1px solid rgba(245,197,66,.4);background:rgba(245,197,66,.08);padding:8px 20px;border-radius:999px;font-size:14px;letter-spacing:1px}
h1{font-size:clamp(42px,7vw,72px);margin:22px 0 12px;font-weight:800;line-height:1.15}
.gold{background:linear-gradient(100deg,#fef3c7,#f5c542 45%,#b45309 85%,#fde68a);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:#93a2bb;font-weight:300;font-size:18px}
h2.title{font-size:clamp(27px,4vw,38px);margin:58px 0 8px;font-weight:700}
.note{color:#7c8aa5;font-weight:300;margin-bottom:28px}
.posters{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px}
.poster{border-radius:24px;overflow:hidden;text-decoration:none;color:#fff;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);transition:.3s;box-shadow:0 24px 50px rgba(0,0,0,.4)}
.poster:hover{transform:translateY(-7px) scale(1.015);border-color:rgba(245,197,66,.55);box-shadow:0 34px 64px rgba(0,0,0,.55)}
.art{aspect-ratio:2/2.55;display:flex;flex-direction:column;justify-content:space-between;padding:22px;position:relative}
.art:before{content:"";position:absolute;inset:0;background:radial-gradient(300px 200px at 80% 0%,rgba(255,255,255,.22),transparent 60%)}
.platform{position:relative;align-self:flex-start;background:rgba(0,0,0,.5);border:1px solid rgba(245,197,66,.5);color:#fde68a;padding:5px 13px;border-radius:999px;font-size:13px;font-weight:700}
.emoji{position:relative;font-size:74px;text-align:center;filter:drop-shadow(0 16px 24px rgba(0,0,0,.5))}
.arttitle{position:relative;font-size:23px;font-weight:800;line-height:1.3;text-shadow:0 4px 18px rgba(0,0,0,.7)}
.meta{padding:18px 20px 20px}
.meta p{color:#93a2bb;font-weight:300;margin:0 0 12px}
.go{color:#f5c542;font-weight:700}
.apps{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}
.card{background:linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012));border:1px solid rgba(255,255,255,.09);border-radius:24px;padding:30px 26px;color:#fff;text-decoration:none;text-align:center;transition:.3s;position:relative;overflow:hidden}
.card:before{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(245,197,66,.7),transparent)}
.card:hover{transform:translateY(-6px);border-color:rgba(245,197,66,.45);box-shadow:0 26px 50px rgba(0,0,0,.5)}
.card .icon{font-size:48px;margin-bottom:12px}
.card h3{margin:0 0 8px;font-size:21px}
.card p{color:#93a2bb;line-height:1.7;font-weight:300;margin:0 0 14px}
`}</style>
<a className="back" href="/">← กลับหน้าแรก</a>
<section className="hero"><span className="badge">✦ โซนภาพยนตร์ถูกลิขสิทธิ์</span>
<h1>🎬 ดูหนัง <span className="gold">ระดับโรงภาพยนตร์</span></h1>
<p className="sub">เลือกเรื่องเด่นประจำเดือน แล้วกดเข้าไปดูในแอปต้นฉบับได้เลย</p></section>

<h2 className="title">🔥 หนังเด่น <span className="gold">ประจำเดือนนี้</span></h2>
<p className="note">กดที่โปสเตอร์เพื่อค้นหาและดูเรื่องนั้นในแอปลิขสิทธิ์ · บางเรื่องอาจเปิดให้ดูต่างกันตามประเทศ</p>
<section className="posters">{movies.map(m=><a className="poster" key={m[0]} href={m[5]} target="_blank" rel="noreferrer">
<div className="art" style={{background:m[3]}}><span className="platform">{m[2]}</span><div className="emoji">{m[4]}</div><div className="arttitle">{m[0]}</div></div>
<div className="meta"><p>{m[1]}</p><span className="go">▶ เปิดดูเรื่องนี้ →</span></div></a>)}</section>

<h2 className="title">เลือกแอป <span className="gold">ที่ชอบ</span></h2>
<p className="note">ทุกแอปเป็นเว็บต้นฉบับของผู้ให้บริการลิขสิทธิ์โดยตรง</p>
<section className="apps">{apps.map(a=><a className="card" key={a[1]} href={a[3]} target="_blank" rel="noreferrer"><div className="icon">{a[0]}</div><h3>{a[1]}</h3><p>{a[2]}</p><span className="go">เปิดดู →</span></a>)}</section>
</main>}
