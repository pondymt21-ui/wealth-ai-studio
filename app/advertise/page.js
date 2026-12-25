import AdForm from "../AdForm";
export default function Page(){
const slots=[["📺","แบนเนอร์ใต้จอทีวี","ตำแหน่งทอง คนเปิดเว็บมาเจอทีวีแล้วเห็นโฆษณาต่อทันที","970 × 250"],["📌","พื้นที่ด้านข้างจอ","ติดตามสายตาตลอดเวลาบนคอมพิวเตอร์ เห็นทุกช่วงที่เลื่อนเว็บ","300 × 250"],["🖼️","แบนเนอร์กลางหน้าแรก","อยู่ระหว่างช่องค้นหากับเครื่องมือทำเงิน คนหยุดอ่านตรงนี้บ่อย","728 × 90"],["🔀","แบนเนอร์ระหว่างหมวด","คั่นระหว่างเครื่องมือกับโซนพักผ่อน เห็นทั้งมือถือและคอม","728 × 90"],["🎮","โซนเกมเด็ก","เข้าถึงกลุ่มครอบครัวและผู้ปกครองที่เข้ามาเล่นเกมกับลูก","728 × 90"],["🏁","แบนเนอร์ก่อนท้ายหน้า","จุดสุดท้ายก่อนคนออกจากเว็บ เหมาะกับโปรโมชั่นปิดการขาย","970 × 250"]];
return <main style={{maxWidth:1040,margin:"auto",padding:"36px 22px 60px",fontFamily:"'Kanit',system-ui,sans-serif"}}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800&display=swap');body{background:#05070f!important}`}</style>
<a href="/" style={{color:"#f5c542",textDecoration:"none"}}>← กลับหน้าแรก</a>
<section style={{textAlign:"center",padding:"48px 8px 36px"}}>
<div style={{fontSize:64}}>📢</div>
<h1 style={{fontSize:"clamp(36px,6vw,58px)",margin:"14px 0 10px",fontWeight:800}}>ลงโฆษณากับ <span style={{background:"linear-gradient(100deg,#fef3c7,#f5c542 45%,#b45309)",WebkitBackgroundClip:"text",backgroundClip:"text",color:"transparent"}}>WEALTH AI STUDIO</span></h1>
<p style={{color:"#93a2bb",fontWeight:300,fontSize:18}}>เข้าถึงกลุ่มคนขายของออนไลน์และครอบครัว ที่เข้าเว็บมาดูทีวี ใช้เครื่องมือ AI และเล่นเกมเด็กทุกวัน</p></section>
<section style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:18}}>
{slots.map(s=><div key={s[1]} style={{background:"linear-gradient(165deg,rgba(255,255,255,.06),rgba(255,255,255,.012))",border:"1px solid rgba(255,255,255,.09)",borderRadius:24,padding:28}}>
<div style={{fontSize:40}}>{s[0]}</div><h3 style={{fontSize:21,margin:"12px 0 8px"}}>{s[1]}</h3>
<p style={{color:"#93a2bb",fontWeight:300,lineHeight:1.75}}>{s[2]}</p>
<p style={{color:"#f5c542",fontWeight:700}}>ขนาดภาพแนะนำ {s[3]} · <span style={{color:"#4ade80"}}>ว่าง</span></p></div>)}
</section>
<AdForm/><section style={{background:"linear-gradient(120deg,#fde68a,#f5c542 55%,#d97706)",color:"#111",borderRadius:28,padding:40,textAlign:"center",marginTop:44}}>
<b style={{fontSize:27}}>สนใจจองพื้นที่?</b>
<p style={{margin:"10px 0 22px"}}>ส่งชื่อร้าน สินค้าหรือบริการ ตำแหน่งที่อยากลง และระยะเวลามาได้เลย ราคาคุยกันได้ตามขนาดพื้นที่และระยะเวลาครับ</p>
<a href="mailto:pondymt21@gmail.com?subject=สนใจลงโฆษณา WEALTH AI STUDIO" style={{background:"#111",color:"#f5c542",padding:"15px 34px",borderRadius:999,fontWeight:800,textDecoration:"none",display:"inline-block"}}>✉️ ส่งอีเมลจองพื้นที่</a>
<p style={{marginTop:16,fontWeight:600}}>อีเมล: pondymt21@gmail.com</p></section>
</main>}
