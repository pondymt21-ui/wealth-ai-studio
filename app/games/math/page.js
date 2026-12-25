"use client";import {useState} from "react";const btn={background:"#f5c542",border:0,padding:"13px 28px",borderRadius:12,fontWeight:800,fontSize:16,cursor:"pointer"};
export default function Page(){const [a,setA]=useState(3);const [b,setB]=useState(4);const [val,setVal]=useState("");const [stars,setStars]=useState(0);const [msg,setMsg]=useState("บวกเลขกันเถอะ!");
function next(){setA(Math.floor(Math.random()*10)+1);setB(Math.floor(Math.random()*10)+1);setVal("")}
function check(){if(Number(val)===a+b){setStars(s=>s+1);setMsg("⭐ ถูกต้อง เก่งมาก!");next()}else setMsg("💪 เกือบแล้ว ลองนับใหม่อีกครั้ง")}
return <main style={{maxWidth:520,margin:"auto",padding:32,textAlign:"center"}}><a href="/games" style={{color:"#f5c542"}}>← โซนเกม</a><h1>➕ เกมบวกเลขแสนสนุก</h1><p style={{fontSize:22}}>{"⭐".repeat(Math.min(stars,10))} ({stars} ดาว)</p>
<div style={{fontSize:72,fontWeight:800}}>{a} + {b} = ?</div><h2>{msg}</h2>
<input type="number" value={val} onChange={e=>setVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&check()} placeholder="คำตอบ" style={{padding:14,fontSize:24,width:160,borderRadius:12,textAlign:"center"}}/><br/><br/>
<button style={btn} onClick={check}>ตรวจคำตอบ</button></main>}