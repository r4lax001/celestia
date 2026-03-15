import { useState, useEffect, useRef, useCallback } from "react";

/* ════════════════════════════════════════════════════════════
   CELESTIA  v2 — Cosmic Brutalist Editorial
   Palette: Near-black #0C0B0D · Off-white #F0EDE6 · 
            Deep crimson #7C1E2E · Muted teal #1E5C5C
   Font: DM Serif Display (headers) · Space Grotesk (ui)
════════════════════════════════════════════════════════════ */

const ZODIAC = [
  { n:"เมษ", th:"ราศีเมษ", s:"♈", d:"21 มี.ค. — 19 เม.ย.", el:"ไฟ", pl:"อังคาร",
    tr:["กล้าหาญ","มุ่งมั่น","มั่นใจ","กระตือรือร้น"],
    r:["ดาวอังคารเสริมกล้าของคุณ วันนี้เหมาะแก่การเริ่มต้นสิ่งใหม่ที่รั้งรอมานาน",
       "แสดงตัวคุณเป็นพิเศษ ลักษณะที่ตัดสินใจในสิ่งที่รอมานานจากเดิม",
       "ความเป็นผู้นำถือของดวงวันนี้ มองหาแนวทางที่แท้จริงในการของคุณ"] },
  { n:"พฤษภ", th:"ราศีพฤษภ", s:"♉", d:"20 เม.ย. — 20 พ.ค.", el:"ดิน", pl:"ศุกร์",
    tr:["เชื่อถือ","อดทน","อุทิศตน","มั่นคง"],
    r:["ดาวศุกร์แวดล้อมคุณด้วยความงาม ลิ้มรสความอุดมสมบูรณ์ของช่วงเวลานี้",
       "ความมั่นคงคือพลังของดวงวันนี้ สิ่งที่ทำจะดีขึ้นด้วยความอดทน",
       "ยืนหยัดแต่เปิดใจ ความรู้สึกภายในมีค่ามากกว่าเสียงรอบข้างในวันนี้"] },
  { n:"เมถุน", th:"ราศีเมถุน", s:"♊", d:"21 พ.ค. — 20 มิ.ย.", el:"ลม", pl:"พุธ",
    tr:["แฉดี","ปรับตัวเก่ง","อยากรู้","มีเสน่ห์"],
    r:["ดาวพุธลักษณะความคิดที่วิ่งเร็ว รวบรวมข้อมูลให้มากก่อนตัดสินใจ",
       "โอกาสที่ไม่คาดคิดกำลังจะเกิดขึ้น เปิดรับสิ่งใหม่ด้วยใจที่ว่าง",
       "ยืดหยุ่นคือพลังของคุณ ยอมรับความเปลี่ยนแปลงแทนที่จะต้านทาน"] },
  { n:"กรกฎ", th:"ราศีกรกฎ", s:"♋", d:"21 มิ.ย. — 22 ก.ค.", el:"น้ำ", pl:"จันทร์",
    tr:["เหนียวแน่น","ละเอียดอ่อน","ซื่อสัตย์","ดูแลคนอื่น"],
    r:["ดวงจันทร์เปิดให้คุณเชื่อมกับอารมณ์ภายใน ไม่ทุกอย่างต้องเข้าถึงภายนอก",
       "ความรู้สึกที่มองข้ามอาจเป็นสัญญาณจากจิตใจที่แท้จริง",
       "ครอบครัวและความเชื่อมโยงเรียกร้องคุณในวันนี้"] },
  { n:"สิงห์", th:"ราศีสิงห์", s:"♌", d:"23 ก.ค. — 22 ส.ค.", el:"ไฟ", pl:"อาทิตย์",
    tr:["สร้างสรรค์","หลงใหล","แสดงออก","อบอุ่น"],
    r:["ดวงอาทิตย์ส่องทองบนเส้นทางของคุณ นี่คือฤดูกาลแห่งการเปลี่ยนแปลง",
       "ความสร้างสรรค์เรียกร้องการแสดงออก อย่าซ่อนพรสวรรค์ไว้",
       "ความโอบอ้อมอารีสะท้อนกลับมา สิ่งที่ให้จะคืนมาในรูปแบบที่ไม่คาดคิด"] },
  { n:"กันย์", th:"ราศีกันย์", s:"♍", d:"23 ส.ค. — 22 ก.ย.", el:"ดิน", pl:"พุธ",
    tr:["ซื่อสัตย์","วิเคราะห์เก่ง","ใส่ใจรายละเอียด","อยาก"],
    r:["สายตาของคุณมองเห็นสิ่งที่คนอื่นคลาด รายละเอียดที่สังเกตเห็นคือกุญแจวันนี้",
       "ดาวพุธส่งพลังวิเคราะห์ ร่างกายของคุณกำลังบอกบางสิ่ง จัดให้ดี",
       "การรับใช้คือพลังของคุณ ว่างวาดว่าคุณไม่สามารถทำงานภาวะที่ดีที่สุดได้"] },
  { n:"ตุลย์", th:"ราศีตุลย์", s:"♎", d:"23 ก.ย. — 22 ต.ค.", el:"ลม", pl:"ศุกร์",
    tr:["ร่วมมือ","มีเสน่ห์","สง่างาม","ยุติธรรม"],
    r:["สมดุลเสมอสมดุล ความสัมพันธ์ต้องการความสงบและการประนีประนอม",
       "ดาวศุกร์ให้พลังพิเศษ ความงามและสามัคคีอยู่ในมือคุณวันนี้",
       "ความยุติธรรมคืออาวุธของคุณ การตัดสินใจวันนี้มีค่ามากกว่าที่คิด"] },
  { n:"พิจิก", th:"ราศีพิจิก", s:"♏", d:"23 ต.ค. — 21 พ.ย.", el:"น้ำ", pl:"พลูโต",
    tr:["ลึกซึ้ง","ทรงพลัง","กล้าหาญ","ดื้อรั้น"],
    r:["ดาวพลูโตกวนน้ำลึก สิ่งที่อยู่ใต้ผิวกว่าที่ปรากฏชัดเจน",
       "การเปลี่ยนแปลงไม่เคยสะดวก แต่มันคือมรดกของคุณ ปล่อยวางสิ่งที่ขัดขวาง",
       "สัญชาตญาณของคุณทะลุเปิดมายาภาพ เชื่อในสิ่งที่รู้โดยไม่มีคำอธิบาย"] },
  { n:"ธนู", th:"ราศีธนู", s:"♐", d:"22 พ.ย. — 21 ธ.ค.", el:"ไฟ", pl:"พฤหัส",
    tr:["มองไกล","มีอุดมการณ์","อิสระ","ผจญภัย"],
    r:["ดาวพฤหัสขยายขอบเขตของคุณ การเดินทางทุกรูปแบบเรียกร้องจิตวิญญาณคุณ",
       "ความสุภาพอ่อนน้อมช่วยได้เมื่อประสานกับความมั่นใจ เกมระยะยาวคืออาวุธของคุณ",
       "อิสรภาพคือความต้องการแท้จริง ประเมินสิ่งที่กำลังผูกมัดคุณอีกครั้ง"] },
  { n:"มังกร", th:"ราศีมังกร", s:"♑", d:"22 ธ.ค. — 19 ม.ค.", el:"ดิน", pl:"เสาร์",
    tr:["มีระเบียบ","มีวินัย","ควบคุมตัวเอง","ทะเยอทะยาน"],
    r:["ดาวเสาร์ให้รางวัลความพยายามที่มีวินัย ยอดเขาที่ตั้งเป้าสูงกว่าที่คิด",
       "ความทะเยอทะยานดีเมื่อประสานกับความอดทน เส้นทางยาวคืออาวุธของคุณ",
       "มรดกสำคัญสำหรับคุณ การกระทำวันนี้สร้างโครงสร้างระยะยาว"] },
  { n:"กุมภ์", th:"ราศีกุมภ์", s:"♒", d:"20 ม.ค. — 18 ก.พ.", el:"ลม", pl:"ยูเรนัส",
    tr:["ก้าวหน้า","มีเอกลักษณ์","อิสระ","รักมนุษยชาติ"],
    r:["ดาวยูเรนัสกระตุ้นความคิดใหม่ แนวทางที่แหกกฎเดิมคือแนวทางที่ถูกต้องวันนี้",
       "วิสัยทัศน์ของคุณล้ำหน้ากว่าคนรอบข้าง นั่นคือส่วนหนึ่งของเส้นทางคุณ",
       "มนุษยชาติคือจุดมุ่งหมาย การกระทำเล็กน้อยของวันนี้ส่งผลกว้างไกล"] },
  { n:"มีน", th:"ราศีมีน", s:"♓", d:"19 ก.พ. — 20 มี.ค.", el:"น้ำ", pl:"เนปจูน",
    tr:["เมตตา","มีศิลปะ","สัญชาตญาณ","เข้าใจคนอื่น"],
    r:["ดาวเนปจูนเสริมสัญชาตญาณ สัญลักษณ์ลึกลับปรากฏเป็นพิเศษวันนี้",
       "ขอบเขตระหว่างโลกจริงและโลกฝัน ความอ่อนแอคือพลัง ไม่ใช่ภาระ",
       "ความสร้างสรรค์ท่วมท้น ให้รูปร่างแก่สิ่งที่ไร้รูปร่างก่อนที่มันจะหายไป"] },
];

