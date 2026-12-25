"use client";import {useState} from "react";
export default function Page(){const [text,setText]=useState("");const [mode,setMode]=useState("caption");const [out,setOut]=useState("");const [loading,setLoading]=useState(false);const [asked,setAsked]=useState("");
const hour=new Date().getHours();const greet=hour<12?"สวัสดีตอนเช้า":hour<17?"สวัสดีตอนบ่าย":"สวัสดีตอนเย็น";
async function send(q){const prompt=(q||text).trim();if(!prompt)return;setAsked(prompt);setLoading(true);setOut("");
try{const r=await fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode,prompt})});const d=await r.json();setOut(d.text)}catch(e){setOut("เชื่อมต่อไม่ได้ ลองอีกครั้งครับ")}setLoading(false)}
const chip=(m,label)=><button onClick={()=>setMode(m)} style={{padding:"9px 20px",borderRadius:999,border:"1px solid #dbeafe",background:mode===m?"#fff":"transparent",fontWeight:mode===m?700:400,cursor:"pointer",boxShadow:mode===m?"0 2px 10px rgba(0,0,0,.08)":"none"}}>{label}</button>;
const suggest=["เขียนแคปชั่นขายเสื้อยืด 199 บาท ส่งฟรี","คิดแคปชั่น TikTok ขายของมือสอง","ไอเดียหารายได้เสริมทุน 1,000 บาท"];
return <main style={{minHeight:"100vh",background:"linear-gradient(180deg,#eaf4ff 0%,#f7fbff 55%,#ffffff 100%)",color:"#1e293b",padding:"22px 18px 60px"}}>
<a href="/" style={{color:"#2563eb",textDecoration:"none",fontWeight:600}}>← หน้าแรก</a>
<div style={{maxWidth:820,margin:"auto",textAlign:"center",paddingTop:64}}>
<h1 style={{fontSize:42,fontWeight:600,margin:"0 0 14px"}}>{greet} 👋</h1>
<p style={{color:"#64748b",marginTop:0}}>วันนี้อยากให้ AI ช่วยเขียนอะไรดี?</p>
<div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap",margin:"22px 0"}}>{suggest.map(s=><button key={s} onClick={()=>{setText(s);send(s)}} style={{background:"#fff",border:"1px solid #dbeafe",borderRadius:999,padding:"9px 16px",cursor:"pointer",color:"#334155"}}>{s}</button>)}</div>
<div style={{background:"#fff",borderRadius:32,boxShadow:"0 8px 32px rgba(37,99,235,.13)",padding:"14px 18px",display:"flex",alignItems:"center",gap:12,textAlign:"left"}}>
<span style={{fontSize:26,color:"#64748b"}}>+</span>
<textarea value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}}} placeholder="ถาม AI ได้เลย เช่น เสื้อยืดโอเวอร์ไซส์ 199฿ ผ้านุ่ม ส่งฟรี" rows={2} style={{flex:1,border:0,outline:0,resize:"none",fontSize:17,fontFamily:"inherit",background:"transparent"}}/>
<button onClick={()=>send()} disabled={loading} style={{background:"#2563eb",color:"#fff",border:0,width:48,height:48,borderRadius:"50%",fontSize:20,cursor:"pointer",flexShrink:0}}>{loading?"…":"↑"}</button>
</div>
<div style={{display:"flex",gap:10,justifyContent:"center",marginTop:18}}>{chip("caption","✍️ แคปชั่นขายของ")}{chip("idea","💡 ไอเดียธุรกิจ")}{chip("default","💬 ถามทั่วไป")}</div>
{asked&&<div style={{textAlign:"left",marginTop:38}}><div style={{background:"#dbeafe",borderRadius:20,padding:"14px 18px",marginLeft:"auto",maxWidth:"80%",width:"fit-content"}}>{asked}</div>
<div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:20,padding:"20px 22px",marginTop:14,boxShadow:"0 4px 20px rgba(0,0,0,.05)"}}>
{loading?<p style={{color:"#64748b"}}>✨ AI กำลังคิดให้อยู่ รอสักครู่...</p>:<><pre style={{whiteSpace:"pre-wrap",fontFamily:"inherit",lineHeight:1.85,margin:0}}>{out}</pre>
{out&&<button onClick={()=>navigator.clipboard.writeText(out)} style={{marginTop:16,background:"#eff6ff",color:"#2563eb",border:"1px solid #bfdbfe",padding:"9px 18px",borderRadius:999,cursor:"pointer",fontWeight:700}}>📋 คัดลอกคำตอบ</button>}</>}
</div></div>}
</div></main>}