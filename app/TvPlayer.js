"use client";
import {useState} from "react";
const channels=[
["ช่อง 8","27","UCtBu8Wb2BUoduUXJS9Uss7Q","https://www.thaich8.com"],
["ไทยรัฐทีวี","32","UCrFDdD-EE05N7gjwZho2wqw","https://www.thairath.co.th/tv"],
["Thai PBS","3","UC5TOFhyb_LxL2VG_Zenhpzw","https://www.thaipbs.or.th/live"],
["เวิร์คพอยท์","23","UC3ZkCd7XtUREnjjt3cyY_gg","https://www.workpointtv.com"]];
const more=[["PPTV HD 36","https://www.youtube.com/@PPTVHD36/live"],["อมรินทร์ทีวี 34","https://www.youtube.com/@amarintvhd/live"],["ช่อง 7HD","https://www.youtube.com/@ch7hdnews/live"],["ช่อง 3","https://www.youtube.com/@ch3thailand/live"]];
export default function TvPlayer(){
const [i,setI]=useState(0);const c=channels[i];
return <section style={{margin:"22px auto 0",maxWidth:880,background:"linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012))",border:"1px solid rgba(245,197,66,.28)",borderRadius:26,padding:20,boxShadow:"0 26px 60px rgba(0,0,0,.45)"}}>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:14}}>
<b style={{fontSize:21}}>📺 ทีวีสด <span className="gold">{c[0]}</span> <span style={{background:"#dc2626",color:"#fff",fontSize:13,padding:"4px 12px",borderRadius:999,verticalAlign:3}}>● LIVE</span></b>
<a href={c[3]} target="_blank" rel="noreferrer" style={{color:"#fde68a",border:"1px solid rgba(245,197,66,.45)",padding:"8px 16px",borderRadius:999,textDecoration:"none",fontWeight:600,fontSize:15}}>ดูสดเว็บทางการ{c[0]} →</a></div>
<div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:14}}>
{channels.map((ch,n)=><button key={ch[0]} onClick={()=>setI(n)} style={{cursor:"pointer",fontFamily:"inherit",fontSize:15,padding:"9px 17px",borderRadius:999,fontWeight:700,border:n===i?"1px solid #f5c542":"1px solid rgba(255,255,255,.14)",background:n===i?"linear-gradient(135deg,#fde68a,#f5c542 60%,#d97706)":"rgba(255,255,255,.05)",color:n===i?"#111":"#e2e8f0"}}>{ch[0]} <span style={{opacity:.65,fontWeight:500}}>กด {ch[1]}</span></button>)}
</div>
<div style={{position:"relative",paddingTop:"56.25%",borderRadius:18,overflow:"hidden",background:"#000",border:"1px solid rgba(255,255,255,.1)"}}>
<iframe key={c[2]} src={"https://www.youtube.com/embed/live_stream?channel="+c[2]+"&autoplay=1&mute=1&playsinline=1&rel=0"} title={"ทีวีสด "+c[0]} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}}></iframe></div>
<div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:14}}>
<a href={"https://www.youtube.com/channel/"+c[2]+"/live"} target="_blank" rel="noreferrer" style={{background:"linear-gradient(135deg,#fde68a,#f5c542 60%,#d97706)",color:"#111",padding:"11px 22px",borderRadius:999,textDecoration:"none",fontWeight:800}}>▶ จอดำ? เปิดไลฟ์{c[0]}ใน YouTube</a>
<a href={c[3]} target="_blank" rel="noreferrer" style={{color:"#fde68a",border:"1px solid rgba(245,197,66,.45)",padding:"11px 22px",borderRadius:999,textDecoration:"none",fontWeight:600}}>ดูสดเว็บทางการ{c[0]}</a></div>
<div style={{display:"flex",gap:9,flexWrap:"wrap",alignItems:"center",marginTop:14}}>
<span style={{color:"#93a2bb",fontSize:14}}>ช่องอื่นๆ เปิดไลฟ์ทางการ:</span>
{more.map(m=><a key={m[0]} href={m[1]} target="_blank" rel="noreferrer" style={{color:"#e2e8f0",border:"1px solid rgba(255,255,255,.14)",background:"rgba(255,255,255,.04)",padding:"7px 14px",borderRadius:999,textDecoration:"none",fontSize:14}}>{m[0]} ↗</a>)}
</div>
<p style={{color:"#93a2bb",fontWeight:300,margin:"12px 4px 2px",fontSize:15}}>🔇 เบราว์เซอร์บังคับให้เริ่มแบบปิดเสียง กดไอคอนลำโพงในจอเพื่อเปิดเสียง · แต่ละช่องไลฟ์ตามผังรายการสดของช่องทางการบน YouTube หากจอดำหรือขึ้นว่าไม่สามารถเล่นวิดีโอนี้ แปลว่าช่วงนั้นช่องนั้นไม่ได้ไลฟ์ หรือช่องปิดการฝังจอไว้ กดปุ่มทองใต้จอเพื่อเปิดไลฟ์ตรงใน YouTube ได้เลยครับ</p>
</section>}