const TAROT = [
  { n:"ผู้แสวงหา", num:"0", m:"จุดเริ่มต้นใหม่ ความบริสุทธิ์ ความกล้าก้าวเข้าสู่สิ่งที่ไม่รู้จัก", ic:"◯" },
  { n:"จอมเวทย์", num:"I", m:"เกตุกำแหน ทักษะ พลังในการกระทำและสร้างสรรค์", ic:"△" },
  { n:"นักบวชหญิง", num:"II", m:"สัญชาตญาณ ความรู้ลึก ความลึกลับที่รอการเปิดเผย", ic:"☾" },
  { n:"จักรพรรดินี", num:"III", m:"ความอุดมสมบูรณ์ ความงาม ความสมบูรณ์แห่งธรรมชาติ", ic:"✦" },
  { n:"จักรพรรดิ", num:"IV", m:"อำนาจ โครงสร้าง ราชอาณาจักรที่มั่นคง", ic:"□" },
  { n:"มหาปุโรหิต", num:"V", m:"ประเพณี จิตวิญญาณ สถาบันและความเชื่อมโยง", ic:"⟁" },
  { n:"คนรัก", num:"VI", m:"ความรัก ความสามัคคี การเลือกจากหัวใจ", ic:"◇" },
  { n:"รถศึก", num:"VII", m:"ความมุ่งมั่น การควบคุม ชัยชนะจากความตั้งใจ", ic:"▷" },
  { n:"ความแข็งแกร่ง", num:"VIII", m:"ความกล้าภายใน ความอดทน พลังอันแท้จริง", ic:"∞" },
  { n:"นักพรต", num:"IX", m:"การค้นหาจิตวิญญาณ สมาธิ คำแนะนำจากภายใน", ic:"⌁" },
  { n:"วงล้อชะตา", num:"X", m:"โชคชะตา กรรม วัฏจักรที่หมุนวนไม่หยุด", ic:"⊕" },
  { n:"ความยุติธรรม", num:"XI", m:"ความยุติธรรม ความสมดุล ความจริงที่ไม่อาจหลีกเลี่ยง", ic:"⚖" },
  { n:"ชายแขวนคอ", num:"XII", m:"การหยุดพัก มุมมองใหม่ การยอมรับสิ่งที่ควบคุมไม่ได้", ic:"⏚" },
  { n:"ความตาย", num:"XIII", m:"การเปลี่ยนแปลง การสิ้นสุดเพื่อเริ่มต้นใหม่ การแปรสภาพ", ic:"☽" },
  { n:"ความพอดี", num:"XIV", m:"ความสมดุล ความพอเหมาะ การประสานสิ่งตรงข้าม", ic:"⟺" },
  { n:"ปีศาจ", num:"XV", m:"ตัวตนเงา การยึดติด ห่วงโซ่ที่มองไม่เห็น", ic:"⊗" },
  { n:"หอคอย", num:"XVI", m:"การเปลี่ยนแปลงกะทันหัน การพังทลาย การเกิดใหม่", ic:"⌇" },
  { n:"ดวงดาว", num:"XVII", m:"ความหวัง ศรัทธา แสงสว่างหลังความมืด", ic:"☆" },
  { n:"ดวงจันทร์", num:"XVIII", m:"มายาภาพ ความกลัว จิตใต้สำนึกที่พูด", ic:"◐" },
  { n:"ดวงอาทิตย์", num:"XIX", m:"ความสุข ความสำเร็จ ความสว่างแห่งชีวิต", ic:"◉" },
  { n:"วันพิพากษา", num:"XX", m:"การตื่นรู้ การตัดสินใจครั้งสำคัญ การกลับมาอีกครั้ง", ic:"▲" },
  { n:"โลก", num:"XXI", m:"การบรรลุเป้าหมาย การรวมเป็นหนึ่ง ความสมบูรณ์แบบ", ic:"○" },
];

