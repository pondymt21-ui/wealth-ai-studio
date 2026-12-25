"use client";import {useEffect,useState,useRef} from "react";import {supabase,OWNER_EMAIL} from "../lib/supabase";
export default function AuthMenu(){const [user,setUser]=useState(undefined);const [open,setOpen]=useState(false);const ref=useRef(null);
useEffect(()=>{const sb=supabase();sb.auth.getUser().then(({data})=>setUser(data.user||null));
const {data:sub}=sb.auth.onAuthStateChange((_e,s)=>setUser(s?.user||null));
function close(e){if(ref.current&&!ref.current.contains(e.target))setOpen(false)}
document.addEventListener("click",close);return()=>{sub.subscription.unsubscribe();document.removeEventListener("click",close)}},[]);
async function out(){await supabase().auth.signOut();location.href="/"}
if(user===undefined)return <div style={{width:210,height:44}}></div>;
if(!user)return <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}><a className="login" href="/login">เข้าสู่ระบบ</a><a className="signup" href="/login">✨ สมัครสมาชิกฟรี</a></div>;
const name=user.user_metadata?.display_name||user.email.split("@")[0];
const item={display:"flex",gap:10,alignItems:"center",padding:"12px 16px",borderRadius:12,color:"#fff",textDecoration:"none",fontSize:15};
return <div ref={ref} style={{position:"relative"}}>
<button onClick={()=>setOpen(!open)} style={{display:"flex",alignItems:"center",gap:11,background:"rgba(255,255,255,.05)",border:"1px solid rgba(245,197,66,.45)",borderRadius:999,padding:"6px 18px 6px 7px",cursor:"pointer",color:"#fff",fontFamily:"inherit"}}>
<span style={{width:34,height:34,borderRadius:"50%",background:"linear-gradient(135deg,#fde68a,#f5c542,#b45309)",color:"#111",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:16}}>{name.charAt(0).toUpperCase()}</span>
<span style={{textAlign:"left",lineHeight:1.15}}><small style={{color:"#4ade80",display:"block",fontSize:11}}>● ล็อกอินแล้ว</small><b style={{fontSize:15}}>{name}</b></span>
<span style={{color:"#f5c542",fontSize:13}}>{open?"▲":"▼"}</span></button>
{open&&<div style={{position:"absolute",right:0,top:"calc(100% + 10px)",width:264,background:"#0b1120",border:"1px solid rgba(245,197,66,.35)",borderRadius:20,padding:10,boxShadow:"0 30px 70px rgba(0,0,0,.65)",zIndex:60}}>
<div style={{padding:"12px 16px",borderBottom:"1px solid rgba(255,255,255,.08)",marginBottom:6}}><b>{name}</b><br/><small style={{color:"#93a2bb"}}>{user.email}</small><br/><small style={{color:"#4ade80"}}>สมาชิก · ใช้ฟรีทุกเครื่องมือ</small></div>
<a style={item} href="/dashboard">👤 ข้อมูลส่วนตัว / Dashboard</a>
<a style={item} href="/games">🎮 โซนเกมเด็ก</a>
<a style={item} href="/advertise">📢 ลงโฆษณากับเรา</a>
{user.email===OWNER_EMAIL&&<a style={{...item,color:"#f5c542",fontWeight:700}} href="/admin">🛠️ หลังบ้านแอดมิน</a>}
<button onClick={out} style={{...item,width:"100%",background:"none",border:0,borderTop:"1px solid rgba(255,255,255,.08)",marginTop:6,cursor:"pointer",fontFamily:"inherit",color:"#fca5a5",textAlign:"left"}}>🚪 ออกจากระบบ</button>
</div>}</div>}
