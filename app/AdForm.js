"use client";import {useState} from "react";import {supabase} from "../lib/supabase";
export default function AdForm(){const [f,setF]=useState({shop_name:"",contact:"",slot:"แบนเนอร์ใต้จอทีวี",message:""});const [msg,setMsg]=useState("");const [busy,setBusy]=useState(false);
const inp={width:"100%",boxSizing:"border-box",padding:14,borderRadius:14,border:"1px solid rgba(255,255,255,.14)",background:"rgba(0,0,0,.38)",color:"#fff",fontFamily:"inherit",fontSize:16,margin:"8px 0 16px"};
async function send(){if(!f.shop_name||!f.contact){setMsg("กรอกชื่อร้านและช่องทางติดต่อก่อนครับ");return}setBusy(true);
const {error}=await supabase().from("ad_inquiries").insert(f);setBusy(false);
setMsg(error?"ส่งไม่สำเร็จ ลองส่งอีเมลแทนได้ครับ":"✅ ส่งคำขอเรียบร้อย! เจ้าของเว็บจะติดต่อกลับครับ");if(!error)setF({shop_name:"",contact:"",slot:"แบนเนอร์ใต้จอทีวี",message:""})}
return <section style={{background:"linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012))",border:"1px solid rgba(245,197,66,.3)",borderRadius:28,padding:36,marginTop:40}}>
<h2 style={{marginTop:0,fontSize:28}}>📝 ฟอร์มจองพื้นที่โฆษณา</h2>
<label>ชื่อร้าน / ชื่อธุรกิจ</label><input style={inp} value={f.shop_name} onChange={e=>setF({...f,shop_name:e.target.value})} placeholder="เช่น ร้านขนมแม่สมศรี"/>
<label>ช่องทางติดต่อกลับ (เบอร์ / LINE / อีเมล)</label><input style={inp} value={f.contact} onChange={e=>setF({...f,contact:e.target.value})} placeholder="เบอร์โทรหรือไอดี LINE"/>
<label>ตำแหน่งที่สนใจ</label><select style={inp} value={f.slot} onChange={e=>setF({...f,slot:e.target.value})}>
{["แบนเนอร์ใต้จอทีวี","พื้นที่ด้านข้างจอ","แบนเนอร์กลางหน้าแรก","แบนเนอร์ระหว่างหมวด","โซนเกมเด็ก","แบนเนอร์ก่อนท้ายหน้า"].map(s=><option key={s}>{s}</option>)}</select>
<label>รายละเอียดเพิ่มเติม</label><textarea style={{...inp,minHeight:90}} value={f.message} onChange={e=>setF({...f,message:e.target.value})} placeholder="อยากลงกี่เดือน สินค้าคืออะไร"/>
<button disabled={busy} onClick={send} style={{background:"linear-gradient(135deg,#fde68a,#f5c542,#d97706)",border:0,color:"#111",padding:"15px 36px",borderRadius:999,fontWeight:800,cursor:"pointer",fontFamily:"inherit",fontSize:17}}>{busy?"กำลังส่ง...":"ส่งคำขอจองพื้นที่ →"}</button>
<p style={{color:"#4ade80"}}>{msg}</p></section>}
