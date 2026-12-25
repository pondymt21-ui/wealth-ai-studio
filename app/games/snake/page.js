"use client";import {useEffect,useRef,useState} from "react";
export default function Snake(){const ref=useRef(null);const dir=useRef({x:1,y:0});const next=useRef({x:1,y:0});const [score,setScore]=useState(0);const [best,setBest]=useState(0);const [over,setOver]=useState(false);const [playing,setPlaying]=useState(false);const state=useRef(null);
function reset(){state.current={snake:[{x:10,y:10},{x:9,y:10},{x:8,y:10}],food:{x:15,y:10}};dir.current={x:1,y:0};next.current={x:1,y:0};setScore(0);setOver(false)}
useEffect(()=>{reset();setBest(Number(localStorage.getItem("snakeBest")||0));draw()},[]);
function draw(){const c=ref.current;if(!c||!state.current)return;const ctx=c.getContext("2d");const s=20;ctx.fillStyle="#14532d";ctx.fillRect(0,0,400,400);ctx.strokeStyle="rgba(255,255,255,.06)";for(let i=0;i<=20;i++){ctx.beginPath();ctx.moveTo(i*s,0);ctx.lineTo(i*s,400);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*s);ctx.lineTo(400,i*s);ctx.stroke()}
const f=state.current.food;ctx.font="18px serif";ctx.fillText("🍎",f.x*s+1,f.y*s+17);
state.current.snake.forEach((p,i)=>{ctx.fillStyle=i===0?"#facc15":"#4ade80";ctx.beginPath();ctx.roundRect(p.x*s+1,p.y*s+1,s-2,s-2,6);ctx.fill();if(i===0){ctx.fillStyle="#111";ctx.beginPath();ctx.arc(p.x*s+7,p.y*s+8,2,0,7);ctx.arc(p.x*s+13,p.y*s+8,2,0,7);ctx.fill()}})}
useEffect(()=>{if(!playing)return;const id=setInterval(()=>{dir.current=next.current;const st=state.current;const head={x:st.snake[0].x+dir.current.x,y:st.snake[0].y+dir.current.y};
if(head.x<0||head.y<0||head.x>=20||head.y>=20||st.snake.some(p=>p.x===head.x&&p.y===head.y)){setPlaying(false);setOver(true);setBest(b=>{const nb=Math.max(b,score);localStorage.setItem("snakeBest",nb);return nb});return}
st.snake.unshift(head);
if(head.x===st.food.x&&head.y===st.food.y){setScore(v=>v+10);let nf;do{nf={x:Math.floor(Math.random()*20),y:Math.floor(Math.random()*20)}}while(st.snake.some(p=>p.x===nf.x&&p.y===nf.y));st.food=nf}else st.snake.pop();
draw()},160);return ()=>clearInterval(id)},[playing,score]);
useEffect(()=>{const h=e=>{const k=e.key;if(k==="ArrowUp"&&dir.current.y!==1)next.current={x:0,y:-1};if(k==="ArrowDown"&&dir.current.y!==-1)next.current={x:0,y:1};if(k==="ArrowLeft"&&dir.current.x!==1)next.current={x:-1,y:0};if(k==="ArrowRight"&&dir.current.x!==-1)next.current={x:1,y:0};if(k.startsWith("Arrow"))e.preventDefault()};window.addEventListener("keydown",h);return ()=>window.removeEventListener("keydown",h)},[]);
const btn={background:"#f5c542",border:0,padding:"14px 30px",borderRadius:12,fontWeight:800,fontSize:17,cursor:"pointer"};
const pad={background:"#1e293b",color:"#fff",border:"1px solid #334155",width:64,height:64,borderRadius:14,fontSize:26,cursor:"pointer"};
function move(x,y){if(dir.current.x===-x&&dir.current.y===-y)return;next.current={x,y}}
return <main style={{maxWidth:520,margin:"auto",padding:"28px 16px",textAlign:"center"}}><a href="/dashboard" style={{color:"#f5c542"}}>← กลับ Dashboard</a><h1>🐍 เกมงูกินแอปเปิ้ล</h1><p style={{color:"#94a3b8"}}>ใช้ปุ่มลูกศรบนคีย์บอร์ด หรือกดปุ่มด้านล่างบนมือถือ</p>
<div style={{display:"flex",justifyContent:"center",gap:28,fontSize:19}}><span>⭐ คะแนน <b style={{color:"#f5c542"}}>{score}</b></span><span>🏆 สูงสุด <b style={{color:"#f5c542"}}>{best}</b></span></div>
<canvas ref={ref} width={400} height={400} style={{width:"100%",maxWidth:400,borderRadius:16,border:"3px solid #26304d",margin:"16px 0"}}/>
{over&&<h2>🎉 จบเกม! ได้ {score} คะแนน</h2>}
<button style={btn} onClick={()=>{reset();setTimeout(draw,0);setPlaying(true)}}>{playing?"เล่นอยู่...":over?"🔄 เล่นอีกครั้ง":"▶️ เริ่มเล่น"}</button>
<div style={{marginTop:20,display:"grid",gridTemplateColumns:"64px 64px 64px",gap:8,justifyContent:"center"}}>
<span></span><button style={pad} onClick={()=>move(0,-1)}>⬆️</button><span></span>
<button style={pad} onClick={()=>move(-1,0)}>⬅️</button><button style={pad} onClick={()=>move(0,1)}>⬇️</button><button style={pad} onClick={()=>move(1,0)}>➡️</button></div></main>}