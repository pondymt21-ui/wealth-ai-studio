"use client";import {useEffect,useMemo,useState} from "react";import {supabase,OWNER_EMAIL} from "../../lib/supabase";
const card={background:"linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012))",border:"1px solid rgba(255,255,255,.09)",borderRadius:24,padding:26,marginBottom:18};
const inp={width:"100%",boxSizing:"border-box",padding:12,borderRadius:12,border:"1px solid rgba(255,255,255,.14)",background:"rgba(0,0,0,.38)",color:"#fff",fontFamily:"inherit",fontSize:15,margin:"6px 0 12px"};
const SLOT_LABELS=["แบนเนอร์ใต้จอทีวี","แบนเนอร์กลางหน้าแรก","แบนเนอร์ระหว่างหมวด","แบนเนอร์ก่อนท้ายหน้า"];
export default function Admin(){
const [state,setState]=useState("loading");const [tab,setTab]=useState("overview");
const [members,setMembers]=useState([]);const [ads,setAds]=useState([]);const [slots,setSlots]=useState([]);const [views,setViews]=useState([]);
const [ann,setAnn]=useState("");const [q,setQ]=useState("");const [msg,setMsg]=useState("");const [err,setErr]=useState("");
async function load(){const sb=supabase();const {data}=await sb.auth.getUser();
if(!data.user){location.href="/login";return}if(data.user.email!==OWNER_EMAIL){setState("denied");return}
const [m,a,s,v,st]=await Promise.all([
sb.from("profiles").select("*").order("created_at",{ascending:false}),
sb.from("ad_inquiries").select("*").order("created_at",{ascending:false}),
sb.from("ad_slots").select("*"),
sb.from("page_views").select("created_at").order("created_at",{ascending:false}).limit(5000),
sb.from("site_settings").select("*").eq("key","announcement").maybeSingle()]);
const e=m.error||a.error||s.error||v.error;if(e)setErr(e.message);
setMembers(m.data||[]);setAds(a.data||[]);setViews(v.data||[]);setAnn(st.data?.value||"");
const by={};(s.data||[]).forEach(x=>by[x.label]=x);
setSlots(SLOT_LABELS.map(l=>by[l]||{label:l,title:"",description:"",link:"",button_text:"ดูรายละเอียด →",is_active:false}));
setState("ok")}
useEffect(()=>{load()},[]);
const days=useMemo(()=>{const out=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);
const key=d.toDateString();out.push({label:d.toLocaleDateString("th-TH",{weekday:"short"}),n:views.filter(v=>new Date(v.created_at).toDateString()===key).length})}return out},[views]);
const today=days[6]?.n||0;const max=Math.max(1,...days.map(d=>d.n));
const newMembers=members.filter(m=>(Date.now()-new Date(m.created_at))<7*864e5).length;
async function setStatus(id,status){await supabase().from("ad_inquiries").update({status}).eq("id",id);load()}
async function delAd(id){if(confirm("ลบคำขอนี้?")){await supabase().from("ad_inquiries").delete().eq("id",id);load()}}
async function saveSlot(slot){const {error}=await supabase().from("ad_slots").upsert({...slot,updated_at:new Date().toISOString()},{onConflict:"label"});
setMsg(error?error.message:"บันทึกป้าย "+slot.label+" แล้วครับ หน้าเว็บจะเปลี่ยนทันที")}
async function saveAnn(){const {error}=await supabase().from("site_settings").upsert({key:"announcement",value:ann});
setMsg(error?error.message:ann?"ประกาศขึ้นหน้าเว็บแล้วครับ":"ปิดประกาศแล้วครับ")}
function csv(){const rows=[["ชื่อ","อีเมล","วันที่สมัคร"],...members.map(m=>[m.display_name||"",m.email,new Date(m.created_at).toLocaleDateString("th-TH")])];
const blob=new Blob(["\ufeff"+rows.map(r=>r.join(",")).join("\n")],{type:"text/csv"});const a=document.createElement("a");
a.href=URL.createObjectURL(blob);a.download="members.csv";a.click()}
if(state==="loading")return <main style={{padding:40,fontFamily:"'Kanit',sans-serif"}}>กำลังตรวจสิทธิ์แอดมิน...</main>;
if(state==="denied")return <main style={{padding:40,fontFamily:"'Kanit',sans-serif"}}><h1>⛔ เฉพาะเจ้าของเว็บ</h1><a href="/dashboard" style={{color:"#f5c542"}}>← Dashboard</a></main>;
const tabs=[["overview","📊 ภาพรวม"],["members","👥 สมาชิก"],["ads","📢 คำขอโฆษณา"],["slots","🖼️ ป้ายโฆษณา"],["settings","⚙️ ประกาศเว็บ"]];
const shown=members.filter(m=>((m.display_name||"")+m.email).toLowerCase().includes(q.toLowerCase()));
return <main style={{maxWidth:1080,margin:"auto",padding:"34px 22px 60px",fontFamily:"'Kanit',sans-serif"}}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;600;700;800&display=swap');body{background:#05070f!important}`}</style>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
<a href="/" style={{color:"#f5c542",textDecoration:"none"}}>← หน้าเว็บ</a>
<button onClick={load} style={{background:"transparent",color:"#fde68a",border:"1px solid rgba(245,197,66,.45)",padding:"8px 18px",borderRadius:999,cursor:"pointer",fontFamily:"inherit"}}>↻ รีเฟรชข้อมูล</button></div>
<h1 style={{fontSize:40,margin:"18px 0 4px"}}>🛠️ หลังบ้าน <span style={{color:"#f5c542"}}>WEALTH AI STUDIO</span></h1>
<p style={{color:"#93a2bb",fontWeight:300}}>ศูนย์ควบคุมเว็บของคุณ จัดการทุกอย่างจากหน้านี้ที่เดียว</p>
{err&&<p style={{color:"#fca5a5",background:"rgba(220,38,38,.12)",padding:16,borderRadius:14}}>ยังไม่ได้รัน SQL ชุด V32 ครับ: {err}</p>}
{msg&&<p style={{color:"#4ade80",background:"rgba(74,222,128,.1)",padding:14,borderRadius:14}}>{msg}</p>}
<div style={{display:"flex",gap:9,flexWrap:"wrap",margin:"22px 0"}}>
{tabs.map(t=><button key={t[0]} onClick={()=>setTab(t[0])} style={{padding:"11px 20px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontWeight:700,fontSize:15,border:tab===t[0]?"1px solid #f5c542":"1px solid rgba(255,255,255,.14)",background:tab===t[0]?"linear-gradient(135deg,#fde68a,#f5c542,#d97706)":"rgba(255,255,255,.05)",color:tab===t[0]?"#111":"#e2e8f0"}}>{t[1]}{t[0]==="ads"&&ads.filter(a=>a.status==="new").length>0?" ("+ads.filter(a=>a.status==="new").length+")":""}</button>)}
</div>

{tab==="overview"&&<><section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:16}}>
{[["👥 สมาชิกทั้งหมด",members.length,"คน"],["✨ สมาชิกใหม่ 7 วัน",newMembers,"คน"],["👀 เข้าเว็บวันนี้",today,"ครั้ง"],["📢 รอติดต่อโฆษณา",ads.filter(a=>a.status==="new").length,"รายการ"]].map(s=>
<div key={s[0]} style={card}><p style={{color:"#93a2bb",margin:0}}>{s[0]}</p><b style={{fontSize:44,color:"#f5c542"}}>{s[1]}</b><p style={{color:"#93a2bb",margin:0}}>{s[2]}</p></div>)}
</section>
<div style={card}><h2 style={{marginTop:0}}>👀 คนเข้าเว็บ 7 วันล่าสุด</h2>
<div style={{display:"flex",alignItems:"flex-end",gap:12,height:170,paddingTop:10}}>
{days.map((d,i)=><div key={i} style={{flex:1,textAlign:"center"}}>
<b style={{color:"#f5c542"}}>{d.n}</b>
<div style={{height:Math.max(6,d.n/max*115),background:"linear-gradient(180deg,#fde68a,#d97706)",borderRadius:"10px 10px 4px 4px",margin:"6px 0"}}></div>
<small style={{color:"#93a2bb"}}>{d.label}</small></div>)}
</div><p style={{color:"#93a2bb",fontWeight:300}}>นับจากคนที่เปิดหน้าแรก เริ่มนับตั้งแต่ติดตั้งชุดนี้ครับ</p></div>
<div style={card}><h2 style={{marginTop:0}}>⚡ ทางลัดจัดการเว็บ</h2>
<div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
{[["ดูหน้าเว็บ","/"],["หน้าโฆษณา","/advertise"],["Dashboard สมาชิก","/dashboard"],["Supabase","https://supabase.com/dashboard"],["Vercel","https://vercel.com/dashboard"],["GitHub","https://github.com/pondymt21-ui/wealth-ai-studio"]].map(l=>
<a key={l[0]} href={l[1]} target={l[1].startsWith("http")?"_blank":"_self"} rel="noreferrer" style={{color:"#fde68a",border:"1px solid rgba(245,197,66,.4)",padding:"10px 20px",borderRadius:999,textDecoration:"none"}}>{l[0]} ↗</a>)}
</div></div></>}

{tab==="members"&&<div style={card}><div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
<h2 style={{margin:0}}>👥 สมาชิก {members.length} คน</h2>
<button onClick={csv} style={{background:"#f5c542",border:0,color:"#111",padding:"9px 20px",borderRadius:999,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>⬇ ดาวน์โหลดรายชื่อ CSV</button></div>
<input style={{...inp,marginTop:18}} value={q} onChange={e=>setQ(e.target.value)} placeholder="🔍 ค้นหาชื่อหรืออีเมลสมาชิก"/>
{shown.map(m=><div key={m.id} style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8,borderTop:"1px solid rgba(255,255,255,.08)",padding:"13px 0"}}>
<span><b>{m.display_name||"สมาชิก"}</b>{m.email===OWNER_EMAIL&&<span style={{color:"#f5c542"}}> · เจ้าของเว็บ</span>}<br/><small style={{color:"#93a2bb"}}>{m.email}</small></span>
<small style={{color:"#93a2bb"}}>สมัคร {new Date(m.created_at).toLocaleDateString("th-TH")}</small></div>)}
{shown.length===0&&<p style={{color:"#93a2bb"}}>ไม่พบสมาชิกที่ค้นหาครับ</p>}</div>}

{tab==="ads"&&<div style={card}><h2 style={{marginTop:0}}>📢 คำขอลงโฆษณา {ads.length} รายการ</h2>
{ads.length===0?<p style={{color:"#93a2bb"}}>ยังไม่มีคำขอครับ</p>:ads.map(a=><div key={a.id} style={{borderTop:"1px solid rgba(255,255,255,.08)",padding:"16px 0"}}>
<b>{a.shop_name}</b> <span style={{color:"#f5c542"}}>{a.slot}</span><br/>
<span style={{color:"#93a2bb"}}>{a.contact} · {new Date(a.created_at).toLocaleString("th-TH")}</span>
<p style={{fontWeight:300}}>{a.message}</p>
{["new","contacted","done"].map(s=><button key={s} onClick={()=>setStatus(a.id,s)} style={{marginRight:8,padding:"7px 16px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",border:"1px solid rgba(245,197,66,.4)",background:a.status===s?"#f5c542":"transparent",color:a.status===s?"#111":"#fde68a"}}>{s==="new"?"รอติดต่อ":s==="contacted"?"ติดต่อแล้ว":"ปิดงาน"}</button>)}
<button onClick={()=>delAd(a.id)} style={{padding:"7px 16px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",border:"1px solid rgba(252,165,165,.4)",background:"transparent",color:"#fca5a5"}}>ลบ</button>
</div>)}</div>}

{tab==="slots"&&<><p style={{color:"#93a2bb",fontWeight:300}}>เมื่อร้านค้าตกลงลงโฆษณา พิมพ์ชื่อร้านกับลิงก์ตรงนี้แล้วเปิดสวิตช์ ป้ายบนหน้าเว็บจะเปลี่ยนจาก “พื้นที่ว่าง” เป็นโฆษณาของร้านนั้นทันที ไม่ต้องแก้โค้ด</p>
{slots.map((slot,i)=><div key={slot.label} style={card}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
<h3 style={{margin:0}}>🖼️ {slot.label}</h3>
<button onClick={()=>{const n=[...slots];n[i]={...slot,is_active:!slot.is_active};setSlots(n)}}
style={{padding:"8px 20px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontWeight:800,border:0,background:slot.is_active?"#4ade80":"rgba(255,255,255,.12)",color:slot.is_active?"#111":"#93a2bb"}}>{slot.is_active?"● เปิดแสดงอยู่":"○ ปิดอยู่ (โชว์พื้นที่ว่าง)"}</button></div>
<label>หัวข้อโฆษณา เช่น ชื่อร้าน + โปรโมชั่น</label>
<input style={inp} value={slot.title||""} onChange={e=>{const n=[...slots];n[i]={...slot,title:e.target.value};setSlots(n)}} placeholder="เช่น ร้านขนมแม่สมศรี ลด 20% วันนี้"/>
<label>คำอธิบายสั้นๆ</label>
<input style={inp} value={slot.description||""} onChange={e=>{const n=[...slots];n[i]={...slot,description:e.target.value};setSlots(n)}} placeholder="ส่งทั่วไทย เก็บเงินปลายทาง"/>
<label>ลิงก์ปลายทางเมื่อกดป้าย</label>
<input style={inp} value={slot.link||""} onChange={e=>{const n=[...slots];n[i]={...slot,link:e.target.value};setSlots(n)}} placeholder="https://..."/>
<label>ข้อความบนปุ่ม</label>
<input style={inp} value={slot.button_text||""} onChange={e=>{const n=[...slots];n[i]={...slot,button_text:e.target.value};setSlots(n)}}/>
<button onClick={()=>saveSlot(slots[i])} style={{background:"linear-gradient(135deg,#fde68a,#f5c542,#d97706)",border:0,color:"#111",padding:"12px 30px",borderRadius:999,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>บันทึกป้ายนี้</button>
</div>)}</>}

{tab==="settings"&&<div style={card}><h2 style={{marginTop:0}}>📣 แถบประกาศบนสุดของเว็บ</h2>
<p style={{color:"#93a2bb",fontWeight:300}}>พิมพ์ข้อความแล้วบันทึก จะขึ้นเป็นแถบสีทองบนสุดของหน้าแรกทันที เช่น โปรโมชั่นหรือข่าวของเว็บ เว้นว่างไว้คือปิดประกาศ</p>
<input style={inp} value={ann} onChange={e=>setAnn(e.target.value)} placeholder="เช่น เปิดโซนเกมเด็กใหม่ เล่นฟรีทุกเกม!"/>
<button onClick={saveAnn} style={{background:"linear-gradient(135deg,#fde68a,#f5c542,#d97706)",border:0,color:"#111",padding:"12px 30px",borderRadius:999,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>บันทึกประกาศ</button>
</div>}
</main>}