const COMPAT = {
  "ไฟ-ไฟ":"ความหลงใหลที่ไม่หยุดยั้ง — กลั้งระหว่างคุณลุกโชนตลอดเวลา เมื่อควบคุมได้จะกลายเป็นพลังที่ทรงพลังมหาศาล",
  "ไฟ-ดิน":"ไฟและดินเป็นสองขั้ว แต่ดินรับพลังไฟได้เมื่อต่างเข้าใจธรรมชาติซึ่งกันและกัน",
  "ไฟ-ลม":"ลมพัดให้ไฟแผ่กว้าง ความสัมพันธ์เต็มไปด้วยพลังงานและความเคลื่อนไหวตลอดเวลา",
  "ไฟ-น้ำ":"น้ำและไฟดึงดูดกันอย่างลึก ความตรงข้ามนี้สร้างแรงดึงดูดที่ลึกซึ้งและทรงพลัง",
  "ดิน-ดิน":"มั่นคง ซื่อสัตย์ ผูกพันลึก — ความสัมพันธ์สร้างขึ้นเพื่อทนทานด้วยคุณค่าร่วมกัน",
  "ดิน-ลม":"ดินทำให้ลมมีที่ยืน ลมนำแนวคิดใหม่มาสู่ดิน ต้องการความพยายามอย่างมีสติ",
  "ดิน-น้ำ":"การรวมกันที่หล่อเลี้ยงลึกซึ้ง น้ำไหลลงสู่ร่องของดิน ร่วมสร้างสิ่งที่งอกงามตามกาล",
  "ลม-ลม":"จิตใจที่เชื่อมกันอย่างลึก แต่ความลึกทางอารมณ์ต้องการการเอาใจใส่เป็นพิเศษ",
  "ลม-น้ำ":"สื่อสารต่างกัน แต่การเชื่อมยิ่งใหญ่อยู่ที่ลึกกว่าถ้อยคำ",
  "น้ำ-น้ำ":"สัมผัสทางอารมณ์ที่ลึกล้ำ — เข้าใจกันโดยไม่ต้องพูด สายสัมพันธ์ทางจิตที่หายาก",
};

