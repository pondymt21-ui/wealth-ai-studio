"use client";import {useEffect,useState} from "react";import {supabase} from "../lib/supabase";
export default function AdSlot({label="พื้นที่โฆษณา",size="728 × 90"}){
const [slot,setSlot]=useState(null);
useEffect(()=>{supabase().from("ad_slots").select("*").eq("label",label).maybeSingle().then(({data})=>setSlot(data))},[label]);
if(slot&&slot.is_active&&slot.title)return <a href={slot.link||"/advertise"} target={slot.link?"_blank":"_self"} rel="noreferrer" style={{display:"block",margin:"26px auto",maxWidth:920,textDecoration:"none",borderRadius:22,padding:"30px 22px",textAlign:"center",background:"linear-gradient(120deg,rgba(245,197,66,.22),rgba(255,255,255,.04) 55%,rgba(245,197,66,.16))",border:"1px solid rgba(245,197,66,.6)",color:"#fff"}}>
<div style={{fontSize:12,letterSpacing:2,color:"#f5c542",fontWeight:700}}>โฆษณา</div>
<div style={{fontSize:27,fontWeight:800,margin:"8px 0 4px"}}>{slot.title}</div>
{slot.description&&<p style={{color:"#cbd5e1",fontWeight:300,margin:"0 0 14px"}}>{slot.description}</p>}
<span style={{background:"linear-gradient(135deg,#fde68a,#f5c542 60%,#d97706)",color:"#111",padding:"10px 26px",borderRadius:999,fontWeight:800,display:"inline-block"}}>{slot.button_text||"ดูรายละเอียด →"}</span></a>;
return <a href="/advertise" style={{display:"block",margin:"26px auto",maxWidth:920,textDecoration:"none",borderRadius:22,padding:"26px 22px",textAlign:"center",background:"linear-gradient(120deg,rgba(245,197,66,.14),rgba(255,255,255,.03) 55%,rgba(245,197,66,.10))",border:"1.5px dashed rgba(245,197,66,.55)",color:"#fff"}}>
<div style={{fontSize:13,letterSpacing:2,color:"#f5c542",fontWeight:700}}>ADVERTISEMENT</div>
<div style={{fontSize:24,fontWeight:800,margin:"8px 0 4px"}}>📢 {label} <span style={{color:"#f5c542"}}>ว่าง!</span></div>
<p style={{color:"#93a2bb",fontWeight:300,margin:"0 0 14px"}}>ขนาดแนะนำ {size} · ร้านค้าของคุณจะอยู่ตรงนี้</p>
<span style={{background:"linear-gradient(135deg,#fde68a,#f5c542 60%,#d97706)",color:"#111",padding:"10px 26px",borderRadius:999,fontWeight:800,display:"inline-block"}}>จองพื้นที่นี้ →</span></a>}
