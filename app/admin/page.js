"use client";import {useEffect,useState} from "react";import {supabase,OWNER_EMAIL} from "../../lib/supabase";
export default function Admin(){const [state,setState]=useState("loading");const [members,setMembers]=useState([]);const [ads,setAds]=useState([]);const [err,setErr]=useState("");
async function load(){const sb=supabase();const {data}=await sb.auth.getUser();if(!data.user){location.href="/login";return}if(data.user.email!==OWNER_EMAIL){setState("denied");return}
const m=await sb.from("profiles").select("*").order("created_at",{ascending:false});const a=await sb.from("ad_inquiries").select("*").order("created_at",{ascending:false});
if(m.error||a.error)setErr((m.error||a.error).message);setMembers(m.data||[]);setAds(a.data||[]);setState("ok")}
useEffect(()=>{load()},[]);
async function setStatus(id,status){await supabase().from("ad_inquiries").update({status}).eq("id",id);load()}
const card={background:"linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012))",border:"1px solid rgba(255,255,255,.09)",borderRadius:24,padding:26,marginBottom:18};
if(state==="loading")return <main style={{padding:40,fontFamily:"'Kanit',sans-serif"}}>กำลังตรวจสิทธิ์แอดมิน...</main>;
if(state==="denied")return <main style={{padding:40,fontFamily:"'Kanit',sans-serif"}}><h1>⛔ เฉพาะเจ้าของเว็บ</h1><p style={{color:"#93a2bb"}}>บัญชีนี้ไม่ใช่แอดมินครับ</p><a href="/dashboard" style={{color:"#f5c542"}}>← กลับ Dashboard</a></main>;
return <main style={{maxWidth:1040,margin:"auto",padding:"36px 22px 60px",fontFamily:"'Kanit',sans-serif"}}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;600;700;800&display=swap');body{background:#05070f!important}`}</style>
<a href="/dashboard" style={{color:"#f5c542",textDecoration:"none"}}>← Dashboard</a>
<h1 style={{fontSize:40,margin:"20px 0 4px"}}>🛠️ หลังบ้าน <span style={{color:"#f5c542"}}>WEALTH AI STUDIO</span></h1>
<p style={{color:"#93a2bb",fontWeight:300}}>เฉพาะบัญชีเจ้าของเว็บเท่านั้นที่เห็นหน้านี้</p>
{err&&<p style={{color:"#fca5a5",background:"rgba(220,38,38,.12)",padding:16,borderRadius:14}}>ยังไม่ได้รัน SQL ตั้งค่าฐานข้อมูลครับ: {err}</p>}
<section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16,margin:"24px 0"}}>
<div style={card}><p style={{color:"#93a2bb",margin:0}}>👥 สมาชิกทั้งหมด</p><b style={{fontSize:44,color:"#f5c542"}}>{members.length}</b><p style={{color:"#93a2bb",margin:0}}>คน</p></div>
<div style={card}><p style={{color:"#93a2bb",margin:0}}>📢 คำขอลงโฆษณา</p><b style={{fontSize:44,color:"#f5c542"}}>{ads.length}</b><p style={{color:"#93a2bb",margin:0}}>รายการ · รอติดต่อ {ads.filter(a=>a.status==="new").length}</p></div>
</section>
<div style={card}><h2 style={{marginTop:0}}>📢 คำขอลงโฆษณาล่าสุด</h2>
{ads.length===0?<p style={{color:"#93a2bb"}}>ยังไม่มีคำขอครับ เมื่อร้านค้ากรอกฟอร์มหน้าโฆษณา จะมาโผล่ตรงนี้</p>:ads.map(a=><div key={a.id} style={{borderTop:"1px solid rgba(255,255,255,.08)",padding:"16px 0"}}>
<b>{a.shop_name}</b> <span style={{color:"#f5c542"}}>{a.slot}</span><br/>
<span style={{color:"#93a2bb"}}>{a.contact} · {new Date(a.created_at).toLocaleString("th-TH")}</span>
<p style={{fontWeight:300}}>{a.message}</p>
{["new","contacted","done"].map(s=><button key={s} onClick={()=>setStatus(a.id,s)} style={{marginRight:8,padding:"7px 16px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",border:"1px solid rgba(245,197,66,.4)",background:a.status===s?"#f5c542":"transparent",color:a.status===s?"#111":"#fde68a"}}>{s==="new"?"รอติดต่อ":s==="contacted"?"ติดต่อแล้ว":"ปิดงาน"}</button>)}
</div>)}</div>
<div style={card}><h2 style={{marginTop:0}}>👥 รายชื่อสมาชิก</h2>
{members.length===0?<p style={{color:"#93a2bb"}}>ยังไม่มีข้อมูลสมาชิกในตารางครับ สมาชิกใหม่ที่สมัครหลังตั้งค่าจะขึ้นที่นี่</p>:members.map(m=><div key={m.id} style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8,borderTop:"1px solid rgba(255,255,255,.08)",padding:"13px 0"}}><span><b>{m.display_name||"สมาชิก"}</b><br/><small style={{color:"#93a2bb"}}>{m.email}</small></span><small style={{color:"#93a2bb"}}>{new Date(m.created_at).toLocaleDateString("th-TH")}</small></div>)}
</div></main>}