// ─── STAR CANVAS ──────────────────────────────────────────────────────────────
function useStars(ref) {
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d");
    let W, H, pts = [], raf;
    const resize = () => {
      W = c.width = window.innerWidth; H = c.height = window.innerHeight;
      pts = Array.from({ length: 180 }, () => ({
        x: Math.random()*W, y: Math.random()*H,
        r: Math.random()*0.9+0.1, a: Math.random(),
        da: (Math.random()-0.5)*0.003,
      }));
    };
    const draw = () => {
      ctx.clearRect(0,0,W,H);
      pts.forEach(p => {
        p.a += p.da; if (p.a>1||p.a<0) p.da*=-1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fillStyle = `rgba(240,237,230,${p.a*0.6})`; ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [
    {id:"home",label:"HOME"},{id:"zodiac",label:"ZODIAC"},
    {id:"tarot",label:"TAROT"},{id:"horo",label:"DAILY"},
  ];

  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:100,
      display:"flex",alignItems:"center",justifyContent:"space-between",
      padding:"0 2.5rem", height:"64px",
      background: scrolled ? "rgba(12,11,13,0.95)" : "transparent",
      borderBottom: scrolled ? "1px solid rgba(240,237,230,0.06)" : "none",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      transition:"all 0.4s",
    }}>
      <button onClick={() => { setPage("home"); setOpen(false); }} style={{
        fontFamily:"'DM Serif Display',serif", fontSize:"1.35rem",
        color:"#F0EDE6", letterSpacing:"0.04em", background:"none", border:"none", cursor:"pointer",
      }}>
        Celestia
      </button>

      {/* Desktop */}
      <div style={{display:"flex",gap:"2.5rem"}} className="hide-mobile">
        {links.map(l => (
          <button key={l.id} onClick={() => setPage(l.id)} style={{
            fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.68rem",
            letterSpacing:"0.22em", fontWeight:500,
            color: page===l.id ? "#F0EDE6" : "rgba(240,237,230,0.38)",
            background:"none", border:"none", cursor:"pointer",
            borderBottom: page===l.id ? "1px solid #7C1E2E" : "1px solid transparent",
            paddingBottom:"2px", transition:"all 0.3s",
          }}>{l.label}</button>
        ))}
      </div>

      {/* Mobile */}
      <button onClick={() => setOpen(v=>!v)} style={{
        display:"none", fontFamily:"'Space Grotesk',sans-serif",
        fontSize:"0.7rem", letterSpacing:"0.2em", color:"#F0EDE6",
        background:"none", border:"none", cursor:"pointer",
      }} className="show-mobile">{open ? "CLOSE" : "MENU"}</button>

      {open && (
        <div style={{
          position:"absolute", top:"64px", left:0, right:0,
          background:"#0C0B0D", borderBottom:"1px solid rgba(240,237,230,0.08)",
          padding:"1.5rem 2.5rem",
        }}>
          {links.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); setOpen(false); }} style={{
              display:"block", width:"100%", textAlign:"left",
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.75rem",
              letterSpacing:"0.22em", fontWeight:500, color:"rgba(240,237,230,0.6)",
              background:"none", border:"none", borderBottom:"1px solid rgba(240,237,230,0.06)",
              padding:"1rem 0", cursor:"pointer",
            }}>{l.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight:"100vh", display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
        padding:"6rem 2.5rem 4rem",
        position:"relative", overflow:"hidden", textAlign:"center",
      }}>
        {/* Giant background number */}
        <div style={{
          position:"absolute", left:"50%", top:"50%",
          transform:"translate(-50%,-52%)",
          fontFamily:"'DM Serif Display',serif", fontSize:"clamp(22rem,55vw,68rem)",
          color:"rgba(240,237,230,0.022)", lineHeight:1, pointerEvents:"none",
          userSelect:"none", letterSpacing:"-0.05em", whiteSpace:"nowrap",
        }}>XII</div>

        {/* Thin decorative rule top */}
        <div style={{
          position:"absolute", top:"5.5rem", left:"2.5rem", right:"2.5rem",
          height:"1px", background:"linear-gradient(to right,transparent,#7C1E2E,transparent)",
          animation:"lineIn 1.4s cubic-bezier(0.16,1,0.3,1) 0.3s both",
        }} />

        <div style={{ position:"relative", zIndex:1, animation:"heroUp 1s cubic-bezier(0.16,1,0.3,1) 0.1s both", maxWidth:"820px", width:"100%" }}>
          <div style={{
            fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem",
            letterSpacing:"0.5em", color:"#7C1E2E", marginBottom:"2.5rem",
            fontWeight:500,
          }}>ปัญญาโบราณ — จักรวาลพูด — โหราศาสตร์และทาโรต์</div>

          <h1 style={{
            fontFamily:"'DM Serif Display',serif",
            fontSize:"clamp(3.8rem,9vw,8.5rem)",
            fontWeight:400, lineHeight:0.92, letterSpacing:"-0.03em",
            color:"#F0EDE6", marginBottom:"2.5rem",
          }}>
            เส้นทาง<br />
            <span style={{ color:"#7C1E2E" }}>ชีวิต</span><br />
            ของคุณ
          </h1>

          {/* Divider line */}
          <div style={{
            width:"60px", height:"1px",
            background:"linear-gradient(to right,transparent,rgba(240,237,230,0.2),transparent)",
            margin:"0 auto 2rem",
          }} />

          <p style={{
            fontFamily:"'Space Grotesk',sans-serif", color:"rgba(240,237,230,0.4)",
            fontSize:"0.95rem", lineHeight:1.85, maxWidth:"400px",
            margin:"0 auto 3rem",
          }}>ดวงดาวมีคำตอบ ค้นพบสิ่งที่จักรวาลมีไว้สำหรับคุณด้วยศาสตร์อันทรงพลัง</p>

          <div style={{ display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap" }}>
            <button onClick={() => setPage("tarot")} style={{
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.65rem",
              letterSpacing:"0.25em", fontWeight:600,
              padding:"1rem 2.8rem", background:"#7C1E2E",
              color:"#F0EDE6", border:"none", cursor:"pointer",
              transition:"all 0.3s",
            }}
              onMouseEnter={e=>e.target.style.background="#9a2437"}
              onMouseLeave={e=>e.target.style.background="#7C1E2E"}
            >DRAW CARDS</button>
            <button onClick={() => setPage("zodiac")} style={{
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.65rem",
              letterSpacing:"0.25em", fontWeight:600,
              padding:"1rem 2.8rem", background:"transparent",
              color:"#F0EDE6", border:"1px solid rgba(240,237,230,0.25)", cursor:"pointer",
              transition:"all 0.3s",
            }}
              onMouseEnter={e=>e.target.style.borderColor="rgba(240,237,230,0.6)"}
              onMouseLeave={e=>e.target.style.borderColor="rgba(240,237,230,0.25)"}
            >EXPLORE ZODIAC</button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position:"absolute", bottom:"2.5rem", left:"50%", transform:"translateX(-50%)",
          fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.58rem",
          letterSpacing:"0.35em", color:"rgba(240,237,230,0.2)",
          animation:"heroUp 0.8s ease 1s both", display:"flex",
          flexDirection:"column", alignItems:"center", gap:"0.6rem",
        }}>
          <div style={{ width:"1px", height:"36px", background:"linear-gradient(to bottom,rgba(240,237,230,0.15),transparent)" }} />
          SCROLL
        </div>
      </section>

      {/* MARQUEE strip */}
      <div style={{
        overflow:"hidden", borderTop:"1px solid rgba(240,237,230,0.06)",
        borderBottom:"1px solid rgba(240,237,230,0.06)",
        padding:"0.8rem 0", background:"rgba(124,30,46,0.06)",
      }}>
        <div style={{
          display:"inline-flex", gap:"4rem", whiteSpace:"nowrap",
          animation:"marquee 22s linear infinite",
          fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.65rem",
          letterSpacing:"0.35em", color:"rgba(240,237,230,0.25)", fontWeight:500,
        }}>
          {["ASTROLOGY","TAROT","COMPATIBILITY","DAILY READING","MAJOR ARCANA","12 ZODIACS",
            "ASTROLOGY","TAROT","COMPATIBILITY","DAILY READING","MAJOR ARCANA","12 ZODIACS"].map((t,i)=>(
            <span key={i}>{t} &nbsp;◆</span>
          ))}
        </div>
      </div>

      {/* ZODIAC STRIP — horizontal scroll */}
      <section style={{ padding:"5rem 0 4rem" }}>
        <div style={{
          display:"flex", justifyContent:"space-between", alignItems:"baseline",
          padding:"0 2.5rem", marginBottom:"2.5rem",
        }}>
          <h2 style={{
            fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,5vw,3.5rem)",
            fontWeight:400, color:"#F0EDE6", letterSpacing:"-0.02em",
          }}>12 Zodiacs</h2>
          <button onClick={() => setPage("zodiac")} style={{
            fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem",
            letterSpacing:"0.25em", fontWeight:600, color:"rgba(240,237,230,0.4)",
            background:"none", border:"none", cursor:"pointer",
            textDecoration:"underline", textUnderlineOffset:"4px",
          }}>VIEW ALL →</button>
        </div>

        <div style={{
          display:"flex", overflowX:"auto", gap:"1px",
          paddingBottom:"0.5rem", scrollbarWidth:"none",
        }}>
          {ZODIAC.map((z, i) => (
            <button key={i} onClick={() => setPage("zodiac")} style={{
              flex:"0 0 140px", padding:"2rem 1.2rem",
              background:"transparent", border:"none",
              borderRight:"1px solid rgba(240,237,230,0.06)",
              cursor:"pointer", textAlign:"left",
              transition:"background 0.25s",
            }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(240,237,230,0.04)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}
            >
              <div style={{
                fontSize:"2.2rem", marginBottom:"0.8rem",
                fontFamily:"'DM Serif Display',serif", color:"#F0EDE6",
              }}>{z.s}</div>
              <div style={{
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.68rem",
                letterSpacing:"0.2em", fontWeight:600, color:"rgba(240,237,230,0.7)",
                marginBottom:"0.3rem",
              }}>{z.n}</div>
              <div style={{
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.58rem",
                color:"rgba(240,237,230,0.28)", letterSpacing:"0.05em",
              }}>{z.el}</div>
            </button>
          ))}
        </div>
      </section>

      {/* SERVICES — big asymmetric grid */}
      <section style={{ padding:"3rem 2.5rem 6rem", borderTop:"1px solid rgba(240,237,230,0.06)" }}>
        <div style={{
          display:"grid", gridTemplateColumns:"1fr 1fr 1fr",
          gap:"1px", background:"rgba(240,237,230,0.06)",
        }} className="srv-grid-resp">
          {[
            { num:"01", title:"Daily Reading", sub:"ราศีทั้ง 12 รับคำแนะนำจักรวาลทุกวัน", action:() => setPage("horo") },
            { num:"02", title:"Major Arcana", sub:"22 ใบ จั่วและค้นพบเส้นทางลับ", action:() => setPage("tarot") },
            { num:"03", title:"Compatibility", sub:"ตรวจดวงคู่ระหว่างสองจักรวาล", action:() => setPage("horo") },
          ].map((s,i) => (
            <button key={i} onClick={s.action} style={{
              background:"transparent", border:"none", cursor:"pointer",
              padding:"3rem 2.5rem", textAlign:"left",
              transition:"background 0.3s",
            }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(240,237,230,0.03)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}
            >
              <div style={{
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem",
                letterSpacing:"0.35em", color:"#7C1E2E", marginBottom:"1.5rem", fontWeight:600,
              }}>{s.num}</div>
              <h3 style={{
                fontFamily:"'DM Serif Display',serif", fontSize:"2rem",
                fontWeight:400, color:"#F0EDE6", marginBottom:"1rem", lineHeight:1.1,
              }}>{s.title}</h3>
              <p style={{
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.82rem",
                color:"rgba(240,237,230,0.38)", lineHeight:1.7,
              }}>{s.sub}</p>
              <div style={{
                marginTop:"2rem", display:"inline-block",
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem",
                letterSpacing:"0.2em", color:"rgba(240,237,230,0.3)",
              }}>EXPLORE →</div>
            </button>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding:"4rem 2.5rem 6rem", borderTop:"1px solid rgba(240,237,230,0.06)" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:"2rem" }}>
          {[
            { q:"การทำนายไพ่ทาโรต์แม่นยำอย่างน่าอัศจรรย์ — อธิบายทางแยกในชีวิตการงานที่ฉันเผชิญอยู่พอดี", a:"เสาวภา ก.", sign:"♏ ราศีพิจิก" },
            { q:"ดูดวงรายวันทุกเช้า ทำให้ฉันหยุดคิดและใช้ชีวิตอย่างมีสติมากขึ้น", a:"มนัส ท.", sign:"♎ ราศีตุลย์" },
            { q:"การตรวจความเข้ากันช่วยให้เข้าใจความสัมพันธ์ในระดับที่ลึกขึ้น จักรวาลบอกว่าเราส่งเสริมกัน", a:"อิสริยา ม.", sign:"♍ ราศีกันย์" },
          ].map((t,i) => (
            <div key={i} style={{ borderLeft:"2px solid #7C1E2E", paddingLeft:"1.5rem" }}>
              <p style={{
                fontFamily:"'DM Serif Display',serif", fontSize:"1.05rem",
                fontStyle:"italic", color:"rgba(240,237,230,0.65)", lineHeight:1.7,
                marginBottom:"1.2rem",
              }}>"{t.q}"</p>
              <div style={{
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.65rem",
                letterSpacing:"0.15em", color:"rgba(240,237,230,0.35)",
              }}>{t.a} — {t.sign}</div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{
        borderTop:"1px solid rgba(240,237,230,0.06)", padding:"2rem 2.5rem",
        display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"1rem",
      }}>
        <span style={{ fontFamily:"'DM Serif Display',serif", color:"rgba(240,237,230,0.4)", fontSize:"1rem" }}>Celestia</span>
        <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.2em", color:"rgba(240,237,230,0.2)" }}>© 2568 — ปัญญาโบราณสำหรับยุคใหม่</span>
      </footer>
    </div>
  );
}

// ─── ZODIAC PAGE ──────────────────────────────────────────────────────────────
function ZodiacPage() {
  const [sel, setSel] = useState(null);
  return (
    <div style={{ paddingTop:"64px" }}>
      <div style={{ padding:"4rem 2.5rem 3rem", borderBottom:"1px solid rgba(240,237,230,0.06)" }}>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.5em", color:"#7C1E2E", marginBottom:"1rem", fontWeight:500 }}>THE TWELVE SIGNS</div>
        <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(3rem,7vw,6rem)", fontWeight:400, color:"#F0EDE6", lineHeight:0.95, letterSpacing:"-0.03em" }}>Zodiac</h1>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"1px", background:"rgba(240,237,230,0.06)" }}>
        {ZODIAC.map((z, i) => (
          <button key={i} onClick={() => setSel(i)} style={{
            background:"#0C0B0D", border:"none", cursor:"pointer",
            padding:"2.5rem 2rem", textAlign:"left", transition:"background 0.25s",
            position:"relative", overflow:"hidden",
          }}
            onMouseEnter={e=>e.currentTarget.style.background="#110f12"}
            onMouseLeave={e=>e.currentTarget.style.background="#0C0B0D"}
          >
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"3rem", color:"#F0EDE6", marginBottom:"1rem", lineHeight:1 }}>{z.s}</div>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.3rem", color:"#F0EDE6", marginBottom:"0.4rem" }}>{z.th}</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.65rem", letterSpacing:"0.15em", color:"rgba(240,237,230,0.3)", marginBottom:"0.3rem" }}>{z.d}</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.2em", color:"#7C1E2E", fontWeight:600 }}>{z.el} · {z.pl}</div>
          </button>
        ))}
      </div>
      {sel !== null && <ZodiacModal z={ZODIAC[sel]} onClose={() => setSel(null)} />}
    </div>
  );
}

