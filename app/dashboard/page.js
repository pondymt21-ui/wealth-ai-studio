"use client";import {useEffect,useState} from "react";import {supabase,OWNER_EMAIL} from "../../lib/supabase";
export default function Dashboard(){const [user,setUser]=useState(null);const [name,setName]=useState("");const [msg,setMsg]=useState("");
useEffect(()=>{(async()=>{const {data}=await supabase().auth.getUser();if(!data.user){location.href="/login";return}setUser(data.user);setName(data.user.user_metadata?.display_name||"")})()},[]);
async function save(){const {error}=await supabase().auth.updateUser({data:{display_name:name}});await supabase().from("profiles").upsert({id:user.id,email:user.email,display_name:name});setMsg(error?error.message:"บันทึกชื่อเรียบร้อยครับ")}
async function out(){await supabase().auth.signOut();location.href="/"}
const tools=[["✍️","AI Caption Pro","เขียนแคปชั่นขายของ","https://gemini.google.com/app?hl=th"],["💡","AI Business Idea","คิดไอเดียธุรกิจ","https://gemini.google.com/app?hl=th"],["🧮","คำนวณกำไร","เช็กกำไรก่อนตั้งราคา","/tools/calculator"],["🎮","โซนเกมเด็ก","เล่นเกมฟรี 5 เกม","/games"],["📺","ทีวีสดหน้าแรก","ดูช่องทีวีสด","/"],["📢","ลงโฆษณา","จองพื้นที่โฆษณา","/advertise"]];
const card={background:"linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012))",border:"1px solid rgba(255,255,255,.09)",borderRadius:24,padding:28};
return <main style={{maxWidth:1040,margin:"auto",padding:"36px 22px 60px",fontFamily:"'Kanit',sans-serif"}}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;600;700;800&display=swap');body{background:#05070f!important}`}</style>
<div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12}}><a href="/" style={{color:"#f5c542",textDecoration:"none"}}>← หน้าแรก</a>
<div style={{display:"flex",gap:10}}>{user?.email===OWNER_EMAIL&&<a href="/admin" style={{background:"#f5c542",color:"#111",padding:"10px 20px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>🛠️ หลังบ้านแอดมิน</a>}
<button onClick={out} style={{background:"transparent",color:"#fca5a5",border:"1px solid rgba(252,165,165,.4)",padding:"10px 20px",borderRadius:999,cursor:"pointer",fontFamily:"inherit"}}>ออกจากระบบ</button></div></div>
<h1 style={{fontSize:40,margin:"26px 0 6px"}}>สวัสดีครับ <span style={{color:"#f5c542"}}>{name||"สมาชิก WEALTH AI"}</span> 👋</h1>
<p style={{color:"#93a2bb",fontWeight:300}}>{user?user.email:"กำลังโหลด..."} · สถานะ: <b style={{color:"#4ade80"}}>ใช้ฟรีทุกเครื่องมือ</b></p>
<section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:18,marginTop:26}}>
<div style={card}><h3 style={{marginTop:0}}>👤 โปรไฟล์ของฉัน</h3>
<label style={{color:"#93a2bb",fontSize:14}}>ชื่อที่แสดง</label>
<input value={name} onChange={e=>setName(e.target.value)} placeholder="ชื่อเล่นหรือชื่อร้าน" style={{width:"100%",boxSizing:"border-box",margin:"8px 0 14px",padding:14,borderRadius:14,border:"1px solid rgba(255,255,255,.14)",background:"rgba(0,0,0,.38)",color:"#fff",fontFamily:"inherit",fontSize:16}}/>
<button onClick={save} style={{background:"linear-gradient(135deg,#fde68a,#f5c542,#d97706)",border:0,color:"#111",padding:"12px 28px",borderRadius:999,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>บันทึกชื่อ</button>
<p style={{color:"#4ade80"}}>{msg}</p></div>
<div style={card}><h3 style={{marginTop:0}}>🚀 ทางลัดของสมาชิก</h3>
{tools.map(t=><a key={t[1]} href={t[3]} style={{display:"flex",gap:12,alignItems:"center",background:"rgba(0,0,0,.3)",border:"1px solid rgba(255,255,255,.08)",borderRadius:14,padding:"12px 16px",marginBottom:10,color:"#fff",textDecoration:"none"}}><span style={{fontSize:22}}>{t[0]}</span><span><b style={{display:"block"}}>{t[1]}</b><small style={{color:"#93a2bb"}}>{t[2]}</small></span><span style={{marginLeft:"auto",color:"#f5c542"}}>→</span></a>)}
</div></section></main>}
