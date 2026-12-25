export default function AdSlot({label="พื้นที่โฆษณา",size="728 × 90"}){
return <a href="/advertise" style={{display:"block",margin:"26px auto",maxWidth:920,textDecoration:"none",borderRadius:22,padding:"26px 22px",textAlign:"center",background:"linear-gradient(120deg,rgba(245,197,66,.14),rgba(255,255,255,.03) 55%,rgba(245,197,66,.10))",border:"1.5px dashed rgba(245,197,66,.55)",color:"#fff"}}>
<div style={{fontSize:13,letterSpacing:2,color:"#f5c542",fontWeight:700}}>ADVERTISEMENT</div>
<div style={{fontSize:24,fontWeight:800,margin:"8px 0 4px"}}>📢 {label} <span style={{color:"#f5c542"}}>ว่าง!</span></div>
<p style={{color:"#93a2bb",fontWeight:300,margin:"0 0 14px"}}>ขนาดแนะนำ {size} · ร้านค้าของคุณจะอยู่ตรงนี้ เห็นทุกครั้งที่คนเข้าเว็บ</p>
<span style={{background:"linear-gradient(135deg,#fde68a,#f5c542 60%,#d97706)",color:"#111",padding:"10px 26px",borderRadius:999,fontWeight:800,display:"inline-block"}}>จองพื้นที่นี้ →</span></a>}