function ZodiacModal({ z, onClose }) {
  const reading = z.r[Math.floor(Math.random()*z.r.length)];
  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, zIndex:200,
      background:"rgba(12,11,13,0.92)", display:"flex",
      alignItems:"center", justifyContent:"center", padding:"1.5rem",
      animation:"fadeInModal 0.3s ease",
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        background:"#0F0E10", border:"1px solid rgba(240,237,230,0.08)",
        maxWidth:"520px", width:"100%", maxHeight:"90vh", overflowY:"auto",
        animation:"slideUp 0.4s cubic-bezier(0.16,1,0.3,1)",
      }}>
        {/* Header */}
        <div style={{
          borderBottom:"1px solid rgba(240,237,230,0.06)", padding:"2.5rem",
          display:"flex", justifyContent:"space-between", alignItems:"flex-start",
        }}>
          <div>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"4rem", color:"#F0EDE6", lineHeight:1, marginBottom:"0.5rem" }}>{z.s}</div>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.8rem", color:"#F0EDE6" }}>{z.th}</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.25em", color:"#7C1E2E", marginTop:"0.4rem", fontWeight:600 }}>{z.el} · {z.pl}</div>
          </div>
          <button onClick={onClose} style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.65rem", letterSpacing:"0.2em", color:"rgba(240,237,230,0.3)", background:"none", border:"none", cursor:"pointer" }}>CLOSE</button>
        </div>

        <div style={{ padding:"2.5rem" }}>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.55rem", letterSpacing:"0.4em", color:"rgba(240,237,230,0.3)", marginBottom:"0.8rem", fontWeight:600 }}>READING TODAY</div>
          <p style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.1rem", fontStyle:"italic", color:"rgba(240,237,230,0.7)", lineHeight:1.7, marginBottom:"2rem" }}>"{reading}"</p>

          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.55rem", letterSpacing:"0.4em", color:"rgba(240,237,230,0.3)", marginBottom:"1rem", fontWeight:600 }}>TRAITS</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem", marginBottom:"2rem" }}>
            {z.tr.map((t,i) => (
              <span key={i} style={{
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.62rem",
                letterSpacing:"0.18em", fontWeight:600, padding:"0.4rem 0.9rem",
                border:"1px solid rgba(240,237,230,0.12)", color:"rgba(240,237,230,0.5)",
              }}>{t.toUpperCase()}</span>
            ))}
          </div>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.55rem", letterSpacing:"0.4em", color:"rgba(240,237,230,0.3)", marginBottom:"0.5rem", fontWeight:600 }}>DATES</div>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.8rem", color:"rgba(240,237,230,0.5)" }}>{z.d}</p>
        </div>
      </div>
    </div>
  );
}

