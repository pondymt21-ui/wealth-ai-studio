"use client";
import {useState} from "react";
import {createClient} from "@supabase/supabase-js";
export default function Login(){
const [email,setEmail]=useState("");const [name,setName]=useState("");
const [password,setPassword]=useState("");
const [msg,setMsg]=useState("");
const [show,setShow]=useState(false);
const [busy,setBusy]=useState(false);
function client(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)}
async function signUp(){
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL){setMsg("ยังไม่ได้เชื่อม Supabase: ใส่ Environment Variables ใน Vercel ก่อนครับ");return}
 if(!email||!password){setMsg("กรอกอีเมลและรหัสผ่านก่อนครับ");return}
 setBusy(true);const {error}=await client().auth.signUp({email,password,options:{data:{display_name:name}}});setBusy(false);
 setMsg(error?error.message:"✨ สมัครสำเร็จ! ลองกดเข้าสู่ระบบได้เลยครับ")}
async function signIn(){
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL){setMsg("ยังไม่ได้เชื่อม Supabase ครับ");return}
 if(!email||!password){setMsg("กรอกอีเมลและรหัสผ่านก่อนครับ");return}
 setBusy(true);const {error}=await client().auth.signInWithPassword({email,password});setBusy(false);
 if(error)setMsg(error.message);else location.href="/dashboard"}
async function reset(){if(!email){setMsg("กรอกอีเมลก่อน แล้วกดลืมรหัสผ่านครับ");return}const {error}=await client().auth.resetPasswordForEmail(email,{redirectTo:location.origin+"/login"});setMsg(error?error.message:"ส่งลิงก์ตั้งรหัสผ่านใหม่ไปอีเมลแล้วครับ")}
return <main className="wrap">
<style>{`
@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800&display=swap');
*{box-sizing:border-box}body{font-family:'Kanit',system-ui,sans-serif!important;background:#05070f!important}
.wrap{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:36px 20px;position:relative}
.wrap:before{content:"";position:fixed;inset:0;background:radial-gradient(650px 420px at 50% -5%,rgba(245,197,66,.18),transparent 60%),radial-gradient(700px 500px at 90% 100%,rgba(59,130,246,.13),transparent 60%),radial-gradient(500px 400px at 5% 90%,rgba(217,119,6,.10),transparent 60%);pointer-events:none}
.back{position:relative;align-self:flex-start;max-width:460px;width:100%;margin:0 auto 18px;color:#f5c542;text-decoration:none;font-weight:500}
.card{position:relative;width:100%;max-width:460px;background:linear-gradient(165deg,rgba(255,255,255,.065),rgba(255,255,255,.015));border:1px solid rgba(245,197,66,.25);border-radius:30px;padding:44px 40px 36px;box-shadow:0 40px 90px rgba(0,0,0,.55);backdrop-filter:blur(16px);text-align:center}
.card:before{content:"";position:absolute;top:0;left:12%;right:12%;height:1px;background:linear-gradient(90deg,transparent,rgba(245,197,66,.9),transparent)}
.logo{font-size:15px;letter-spacing:3px;color:#f5c542;font-weight:700}
h1{font-size:34px;margin:14px 0 8px;font-weight:800;line-height:1.25}
.gold{background:linear-gradient(100deg,#fef3c7,#f5c542 45%,#b45309 85%,#fde68a);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:#93a2bb;font-weight:300;margin:0 0 30px}
label{display:block;text-align:left;color:#cbd5e1;font-size:14px;margin:0 0 8px 4px}
.field{position:relative;margin-bottom:18px}
.field span{position:absolute;left:18px;top:50%;transform:translateY(-50%);font-size:18px}
input{width:100%;padding:16px 52px 16px 50px;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.38);color:#fff;font-size:16px;font-family:inherit;outline:none;transition:.25s}
input::placeholder{color:#64748b}
input:focus{border-color:#f5c542;box-shadow:0 0 0 4px rgba(245,197,66,.15)}
.eye{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;font-size:19px;cursor:pointer;padding:8px}
.btn{width:100%;padding:16px;border-radius:999px;font-size:17px;font-family:inherit;cursor:pointer;transition:.25s}
.primary{background:linear-gradient(135deg,#fde68a,#f5c542 55%,#b45309);color:#111;border:0;font-weight:800;box-shadow:0 14px 34px rgba(245,197,66,.32);margin-top:6px}
.primary:hover{transform:translateY(-2px)}
.ghost{background:transparent;color:#fde68a;border:1px solid rgba(245,197,66,.45);font-weight:600;margin-top:12px}
.ghost:hover{background:rgba(245,197,66,.09)}
.btn:disabled{opacity:.55;cursor:wait;transform:none}
.msg{min-height:24px;color:#fca5a5;margin:18px 0 0;font-size:15px}
.trust{color:#7c8aa5;font-size:13.5px;margin-top:22px;font-weight:300}
@media(max-width:520px){.card{padding:36px 24px 30px}h1{font-size:29px}}
`}</style>
<a className="back" href="/">← กลับหน้าแรก</a>
<section className="card">
<div className="logo">◆ WEALTH AI STUDIO</div>
<h1>ยินดีต้อนรับ<br/><span className="gold">สมาชิก WEALTH AI</span></h1>
<p className="sub">เข้าสู่ระบบเพื่อใช้เครื่องมือและเกมทั้งหมด ฟรี</p>
<label>ชื่อของคุณ (ตอนสมัครสมาชิก)</label><div className="field"><span>👤</span><input value={name} onChange={e=>setName(e.target.value)} placeholder="ชื่อเล่นหรือชื่อร้าน" autoComplete="name"/></div><label>อีเมล</label>
<div className="field"><span>✉️</span><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@email.com" autoComplete="email"/></div>
<label>รหัสผ่าน</label>
<div className="field"><span>🔒</span><input type={show?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")signIn()}} placeholder="รหัสผ่านของคุณ" autoComplete="current-password"/><button className="eye" type="button" onClick={()=>setShow(!show)} aria-label="แสดงรหัสผ่าน">{show?"🙈":"👁️"}</button></div>
<button className="btn primary" onClick={signIn} disabled={busy}>{busy?"กำลังดำเนินการ...":"เข้าสู่ระบบ →"}</button>
<button className="btn ghost" onClick={signUp} disabled={busy}>✨ สมัครสมาชิกใหม่ ฟรี</button>
<button className="btn" style={{background:"none",border:0,color:"#93a2bb",marginTop:8}} onClick={reset}>ลืมรหัสผ่าน?</button><p className="msg">{msg}</p>
<div className="trust">🔒 ข้อมูลปลอดภัยด้วยระบบ Supabase · 🎉 ไม่มีค่าบริการ</div>
</section>
</main>}