// ─── TAROT PAGE ───────────────────────────────────────────────────────────────
function TarotPage() {
  const [cards, setCards] = useState(null);
  const [flipped, setFlipped] = useState([]);
  const [dealing, setDealing] = useState(false);
  const [sel, setSel] = useState(null);
  const [hist, setHist] = useState(() => {
    try { return JSON.parse(localStorage.getItem("c_hist")||"[]"); } catch { return []; }
  });
  const [showHist, setShowHist] = useState(false);

  const draw = () => {
    const shuffled = [...TAROT].sort(()=>Math.random()-0.5).slice(0,10);
    setCards(shuffled); setFlipped([]); setDealing(true);
    const entry = { date: new Date().toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"}), cards: shuffled.slice(0,3).map(c=>c.n) };
    const nh = [entry,...hist].slice(0,20); setHist(nh);
    try { localStorage.setItem("c_hist", JSON.stringify(nh)); } catch {}
    setTimeout(()=>setDealing(false), 700);
  };

  const flip = (i) => {
    if (!cards) return;
    if (flipped.includes(i)) { setSel(i); return; }
    setFlipped(f=>[...f,i]);
  };

  return (
    <div style={{ paddingTop:"64px", minHeight:"100vh" }}>
      {/* Header */}
      <div style={{
        padding:"4rem 2.5rem 3rem", borderBottom:"1px solid rgba(240,237,230,0.06)",
        display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:"2rem",
      }}>
        <div>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.5em", color:"#7C1E2E", marginBottom:"1rem", fontWeight:500 }}>MAJOR ARCANA</div>
          <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(3rem,7vw,6rem)", fontWeight:400, color:"#F0EDE6", lineHeight:0.95, letterSpacing:"-0.03em" }}>Tarot</h1>
        </div>
        <div style={{ display:"flex", gap:"0.8rem", flexWrap:"wrap" }}>
          <Btn onClick={draw} primary>DRAW CARDS</Btn>
          <Btn onClick={()=>{setCards(null);setFlipped([]);}}>RESET</Btn>
          <Btn onClick={()=>setShowHist(true)}>HISTORY</Btn>
        </div>
      </div>

      {/* Instruction */}
      <div style={{ padding:"2rem 2.5rem", borderBottom:"1px solid rgba(240,237,230,0.04)" }}>
        <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.8rem", color:"rgba(240,237,230,0.28)", letterSpacing:"0.05em" }}>
          {!cards ? "สงบจิตใจ ตั้งคำถามในใจ แล้วกด DRAW CARDS" : flipped.length===0 ? "กดที่ไพ่เพื่อพลิก" : "กดไพ่ที่พลิกแล้วเพื่ออ่านความหมายโดยละเอียด"}
        </p>
      </div>

      {/* Card Grid */}
      <div style={{ padding:"3rem 2.5rem" }}>
        <div style={{
          display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:"1rem",
        }} className="card-grid-resp">
          {Array.from({length:10},(_,i)=>(
            <TarotCard key={i} index={i} card={cards?.[i]} isFlipped={flipped.includes(i)} dealing={dealing} delay={i*55} onClick={()=>flip(i)} />
          ))}
        </div>
      </div>

      {sel!==null && cards && <TarotModal card={cards[sel]} onClose={()=>setSel(null)} />}
      {showHist && <HistModal hist={hist} onClose={()=>setShowHist(false)} onClear={()=>{setHist([]);try{localStorage.removeItem("c_hist");}catch{}}} />}
    </div>
  );
}

function TarotCard({ card, isFlipped, dealing, delay, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={()=>setHover(true)}
      onMouseLeave={()=>setHover(false)}
      style={{
        height:"clamp(160px,22vw,220px)", cursor:"pointer", perspective:"800px",
        animation: dealing ? `dealIn 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}ms both` : "none",
        transform: hover ? "translateY(-6px)" : "none",
        transition:"transform 0.3s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div style={{
        width:"100%", height:"100%", position:"relative",
        transformStyle:"preserve-3d",
        transform: isFlipped ? "rotateY(180deg)" : "rotateY(0)",
        transition:"transform 0.65s cubic-bezier(0.16,1,0.3,1)",
      }}>
        {/* Back */}
        <div style={{
          position:"absolute", inset:0, backfaceVisibility:"hidden",
          background:"#0F0E10", border:"1px solid rgba(240,237,230,0.08)",
          display:"flex", alignItems:"center", justifyContent:"center",
          flexDirection:"column", gap:"0.5rem",
        }}>
          <div style={{
            fontFamily:"'DM Serif Display',serif", fontSize:"2rem",
            color:"rgba(240,237,230,0.07)", letterSpacing:"0.1em",
          }}>C</div>
          <div style={{ width:"30px", height:"1px", background:"rgba(124,30,46,0.3)" }} />
          <div style={{ width:"20px", height:"1px", background:"rgba(124,30,46,0.2)" }} />
        </div>
        {/* Front */}
        <div style={{
          position:"absolute", inset:0, backfaceVisibility:"hidden",
          transform:"rotateY(180deg)",
          background:"#0F0E10", border:"1px solid rgba(124,30,46,0.3)",
          display:"flex", alignItems:"center", justifyContent:"center",
          flexDirection:"column", padding:"1rem", textAlign:"center",
          borderTop:"2px solid #7C1E2E",
        }}>
          {card && <>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"2.2rem", color:"rgba(240,237,230,0.85)", marginBottom:"0.4rem" }}>{card.ic}</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.55rem", letterSpacing:"0.3em", color:"#7C1E2E", marginBottom:"0.3rem", fontWeight:600 }}>{card.num}</div>
            <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"0.85rem", color:"#F0EDE6", lineHeight:1.3, marginBottom:"0.3rem" }}>{card.n}</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.55rem", color:"rgba(240,237,230,0.3)", lineHeight:1.4 }}>{card.m.split(" ").slice(0,5).join(" ")}…</div>
          </>}
        </div>
      </div>
    </div>
  );
}

function TarotModal({ card, onClose }) {
  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, zIndex:200, background:"rgba(12,11,13,0.93)",
      display:"flex", alignItems:"center", justifyContent:"center", padding:"1.5rem",
      animation:"fadeInModal 0.3s ease",
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        background:"#0F0E10", border:"1px solid rgba(240,237,230,0.08)",
        maxWidth:"440px", width:"100%",
        borderTop:"2px solid #7C1E2E",
        animation:"slideUp 0.4s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <div style={{ padding:"3rem 3rem 2rem", textAlign:"center", borderBottom:"1px solid rgba(240,237,230,0.06)" }}>
          <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"4rem", color:"#F0EDE6", marginBottom:"0.5rem" }}>{card.ic}</div>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.4em", color:"#7C1E2E", marginBottom:"0.5rem", fontWeight:600 }}>{card.num}</div>
          <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.8rem", color:"#F0EDE6" }}>{card.n}</div>
        </div>
        <div style={{ padding:"2.5rem 3rem" }}>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.55rem", letterSpacing:"0.4em", color:"rgba(240,237,230,0.3)", marginBottom:"0.8rem", fontWeight:600 }}>MEANING</div>
          <p style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.15rem", fontStyle:"italic", color:"rgba(240,237,230,0.7)", lineHeight:1.7 }}>{card.m}</p>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.75rem", color:"rgba(240,237,230,0.28)", lineHeight:1.8, marginTop:"1.5rem" }}>พลังงานของไพ่สะท้อนมุมมองจิตใต้สำนึก เปิดใจรับและใช้สัญชาตญาณนำทาง</p>
        </div>
        <div style={{ padding:"0 3rem 2.5rem" }}>
          <Btn onClick={onClose} style={{width:"100%"}}>CLOSE</Btn>
        </div>
      </div>
    </div>
  );
}

function HistModal({ hist, onClose, onClear }) {
  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, zIndex:200, background:"rgba(12,11,13,0.93)",
      display:"flex", alignItems:"center", justifyContent:"center", padding:"1.5rem",
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        background:"#0F0E10", border:"1px solid rgba(240,237,230,0.08)",
        maxWidth:"480px", width:"100%", maxHeight:"80vh", display:"flex", flexDirection:"column",
      }}>
        <div style={{ padding:"2rem 2.5rem", borderBottom:"1px solid rgba(240,237,230,0.06)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.5rem", color:"#F0EDE6" }}>History</span>
          <div style={{ display:"flex", gap:"1.5rem" }}>
            <button onClick={onClear} style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.2em", color:"rgba(240,237,230,0.25)", background:"none", border:"none", cursor:"pointer" }}>CLEAR ALL</button>
            <button onClick={onClose} style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.2em", color:"rgba(240,237,230,0.25)", background:"none", border:"none", cursor:"pointer" }}>CLOSE</button>
          </div>
        </div>
        <div style={{ overflowY:"auto", flex:1 }}>
          {hist.length===0 ? (
            <div style={{ padding:"3rem", textAlign:"center", fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.75rem", color:"rgba(240,237,230,0.2)", letterSpacing:"0.15em" }}>NO HISTORY YET</div>
          ) : hist.map((h,i) => (
            <div key={i} style={{ padding:"1.2rem 2.5rem", borderBottom:"1px solid rgba(240,237,230,0.04)" }}>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.58rem", letterSpacing:"0.25em", color:"#7C1E2E", marginBottom:"0.4rem", fontWeight:600 }}>{h.date}</div>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.78rem", color:"rgba(240,237,230,0.45)" }}>{h.cards.join(" · ")}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── HORO PAGE ────────────────────────────────────────────────────────────────
function HoroPage() {
  const [sign, setSign] = useState(null);
  const [compA, setCompA] = useState(0);
  const [compB, setCompB] = useState(1);
  const [res, setRes] = useState(null);

  const z = sign!==null ? ZODIAC[sign] : null;
  const reading = z ? z.r[Math.floor(Math.random()*z.r.length)] : "";
  const stats = z ? { luck:Math.floor(Math.random()*35)+60, love:Math.floor(Math.random()*35)+58, career:Math.floor(Math.random()*35)+55 } : null;
  const thDate = new Date().toLocaleDateString("th-TH",{weekday:"long",year:"numeric",month:"long",day:"numeric"});

  const checkCompat = () => {
    const a=ZODIAC[compA], b=ZODIAC[compB];
    const key=[a.el,b.el].sort().join("-");
    const found=Object.keys(COMPAT).find(k=>k===key||k===key.split("-").reverse().join("-"));
    setRes({ score:Math.floor(Math.random()*28)+65, txt:found?COMPAT[found]:"จักรวาลเห็นเอกลักษณ์ในคุณทั้งสอง ดาวเคราะห์แนะนำการมองหาสิ่งที่เชื่อมกัน", a, b });
  };

  return (
    <div style={{ paddingTop:"64px" }}>
      <div style={{ padding:"4rem 2.5rem 3rem", borderBottom:"1px solid rgba(240,237,230,0.06)" }}>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.5em", color:"#7C1E2E", marginBottom:"1rem", fontWeight:500 }}>DAILY READING</div>
        <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(3rem,7vw,6rem)", fontWeight:400, color:"#F0EDE6", lineHeight:0.95, letterSpacing:"-0.03em" }}>Daily</h1>
      </div>

      {/* Sign grid */}
      <div style={{ padding:"2.5rem", borderBottom:"1px solid rgba(240,237,230,0.06)" }}>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.58rem", letterSpacing:"0.3em", color:"rgba(240,237,230,0.25)", marginBottom:"1.5rem", fontWeight:500 }}>SELECT YOUR SIGN</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:"0.5rem" }}>
          {ZODIAC.map((z,i)=>(
            <button key={i} onClick={()=>setSign(i)} style={{
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.65rem",
              letterSpacing:"0.15em", fontWeight:600,
              padding:"0.6rem 1.2rem", cursor:"pointer",
              background: sign===i ? "#7C1E2E" : "transparent",
              color: sign===i ? "#F0EDE6" : "rgba(240,237,230,0.4)",
              border: sign===i ? "1px solid #7C1E2E" : "1px solid rgba(240,237,230,0.1)",
              transition:"all 0.2s",
            }}>{z.s} {z.n}</button>
          ))}
        </div>
      </div>

      {/* Reading card */}
      {z && (
        <div style={{ padding:"3rem 2.5rem", borderBottom:"1px solid rgba(240,237,230,0.06)", animation:"slideUp 0.45s cubic-bezier(0.16,1,0.3,1)" }}>
          <div style={{ display:"flex", gap:"2rem", alignItems:"flex-start", flexWrap:"wrap" }}>
            <div style={{ flex:"0 0 auto" }}>
              <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"5rem", color:"#F0EDE6", lineHeight:1 }}>{z.s}</div>
              <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.5rem", color:"#F0EDE6" }}>{z.th}</div>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.2em", color:"#7C1E2E", fontWeight:600 }}>{z.el} · {z.pl}</div>
            </div>
            <div style={{ flex:"1 1 300px" }}>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.55rem", letterSpacing:"0.35em", color:"rgba(240,237,230,0.25)", marginBottom:"0.5rem", fontWeight:600 }}>READING — {thDate}</div>
              <p style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.15rem", fontStyle:"italic", color:"rgba(240,237,230,0.7)", lineHeight:1.75, marginBottom:"2.5rem" }}>"{reading}"</p>
              {/* Stats */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"2rem" }}>
                {[["LUCK",stats.luck],["LOVE",stats.love],["CAREER",stats.career]].map(([l,v])=>(
                  <div key={l}>
                    <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.55rem", letterSpacing:"0.3em", color:"rgba(240,237,230,0.3)", marginBottom:"0.4rem", fontWeight:600 }}>{l}</div>
                    <div style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.8rem", color:"#F0EDE6", marginBottom:"0.5rem" }}>{v}</div>
                    <div style={{ height:"2px", background:"rgba(240,237,230,0.08)" }}>
                      <div style={{ height:"100%", width:v+"%", background:"#7C1E2E", transition:"width 1.2s ease" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compatibility */}
      <div style={{ padding:"3rem 2.5rem" }}>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.6rem", letterSpacing:"0.5em", color:"#7C1E2E", marginBottom:"1rem", fontWeight:500 }}>COMPATIBILITY</div>
        <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:"clamp(2rem,5vw,3.5rem)", fontWeight:400, color:"#F0EDE6", marginBottom:"2.5rem", lineHeight:1 }}>Check Synergy</h2>

        <div style={{ display:"grid", gridTemplateColumns:"1fr auto 1fr", gap:"1rem", alignItems:"center", maxWidth:"600px", marginBottom:"1.5rem" }}>
          <select value={compA} onChange={e=>setCompA(+e.target.value)} style={{
            fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.75rem",
            background:"#0F0E10", border:"1px solid rgba(240,237,230,0.1)",
            color:"rgba(240,237,230,0.7)", padding:"0.9rem 1rem",
            cursor:"pointer", appearance:"none",
          }}>
            {ZODIAC.map((z,i)=><option key={i} value={i}>{z.s} {z.th}</option>)}
          </select>
          <span style={{ fontFamily:"'DM Serif Display',serif", color:"rgba(240,237,230,0.2)", fontSize:"1.5rem" }}>×</span>
          <select value={compB} onChange={e=>setCompB(+e.target.value)} style={{
            fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.75rem",
            background:"#0F0E10", border:"1px solid rgba(240,237,230,0.1)",
            color:"rgba(240,237,230,0.7)", padding:"0.9rem 1rem",
            cursor:"pointer", appearance:"none",
          }}>
            {ZODIAC.map((z,i)=><option key={i} value={i}>{z.s} {z.th}</option>)}
          </select>
        </div>
        <div style={{ marginBottom:"2rem" }}>
          <Btn onClick={checkCompat} primary>REVEAL COMPATIBILITY</Btn>
        </div>

        {res && (
          <div style={{
            maxWidth:"600px", borderTop:"2px solid #7C1E2E", paddingTop:"2rem",
            animation:"slideUp 0.45s cubic-bezier(0.16,1,0.3,1)",
          }}>
            <div style={{ display:"flex", alignItems:"baseline", gap:"1rem", marginBottom:"1rem" }}>
              <span style={{ fontFamily:"'DM Serif Display',serif", fontSize:"4rem", color:"#F0EDE6", lineHeight:1 }}>{res.score}%</span>
              <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.7rem", letterSpacing:"0.1em", color:"rgba(240,237,230,0.35)" }}>{res.a.th} × {res.b.th}</span>
            </div>
            <p style={{ fontFamily:"'DM Serif Display',serif", fontSize:"1.05rem", fontStyle:"italic", color:"rgba(240,237,230,0.6)", lineHeight:1.75 }}>{res.txt}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Btn({ children, onClick, primary, style:sx }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={()=>setHover(true)}
      onMouseLeave={()=>setHover(false)}
      style={{
        fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.65rem",
        letterSpacing:"0.25em", fontWeight:600,
        padding:"0.85rem 2rem",
        background: primary ? (hover?"#9a2437":"#7C1E2E") : (hover?"rgba(240,237,230,0.06)":"transparent"),
        color:"#F0EDE6",
        border: primary ? "none" : "1px solid rgba(240,237,230,0.18)",
        cursor:"pointer", transition:"all 0.2s", ...sx,
      }}
    >{children}</button>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const canvasRef = useRef(null);
  useStars(canvasRef);

  const go = (p) => { setPage(p); window.scrollTo({top:0,behavior:"smooth"}); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Space+Grotesk:wght@400;500;600&family=Sarabun:wght@300;400;500&display=swap');

        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        html { width:100%; height:100%; }
        body { width:100%; min-height:100vh; background:#0C0B0D; color:#F0EDE6; overflow-x:hidden; font-family:'Sarabun',sans-serif; }
        #root { width:100%; min-height:100vh; }
        ::-webkit-scrollbar { width:3px; } ::-webkit-scrollbar-track { background:#0C0B0D; } ::-webkit-scrollbar-thumb { background:#2a1018; }
        select option { background:#0F0E10; color:#F0EDE6; }

        @keyframes heroUp { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
        @keyframes lineIn { from{scaleX:0;transform-origin:left} to{scaleX:1} }
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes dealIn { from{opacity:0;transform:translateY(30px) rotate(4deg) scale(0.92)} to{opacity:1;transform:none} }
        @keyframes fadeInModal { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:none} }

        .hide-mobile { display:flex !important; }
        .show-mobile { display:none !important; }
        @media(max-width:768px) {
          .hide-mobile { display:none !important; }
          .show-mobile { display:block !important; }
          .srv-grid-resp { grid-template-columns:1fr !important; }
          .card-grid-resp { grid-template-columns:repeat(2,1fr) !important; }
        }
      `}</style>

      <canvas ref={canvasRef} style={{ position:"fixed",top:0,left:0,width:"100vw",height:"100vh",zIndex:0,pointerEvents:"none" }} />
      <div style={{ position:"relative", zIndex:1, width:"100%", minHeight:"100vh" }}>
        <Nav page={page} setPage={go} />
        {page==="home"   && <HomePage setPage={go} />}
        {page==="zodiac" && <ZodiacPage />}
        {page==="tarot"  && <TarotPage />}
        {page==="horo"   && <HoroPage />}
      </div>

      <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{
        position:"fixed", bottom:"2rem", right:"2rem", zIndex:50,
        width:"40px", height:"40px", background:"transparent",
        border:"1px solid rgba(240,237,230,0.12)", color:"rgba(240,237,230,0.35)",
        fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.7rem",
        cursor:"pointer", transition:"all 0.2s",
      }}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(240,237,230,0.4)";e.currentTarget.style.color="#F0EDE6";}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(240,237,230,0.12)";e.currentTarget.style.color="rgba(240,237,230,0.35)";}}
      >↑</button>
    </>
  );
}