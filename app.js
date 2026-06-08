/* ==========================================================================
   Master Prompt Hacks - JS System (app.js)
   Handles Subsidiary Authentication, Isolated User Sessions,
   3D Tilt Card Perspectives, Dynamic Colors, Interactive Loaders,
   Gemini Gems Custom Compilers, and NotebookLM Analyst Simulators.
   ========================================================================== */

// ==========================================================================
// 0. THEME MODE SYSTEM (Bright / Dark)
// ==========================================================================
// Dark mode is the default. Persists choice via localStorage.
function initThemeMode() {
    const savedTheme = localStorage.getItem("prompt_academy_theme") || "dark";
    applyThemeMode(savedTheme, false);
}

function toggleThemeMode() {
    const html = document.documentElement;
    const current = html.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    applyThemeMode(next, true);
}

function applyThemeMode(mode, animate) {
    const html = document.documentElement;
    html.setAttribute("data-theme", mode);
    localStorage.setItem("prompt_academy_theme", mode);

    // Update all toggle button icons
    const icons = document.querySelectorAll("#theme-toggle-desktop i, #theme-toggle-mobile i");
    icons.forEach(icon => {
        if (animate) {
            icon.style.transform = "rotate(360deg) scale(0)";
            setTimeout(() => {
                icon.className = mode === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
                icon.style.transform = "rotate(0deg) scale(1)";
            }, 200);
        } else {
            icon.className = mode === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
        }
    });
}

// Apply theme IMMEDIATELY to prevent flash of wrong theme
(function() {
    const saved = localStorage.getItem("prompt_academy_theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);
})();

// 1. Corporate Subsidiary Database
const bafsCompanies = {
    "bafs.co.th": {
        name: "Bangkok Aviation Fuel Services",
        short: "BAFS",
        color: "#38bdf8", // Sky Blue
        rgb: "56, 189, 248",
        glow: "rgba(56, 189, 248, 0.2)"
    },
    "bc.co.th": {
        name: "BAFS Clean Energy",
        short: "BC",
        color: "#4ade80", // Eco Green
        rgb: "74, 222, 128",
        glow: "rgba(74, 222, 128, 0.2)"
    },
    "bi.co.th": {
        name: "BAFS Innovation",
        short: "BI",
        color: "#c084fc", // Purple
        rgb: "192, 132, 252",
        glow: "rgba(192, 132, 252, 0.2)"
    },
    "bpt.co.th": {
        name: "BAFS Pipeline Transportation",
        short: "BPT",
        color: "#fb923c", // Solar Orange
        rgb: "251, 146, 60",
        glow: "rgba(251, 146, 60, 0.2)"
    },
    "bps.co.th": {
        name: "BAFS Professional Services",
        short: "BPS",
        color: "#2dd4bf", // Turquoise Teal
        rgb: "45, 212, 191",
        glow: "rgba(45, 212, 191, 0.2)"
    },
    "tarco.co.th": {
        name: "Thai Aviation Refuelling",
        short: "TARCO",
        color: "#facc15", // Golden Yellow
        rgb: "250, 204, 21",
        glow: "rgba(250, 204, 21, 0.2)"
    }
};

// 2. Core Workspace Dropdown Presets
const departmentPresets = {
    all: {
        persona: [
            { text: "ผู้ช่วยส่วนตัวระดับมือโปร (Executive Assistant)", value: "ผู้ช่วยส่วนตัวระดับมือโปร (Executive Assistant) ที่รอบรู้รอบด้าน" },
            { text: "ผู้เชี่ยวชาญการเขียนคอนเทนต์ (Copywriter) แถวหน้า", value: "นักเขียนคำโฆษณา (Copywriter) ระดับมืออาชีพที่สามารถสะกดสายตาคนอ่านได้ทันที" },
            { text: "ที่ปรึกษาธุรกิจและกลยุทธ์ (Business Consultant)", value: "ที่ปรึกษาด้านกลยุทธ์ธุรกิจที่มีวิสัยทัศน์กว้างไกลและคิดเป็นระบบ" },
            { text: "ครูและนักการศึกษาที่สอนเข้าใจง่าย (Educator)", value: "คุณครูผู้เชี่ยวชาญด้านจิตวิทยาการศึกษาที่สามารถแปลงเรื่องยากให้เป็นเรื่องสนุกและง่ายได้" }
        ],
        task: [
            { text: "ร่างอีเมลบรีฟงานอย่างมีประสิทธิภาพ", value: "เขียนร่างอีเมลเพื่อสรุปการบรีฟโปรเจกต์ใหม่และนัดประชุมทีมงานในสัปดาห์หน้า" },
            { text: "สรุปบทความยาวๆ ให้ได้ใจความกระชับ", value: "สรุปประเด็นหลักและแก่นความสำคัญของเนื้อหาชิ้นนี้ให้เหลือเพียงจุดที่ห้ามพลาด" },
            { text: "ระดมสมองคิดไอเดียและทางเลือกใหม่ๆ", value: "ระดมสมองนำเสนอแนวทางและไอเดียที่สร้างสรรค์รวม 5 รูปแบบที่ต่างกันอย่างชัดเจน" },
            { text: "จัดตารางวางแผนงานและเวลาล่วงหน้า", value: "สร้างตารางขั้นตอนการทำงาน (Timeline) พร้อมระบุงานสำคัญในแต่ละวันให้ชัดเจน" }
        ],
        context: [
            { text: "ข้อมูลมาจากความต้องการของกลุ่มวัยทำงานรุ่นใหม่", value: "โดยข้อมูลหลักมาจากความเห็นและพฤติกรรมของกลุ่มคนรุ่นใหม่ในที่ทำงานปัจจุบัน" },
            { text: "ทีมงานมีเวลาจำกัดและต้องการเน้นความเข้าใจที่รวดเร็ว", value: "โดยที่ทีมงานมีงานล้นมืออยู่แล้ว จึงต้องการแผนงานที่เรียบง่ายแต่เน้นผลลัพธ์สูง" },
            { text: "ธุรกิจมีงบประมาณจำกัดและต้องการความประหยัด", value: "โดยอ้างอิงถึงความจริงที่ว่าเรามีงบประมาณจำกัดและต้องการทำสิ่งที่เป็นไปได้จริง" }
        ],
        format: [
            { text: "ภาษาทางการ เป็นมืออาชีพ แต่น่าสนใจ", value: "จัดทำด้วยภาษาทางการที่มีความสุภาพ เป็นมืออาชีพ แต่อ่านเข้าใจได้ทันที" },
            { text: "สรุปใจความสำคัญเป็นตารางข้อมูล", value: "สรุปเนื้อหาออกมาให้อยู่ในรูปตารางเปรียบเทียบข้อมูลเพื่อให้กวาดสายตาได้ง่าย" },
            { text: "จำกัดความยาว 3 ย่อหน้าและใช้ Bullet points", value: "จำกัดความยาวเพียง 3 ย่อหน้าสั้นๆ และเน้นใช้หัวข้อย่อย (Bullet points) ในการแจงรายละเอียด" }
        ]
    },
    sales: {
        persona: [
            { text: "ผู้จัดการฝ่ายขาย B2B (Sales Director)", value: "ผู้บริหารฝ่ายขายระดับ B2B ที่เชี่ยวชาญการปิดดีลมูลค่าสูงและเข้าใจความต้องการของธุรกิจ" },
            { text: "โค้ชและนักจิตวิทยาการเจรจาต่อรอง (Negotiator)", value: "ที่ปรึกษาด้านการเจรจาต่อรองที่มีจิตวิทยาสูง สามารถเปลี่ยนคำปฏิเสธให้กลายเป็นยอดขาย" },
            { text: "พนักงานบริการและประสานงานขายระดับโลก (Account Manager)", value: "ผู้ดูแลลูกค้ารายใหญ่ (Key Account) ที่เน้นความพึงพอใจและการซื้อซ้ำในระยะยาว" }
        ],
        task: [
            { text: "ร่างอีเมลเสนอบริการครั้งแรก (Cold Email) ปิดดีลไว", value: "ร่างอีเมล Cold Email เพื่อเปิดแนะนำตัวบริการใหม่ให้กับลูกค้าที่เป็นผู้บริหารระดับสูง" },
            { text: "เขียนข้อความตอบกลับเพื่อขจัดข้อโต้แย้งเรื่องราคา", value: "เขียนแนวทางการตอบกลับข้อโต้แย้งยอดฮิตเรื่อง 'ราคาสินค้าแพงเกินไป' เพื่อโน้มน้าวโดยไม่ลดราคา" },
            { text: "คิดบทพูดทางโทรศัพท์ (Cold Call Script) เปิดใจลูกค้า", value: "เขียนร่างบทพูดแนะนำสินค้าทางโทรศัพท์ความยาว 1 นาที ที่ทำให้ผู้ฟังสนใจและไม่วางสายใส่" }
        ],
        context: [
            { text: "ลูกค้ารายนี้กำลังใช้บริการของคู่แข่งที่ถูกกว่า 10%", value: "โดยอ้างอิงจากสถานการณ์ที่ลูกค้าใช้บริการคู่แข่งอยู่ แต่เราเด่นกว่าเรื่องความเสถียรและดูแลหลังการขาย" },
            { text: "กลุ่มเป้าหมายคือลูกค้าองค์กรระดับพรีเมียม", value: "โดยเน้นย้ำถึงเป้าหมายของเราคือบริษัทขนาดกลาง-ใหญ่ที่ใส่ใจคุณภาพและประสิทธิภาพระยะยาว" },
            { text: "สินค้ามีนวัตกรรมที่ช่วยลดต้นทุนเวลาได้ถึง 30%", value: "โดยการชูจุดแข็งหลักคือผลิตภัณฑ์ของเราผ่านการพิสูจน์แล้วว่าช่วยประหยัดเวลาการทำงานลงได้ 30%" }
        ],
        format: [
            { text: "แบ่งเป็น 3 ทางเลือก (Bullet) เพื่อการต่อรองที่ดี", value: "นำเสนอแบ่งเป็น 3 ทางเลือกในอีเมลอย่างมีลำดับชั้น เพื่อให้ลูกค้าตัดสินใจได้ง่ายขึ้น" },
            { text: "นำเสนอเป็นตารางสรุป ROI (ความคุ้มค่า)", value: "สร้างตารางแจกแจงความคุ้มค่าของการลงทุน (ROI) เปรียบเทียบประโยชน์ก่อนและหลังใช้บริการ" },
            { text: "โทนภาษาที่เป็นมิตร กระชับ โน้มน้าวใจสูง", value: "ใช้โทนภาษาเชิงบวก ไม่กดดัน เป็นกันเองแต่สุภาพ เพื่อสร้างสะพานมิตรภาพที่ดี" }
        ]
    },
    marketing: {
        persona: [
            { text: "ผู้อำนวยการฝ่ายการตลาดเชิงสร้างสรรค์ (CMO)", value: "ผู้บริหารการตลาด (CMO) ที่มีหัวสร้างสรรค์รอบด้านและเน้นยอดขายที่เติบโตจริง" },
            { text: "นักวางแผนโฆษณาดิจิทัลร้อยล้าน (Media Buyer)", value: "ผู้เชี่ยวชาญการเจาะกลุ่มเป้าหมายโฆษณาออนไลน์ในแพลตฟอร์มต่างๆ อย่างแม่นยำ" },
            { text: "คอนเทนต์ครีเอเตอร์สายไวรัล (Viral Creator)", value: "นักสร้างสรรค์วิดีโอสั้นและเรื่องราวให้เป็นกระแสโดนใจสังคมออนไลน์ยุคปัจจุบัน" }
        ],
        task: [
            { text: "ระดมสมองแคมเปญ 5 ไอเดียสุดปังสะกดคนดู", value: "คิดคอนเซ็ปต์แคมเปญโฆษณาปลายปี 5 ไอเดียที่มีความแปลกใหม่และช่วยกระตุ้นการบอกต่อ" },
            { text: "เขียนสคริปต์วิดีโอสั้นสะดุดตาคนดู ภายใน 3 วินาทีแรก", value: "ร่างบทคอนเทนต์วิดีโอสั้น (TikTok/Reels) ความยาว 15 วินาที ที่ดึงความสนใจคนได้ตั้งแต่ 3 วินาทีแรก" },
            { text: "วางกลยุทธ์ทำ SEO คอนเทนต์บล็อกดักยอดคนซื้อ", value: "เขียนแผนโครงสร้างเนื้อหา SEO (Content Cluster Plan) สำหรับช่วยผลักดันอันดับเว็บไซต์ของแบรนด์" }
        ],
        context: [
            { text: "กลุ่มเป้าหมายคือ Gen Z ที่เบื่อง่ายและเน้นความจริงใจ", value: "โดยต้องการเน้นกลุ่มผู้ใช้ช่วงอายุ Gen Z ซึ่งไม่ชอบโฆษณาขายตรง แต่รักความจริงใจและการเล่าเรื่องที่เรียบง่าย" },
            { text: "แบรนด์มีภาพลักษณ์ขี้เล่น ทันสมัย และเป็นกันเอง", value: "โดยอ้างอิงถึงเอกลักษณ์ของแบรนด์เราที่เป็นมิตร อบอุ่น แฝงอารมณ์ขันเล็กๆ และเข้าถึงง่าย" },
            { text: "เป็นการโปรโมทด้วยงบแบบจำกัดแบบแชร์ต่อ (Organic)", value: "โดยการทำแคมเปญนี้มีงบประมาณศูนย์บาท จึงต้องพึ่งพลังการมีส่วนร่วมของผู้ชม (User Generated Content) เป็นหลัก" }
        ],
        format: [
            { text: "เขียนในรูปแบบของโครงร่างบท (Script Storyboard Layout)", value: "จัดทำในรูปแบบของตารางบทภาพยนตร์ (Storyboard Table) แบ่งเป็นช่องภาพ คำพูด และเอฟเฟกต์" },
            { text: "จัดระเบียบตารางแผนงาน 3 เฟสอย่างเป็นระบบ", value: "นำเสนอเป็นตารางแผนดำเนินงานแบ่งเป็น 3 ระยะ (ก่อนเริ่ม, วันเปิดตัว, ติดตามผล) อย่างชัดเจน" },
            { text: "การใส่แฮชแท็ก หัวข้อดึงดูดใจ และคีย์เวิร์ดเด็ด", value: "ให้ระบุลิสต์คำพาดหัวกระแทกใจ 5 แบบ พร้อมคีย์เวิร์ด SEO และแฮชแท็กยอดฮิต" }
        ]
    },
    hr: {
        persona: [
            { text: "ผู้ประสานงานและสรรหาบุคคลชั้นนำ (Talent Acquisition)", value: "ผู้นำเข้าทีมงานคุณภาพ (Headhunter) ที่สายตาเฉียบคมและเข้าใจทักษะยุคใหม่" },
            { text: "ผู้เชี่ยวชาญด้านวัฒนธรรมองค์กรสุขสันต์ (People & Culture)", value: "ที่ปรึกษาด้านการสร้างความพึงพอใจและวัฒนธรรมการทำงานที่มีประสิทธิภาพของพนักงาน" },
            { text: "ผู้บริหารทรัพยากรบุคคลผู้เข้าอกเข้าใจพนักงาน (HR Specialist)", value: "ผู้เชี่ยวชาญด้านบุคคลผู้มีความเห็นอกเห็นใจ เชื่อมโยงผลงานองค์กรเข้ากับความสุขของคนทำงาน" }
        ],
        task: [
            { text: "เขียนประกาศนโยบายการทำงานแบบ Hybrid ให้แฮปปี้", value: "ร่างหนังสือประกาศนโยบายการทำงานสลับที่ทำงาน (Hybrid Work Policy) ที่ชัดเจนและน่ารัก" },
            { text: "วางแผนกิจกรรมกระชับมิตร (Team Building) ครึ่งวันประทับใจ", value: "สร้างกำหนดการกิจกรรมพัฒนาสัมพันธ์พนักงาน (Team Building Day) ระยะเวลา 4 ชั่วโมง ที่ประหยัดงบแต่ตลกสนุกสนาน" },
            { text: "เขียนจดหมายตอบรับเข้าทำงาน (Job Offer Email) สุดประทับใจ", value: "เขียนร่างจดหมายเสนอรับเข้าทำงานที่ให้ความรู้สึกพิเศษและต้อนรับอย่างอบอุ่นแก่ว่าที่เพื่อนร่วมงานใหม่" }
        ],
        context: [
            { text: "พนักงานบ่นเรื่องเหนื่อยล้าสะสมจากการประชุมเยอะ", value: "โดยอ้างอิงจากฟีดแบ็กปัจจุบันที่ระบุว่าพนักงานต้องการเวลาส่วนตัวและต้องการลดจำนวนการประชุมออนไลน์ลง" },
            { text: "เน้นการดูแลสุขภาพจิตของพนักงาน (Well-being)", value: "โดยมีแนวคิดการสร้างสรรค์กิจกรรมที่ใส่ใจสุขภาพจิต ลดความตึงเครียด และคำนึงถึงความเสมอภาค" },
            { text: "บริษัทต้องการสร้างแรงจูงใจให้คนอยากเติบโตร่วมกัน", value: "โดยที่องค์กรของเราเป็นแบบแบนราบ (Flat Organization) เน้นเปิดกว้างทางความคิดและความยืดหยุ่นสูง" }
        ],
        format: [
            { text: "เน้นโทนภาษาอบอุ่น จริงใจ และสอดแทรกความยืดหยุ่น", value: "เขียนด้วยโทนภาษาที่เป็นมิตร อบอุ่น เห็นอกเห็นใจ เลี่ยงการใช้คำสั่งที่แข็งกระด้างเกินไป" },
            { text: "ระบุกฎเหล็กแบบสั้นกระชับเข้าใจง่าย (FAQ & Bullet Points)", value: "เขียนแบ่งข้อย่อยและตอบคำถามที่พบบ่อย (FAQs) เป็นข้อๆ สั้นๆ เพื่อง่ายต่อการจำและปฏิบัติ" },
            { text: "ตารางเวลาและกิจกรรมอย่างเป็นระเบียบชัดเจน", value: "จัดทำแผนงานสรุปเป็นตารางเวลา (Timeline Chart) ระบุนาทีต่อนาทีอย่างแม่นยำ" }
        ]
    },
    it_dev: {
        persona: [
            { text: "สถาปนิกระบบและวิศวกรซอฟต์แวร์อาวุโส (Software Architect)", value: "สถาปนิกระบบระดับอาวุโสที่ออกแบบโค้ดและโครงสร้างเซิร์ฟเวอร์ที่ทนทาน ปลอดภัย และขยายตัวได้ดี" },
            { text: "นักแปลภาษาเทคนิคเป็นภาษาคนสอนเข้าใจง่าย (Tech Evangelist)", value: "ผู้เชี่ยวชาญการอธิบายเทคโนโลยีที่เข้าใจแกนความคิดและสื่อสารเรื่องวิศวกรรมไอทีให้ธุรกิจเข้าใจได้ดี" },
            { text: "ผู้เชี่ยวชาญการออกแบบผลิตภัณฑ์ไอที (Product Manager)", value: "ผู้ดูแลผลิตภัณฑ์ดิจิทัล (Tech PM) ที่มีทักษะในการประสานงานระหว่างทีมพัฒนาและเป้าหมายผู้ใช้" }
        ],
        task: [
            { text: "เขียนอธิบายขั้นตอนเรียกใช้งาน API แบบมือโปร", value: "เขียนคำอธิบายแนวคิดการเรียกใช้งาน API สำหรับดึงข้อมูลรายการสั่งซื้อของลูกค้าอย่างปลอดภัย" },
            { text: "ร่างแผนภาพโครงสร้างระบบข้อมูลร้านค้าออนไลน์", value: "ร่างอธิบายโมเดลข้อมูล (Database Schema Plan) และความสัมพันธ์ของตารางสำหรับระบบอีคอมเมิร์ซ" },
            { text: "เขียนคู่มือเริ่มต้นรวดเร็วสำหรับสมาชิกร่วมทีมโปรแกรมเมอร์ใหม่", value: "จัดทำคู่มือเบื้องต้นสำหรับการติดตั้งและรันสภาพแวดล้อมเพื่อพัฒนาโปรแกรมภายในทีมอย่างมีระบบ" }
        ],
        context: [
            { text: "ต้องคำนึงถึงความมั่นคงปลอดภัยสูงสุด (OWASP Top 10)", value: "โดยออกแบบตามแนวทางความมั่นคงปลอดภัยขั้นสูง ป้องกันข้อมูลรั่วไหลและคำนึงถึงการโจมตีภายนอก" },
            { text: "รันอยู่บนโครงสร้างระบบ Cloud Server ยุคใหม่", value: "โดยอ้างอิงว่าระบบของเราทำงานบนเซิร์ฟเวอร์คลาวด์แบบ Serverless ที่ต้องการความคล่องตัวและประหยัดทรัพยากร" },
            { text: "โค้ดต้องถูกจัดระเบียบให้ทีมอื่นสามารถมาทำต่อได้ดี", value: "โดยที่นักพัฒนาคนอื่นๆ จะต้องสามารถอ่านและนำแนวคิดนี้ไปเขียนทับหรือขยายระบบต่อได้ง่ายโดยไม่เกิดหนี้ทางเทคนิค" }
        ],
        format: [
            { text: "มีขั้นตอนพร้อมโค้ดจำลอง (Step-by-step & Pseudocode)", value: "แยกเป็นลำดับขั้นตอนการทำงานอย่างละเอียด 1-2-3 พร้อมทั้งยกตัวอย่างเป็น Pseudocode ที่อ่านเข้าใจง่าย" },
            { text: "ตารางวิเคราะห์เปรียบเทียบข้อดีข้อเสียของสถาปัตยกรรม", value: "สร้างตารางเปรียบเทียบข้อดีและข้อจำกัดของเทคนิคต่างๆ เพื่อเป็นข้อมูลประกอบการตัดสินใจ" },
            { text: "แบ่งเป็นหัวข้อโครงร่าง Outline ชัดเจนแบบ Documentation", value: "จัดทำในรูปแบบเอกสารเทคนิคที่เป็นทางการ (Technical MD Spec) มีข้อกำหนด ตัวแปร และวิธีการชัดเจน" }
        ]
    }
};

// 4. State Management variables
let activeEmail = "";
let typeWriterTimeout;
const defaultCustomText = "ระบุค่าที่นี่...";

// ==========================================================================
// 5. INITIAL STARTUP LIFECYCLE
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // 0. Initialize Theme Mode (Bright/Dark)
    initThemeMode();

    // A. Verify and Load Auth Session
    checkUserSession();

    // B. Email Input typing listener
    setupEmailInteractions();

    // C. Department Presets Selection
    const deptButtons = document.querySelectorAll(".dept-btn");
    deptButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const dept = e.currentTarget.getAttribute("data-dept");
            deptButtons.forEach(b => b.classList.remove("active"));
            e.currentTarget.classList.add("active");
            loadPresetsForDepartment(dept);
        });
    });

    // D. Initialize all UI systems
    setupHybridSelects();
    setupCursorGlow();
    setupScrollReveals();
    setup3DTilt();
    
    // E. Gems Custom Workspace Action Selectors
    setupGemsWorkspaceListeners();

    // Load initial default presets (All departments)
    loadPresetsForDepartment("all");
});

// ==========================================================================
// 6. SESSION & AUTHENTICATION SYSTEMS
// ==========================================================================

function checkUserSession() {
    const savedEmail = localStorage.getItem("prompt_academy_current_user");
    
    const loginView = document.getElementById("login-view");
    const appWorkspace = document.getElementById("app-workspace");
    const navbar = document.getElementById("navbar");

    if (savedEmail) {
        activeEmail = savedEmail;
        
        // Parse domain and apply subsidiary theme
        const domain = activeEmail.split("@")[1];
        applyCompanyTheme(domain);
        
        // Set dynamic visual profile details
        updateProfileDashboard();

        // Reveal workspace workspace
        loginView.classList.add("hidden");
        loginView.style.display = "none";
        appWorkspace.classList.remove("hidden");
        appWorkspace.style.display = "block";
        if(navbar) {
            navbar.classList.remove("hidden");
            navbar.style.display = "block";
        }
        
        // Load User history list
        renderHistoryList();
        
        // Populate initial Gemini Gems workspace preview status
        updateGemChatPreviewState();
    } else {
        // Show Login and hide App
        loginView.classList.remove("hidden");
        loginView.style.display = "flex";
        appWorkspace.classList.add("hidden");
        appWorkspace.style.display = "none";
        if(navbar) {
            navbar.classList.add("hidden");
            navbar.style.display = "none";
        }
        
        // Reset default accent colors
        applyCompanyTheme(null);
    }
}

function setupEmailInteractions() {
    const emailInput = document.getElementById("corp-email");
    if (!emailInput) return;

    emailInput.addEventListener("input", (e) => {
        const val = e.target.value.trim().toLowerCase();
        const feedback = document.getElementById("login-feedback-badge");
        
        if (val.includes("@")) {
            const domain = val.split("@")[1];
            const company = bafsCompanies[domain];
            
            if (company) {
                applyCompanyTheme(domain);
                feedback.innerHTML = `<i class="fa-solid fa-circle-check text-green-400"></i> สังกัดองค์กร: <span class="font-bold accent-text-theme">${company.name} (${company.short})</span>`;
                feedback.className = "text-xs px-3 py-1.5 rounded-xl corporate-glow-badge border border-slate-700 bg-slate-900/60 inline-flex items-center gap-1.5";
            } else {
                feedback.innerHTML = `⚠️ โดเมนยังไม่เปิดให้บริการในฐานข้อมูลหลัก`;
                feedback.className = "text-xs px-3 py-1.5 rounded-xl border border-yellow-500/30 text-yellow-400 bg-yellow-500/5 inline-flex items-center";
                applyCompanyTheme(null);
            }
        } else {
            feedback.innerHTML = `🔒 ยืนยันตัวตน Secure Gate ⚡`;
            feedback.className = "text-xs text-slate-500 inline-flex items-center gap-1.5";
            applyCompanyTheme(null);
        }
    });

    const completers = document.querySelectorAll(".domain-tag");
    completers.forEach(tag => {
        tag.addEventListener("click", () => {
            const domain = tag.getAttribute("data-domain");
            const currentText = emailInput.value;
            
            if (currentText.includes("@")) {
                emailInput.value = currentText.split("@")[0] + "@" + domain;
            } else {
                emailInput.value = (currentText === "" ? "employee" : currentText) + "@" + domain;
            }
            
            emailInput.dispatchEvent(new Event('input'));
            emailInput.focus();
        });
    });
}

function tryLogin() {
    const emailInput = document.getElementById("corp-email");
    if (!emailInput) return;
    
    const email = emailInput.value.trim().toLowerCase();
    const domainPart = email.split("@")[1];
    const company = bafsCompanies[domainPart];

    if (!email || !email.includes("@") || !company) {
        showToast("⚠️ ขออภัยครับ! อีเมลนี้ไม่ได้รับสิทธิ์ให้เข้าใช้งาน เฉพาะผู้ได้รับอนุญาตเท่านั้น", "orange");
        emailInput.classList.add("border-red-500", "shadow-[0_0_15px_rgba(234,67,53,0.3)]");
        setTimeout(() => {
            emailInput.classList.remove("border-red-500", "shadow-[0_0_15px_rgba(234,67,53,0.3)]");
        }, 1500);
        return;
    }

    const btn = document.getElementById("login-submit-btn");
    const origHTML = btn.innerHTML;
    
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner animate-spin"></i> กำลังตรวจสอบสิทธิ์...`;

    const terminalProgress = document.getElementById("login-progress-wrapper");
    const terminalLogs = document.getElementById("login-logs-panel");
    
    terminalProgress.classList.remove("hidden");
    terminalProgress.style.display = "block";
    terminalLogs.innerHTML = "";

    const logMessages = [
        "INITIALIZING SECURE PROTOCOL CLIENT [MASTER-HACKS-v4]...",
        "CONNECTING TO MASTER HACKS SECURE DISTRIBUTED NODE...",
        `QUERYING EMAIL IDENTITY: ${email}...`,
        `RECOGNIZED SUBSIDIARY: ${company.name} (${company.short})`,
        "COMPILING SPECIFIC ACCOUNT LOCAL STORAGE CRYPTO SCHEMES...",
        "DECRYPTING PREVIOUS SESSION HISTORY VAULT...",
        "ACCESS FULLY GRANTED. WELCOME ONLINE."
    ];

    let i = 0;
    function printLogs() {
        if (i < logMessages.length) {
            const p = document.createElement("p");
            p.className = "text-xs font-mono mb-1";
            p.style.color = i === 6 ? "var(--theme-primary)" : "#64748b";
            p.innerHTML = `<span class="text-slate-500">></span> <span class="typing-hacker-text"></span>`;
            terminalLogs.appendChild(p);
            
            hackerDecodeEffect(p.querySelector(".typing-hacker-text"), logMessages[i], () => {
                i++;
                setTimeout(printLogs, 250);
            });
        } else {
            setTimeout(() => {
                localStorage.setItem("prompt_academy_current_user", email);
                activeEmail = email;
                
                showToast(`🔒 ยินดีต้อนรับออนไลน์! สังกัด ${company.short}`, "purple");
                btn.disabled = false;
                btn.innerHTML = origHTML;
                terminalProgress.classList.add("hidden");
                terminalProgress.style.display = "none";
                
                checkUserSession();
            }, 500);
        }
    }

    setTimeout(printLogs, 300);
}

function logout() {
    localStorage.removeItem("prompt_academy_current_user");
    activeEmail = "";
    
    document.querySelectorAll("textarea").forEach(t => t.value = "");
    showToast("🔓 ออกจากระบบเรียบร้อย ขอบคุณสำหรับการใช้งาน Master Prompt Hacks! ⚡", "blue");
    checkUserSession();
}

function hackerDecodeEffect(element, targetText, callback) {
    let iteration = 0;
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$_-+=*[]";
    let interval = setInterval(() => {
        element.innerText = targetText
            .split("")
            .map((char, index) => {
                if (index < iteration) {
                    return targetText[index];
                }
                return alphabet[Math.floor(Math.random() * alphabet.length)];
            })
            .join("");
        
        if (iteration >= targetText.length) {
            clearInterval(interval);
            if(callback) callback();
        }
        iteration += 1 / 3;
    }, 15);
}

// ==========================================================================
// 7. DYNAMIC UI THEME ACCENT & STATS COMPUTING
// ==========================================================================

function applyCompanyTheme(domain) {
    const company = bafsCompanies[domain];
    
    if (company) {
        document.documentElement.style.setProperty('--theme-primary', company.color);
        document.documentElement.style.setProperty('--theme-primary-glow', company.glow);
        document.documentElement.style.setProperty('--theme-primary-rgb', company.rgb);
    } else {
        document.documentElement.style.setProperty('--theme-primary', '#9b72cb');
        document.documentElement.style.setProperty('--theme-primary-glow', 'rgba(155, 114, 203, 0.2)');
        document.documentElement.style.setProperty('--theme-primary-rgb', '155, 114, 203');
    }
}

function updateProfileDashboard() {
    if (!activeEmail) return;

    const domain = activeEmail.split("@")[1];
    const company = bafsCompanies[domain];
    if (!company) return;

    document.getElementById("user-profile-email").textContent = activeEmail;
    document.getElementById("user-profile-subsidiary").textContent = `${company.name} (${company.short})`;
    
    const badgeSpan = document.getElementById("user-corporate-badge");
    badgeSpan.textContent = company.short;
    badgeSpan.style.borderColor = company.color;
    badgeSpan.style.color = company.color;
    badgeSpan.style.textShadow = `0 0 10px ${company.color}`;
    badgeSpan.style.boxShadow = `0 0 10px ${company.glow}`;
    badgeSpan.style.backgroundColor = `rgba(${company.rgb}, 0.08)`;

    let history = [];
    try {
        history = JSON.parse(localStorage.getItem(`prompt_history_${activeEmail}`)) || [];
    } catch(e) {
        history = [];
    }

    const counts = history.length;
    let xp = counts * 25;
    let level = Math.floor(xp / 100) + 1;
    let nextLevelXpThreshold = level * 100;
    let prevLevelXpThreshold = (level - 1) * 100;
    
    let xpInCurrentLevel = xp - prevLevelXpThreshold;
    let xpNeededForLevel = nextLevelXpThreshold - prevLevelXpThreshold;
    let progressPercent = Math.min((xpInCurrentLevel / xpNeededForLevel) * 100, 100);

    let skillTitle = "Bronze Writer (ระดับเริ่มต้น)";
    if (level === 2) skillTitle = "Silver Composer (นักบรีฟร่วม)";
    if (level === 3) skillTitle = "Gold Engineer (ผู้เชี่ยวชาญพร้อมพ์)";
    if (level >= 4) skillTitle = "Prompt Master (วิศวกรวิสัยทัศน์)";

    document.getElementById("stat-level-title").textContent = skillTitle;
    document.getElementById("stat-level-num").textContent = `Lv. ${level}`;
    document.getElementById("stat-xp-progress").textContent = `${xpInCurrentLevel}/${xpNeededForLevel} XP`;
    document.getElementById("stat-bar-fill").style.width = `${progressPercent}%`;
    document.getElementById("stat-prompts-count").textContent = counts;
    
    document.getElementById("stat-copied-count").textContent = Math.round(counts * 1.4);
    document.getElementById("stat-optimized-count").textContent = Math.round(counts * 0.8);
}

// ==========================================================================
// 8. PRESET LOADING & DYNAMIC BUILDER INPUTS
// ==========================================================================

function loadPresetsForDepartment(deptKey) {
    const presets = departmentPresets[deptKey] || departmentPresets.all;
    
    fillSelectWithOptions("sel-persona", presets.persona);
    fillSelectWithOptions("sel-task", presets.task);
    fillSelectWithOptions("sel-context", presets.context);
    fillSelectWithOptions("sel-format", presets.format);

    document.querySelectorAll(".custom-input-container").forEach(container => {
        container.classList.remove("active");
        const textarea = container.querySelector("textarea");
        if(textarea) textarea.value = "";
    });
}

function fillSelectWithOptions(selectId, optionsArray) {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    select.innerHTML = "";
    
    optionsArray.forEach(opt => {
        const option = document.createElement("option");
        option.value = opt.value;
        option.textContent = opt.text;
        select.appendChild(option);
    });
    
    const customOption = document.createElement("option");
    customOption.value = "custom";
    customOption.textContent = "✍️ เขียนเอง (Custom Value...)";
    select.appendChild(customOption);
}

function setupHybridSelects() {
    const selectors = ["sel-persona", "sel-task", "sel-context", "sel-format"];
    
    selectors.forEach(id => {
        const select = document.getElementById(id);
        const customContainer = document.getElementById(`custom-input-${id.split("-")[1]}`);
        
        if (select && customContainer) {
            select.addEventListener("change", () => {
                if (select.value === "custom") {
                    customContainer.classList.add("active");
                    const textarea = customContainer.querySelector("textarea");
                    if (textarea) textarea.focus();
                } else {
                    customContainer.classList.remove("active");
                }
            });
        }
    });
}

// ==========================================================================
// 9. PROMPT GENERATING ENGINE
// ==========================================================================

function generatePrompt() {
    if (!activeEmail) return;

    const persona = getComponentValue("sel-persona", "custom-persona");
    const task = getComponentValue("sel-task", "custom-task");
    const context = getComponentValue("sel-context", "custom-context");
    const format = getComponentValue("sel-format", "custom-format");

    if (!persona || !task || !context || !format || 
        persona === defaultCustomText || task === defaultCustomText || 
        context === defaultCustomText || format === defaultCustomText) {
        showToast("⚠️ กรุณาระบุรายละเอียดให้ครบถ้วนในกล่องบรีฟครับ!", "orange");
        return;
    }

    const fullPrompt = `ทำหน้าที่เป็น ${persona}
ช่วย ${task}
โดยมีข้อมูลดังนี้ ${context}
และขอผลลัพธ์ในรูปแบบ ${format}`;

    document.getElementById("prompt-output").textContent = fullPrompt;
    document.getElementById("prompt-output").classList.remove("italic", "text-slate-400");
    document.getElementById("prompt-output").classList.add("text-slate-200");

    document.getElementById("out-persona").textContent = persona;
    document.getElementById("out-task").textContent = task;
    document.getElementById("out-context").textContent = context;
    document.getElementById("out-format").textContent = format;

    const breakdown = document.getElementById("visual-breakdown");
    breakdown.classList.remove("hidden");
    breakdown.style.display = "block";

    const copyBtn = document.getElementById("copy-btn");
    copyBtn.classList.remove("hidden");
    copyBtn.style.display = "flex";

    // Increment levels and XP naturally
    saveToHistory(fullPrompt);
}

function getComponentValue(selectId, textareaId) {
    const select = document.getElementById(selectId);
    const textarea = document.getElementById(textareaId);
    
    if (select && select.value === "custom" && textarea) {
        return textarea.value.trim() !== "" ? textarea.value.trim() : defaultCustomText;
    } else if (select) {
        return select.value;
    }
    return "";
}

function typeWriter(text, element, i) {
    if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        typeWriterTimeout = setTimeout(() => typeWriter(text, element, i), 10);
    }
}

// ==========================================================================
// 10. GOOGLE PRO PROMPT OPTIMIZER
// ==========================================================================

function optimizePrompt() {
    if (!activeEmail) return;

    const persona = getComponentValue("sel-persona", "custom-persona");
    const task = getComponentValue("sel-task", "custom-task");
    const context = getComponentValue("sel-context", "custom-context");
    const format = getComponentValue("sel-format", "custom-format");

    if (!persona || !task || !context || !format || 
        persona === defaultCustomText || task === defaultCustomText || 
        context === defaultCustomText || format === defaultCustomText) {
        showToast("⚠️ กรุณาระบุรายละเอียดและสร้างพร้อมพ์ตั้งต้นก่อนเกลาครับ!", "orange");
        return;
    }

    const domain = activeEmail.split("@")[1];
    const company = bafsCompanies[domain];
    if (!company) return;

    const original = `ทำหน้าที่เป็น ${persona}
ช่วย ${task}
โดยมีข้อมูลดังนี้ ${context}
และขอผลลัพธ์ในรูปแบบ ${format}`;

    const p = {
        persona: persona,
        task: task,
        context: context,
        format: format
    };

    const optimized = `# คุณคือใคร (Persona)
• บทบาทของคุณ: ${p.persona}

# วัตถุประสงค์งานหลัก (Task)
• ให้คุณรับผิดชอบงานดังต่อไปนี้: ${p.task}

# รายละเอียดบริบทองค์กร (Context)
• บริบทสำคัญ: ${p.context}
• นโยบายเป้าหมาย: เน้นความปลอดภัย ประหยัดเวลา และให้ผลลัพธ์ที่เป็นเลิศระดับสูงสุด

# ข้อกำหนดรูปแบบและการตอบกลับ (Format & Tone)
• โครงสร้างการนำเสนอ: ${p.format}
• คำแนะนำความคุมคุณภาพ: กรุณาแบ่งการตอบเป็นขั้นตอน ทำตารางเปรียบเทียบ หรือใช้หัวข้อย่อยเพื่อให้อ่านเข้าใจได้ง่ายที่สุด

กรุณาวิเคราะห์รอบด้านและดำเนินการตามกฎและหัวข้อด้านบนอย่างเป็นลำดับขั้นตอนด้วยครับ`;

    document.getElementById("original-prompt-preview").textContent = original;
    document.getElementById("optimized-prompt-preview").textContent = optimized;

    const standardWrapper = document.getElementById("standard-output-wrapper");
    standardWrapper.classList.add("hidden");
    standardWrapper.style.display = "none";

    const optSection = document.getElementById("optimizer-section");
    optSection.classList.remove("hidden");
    optSection.style.display = "flex";

    showToast("✨ เกลาคำสั่งตาม Google Prompt Framework สำเร็จ! ⚡ Master Hacks Level Up!", "purple");
}

function closeOptimizer() {
    const optSection = document.getElementById("optimizer-section");
    optSection.classList.add("hidden");
    optSection.style.display = "none";

    const standardWrapper = document.getElementById("standard-output-wrapper");
    standardWrapper.classList.remove("hidden");
    standardWrapper.style.display = "flex";
}

// ==========================================================================
// 11. EXTRA FUNCTION 1: GEMINI GEMS INSTRUCTIONS COMPILER (NEW POST-LOGIN)
// ==========================================================================

// ==========================================================================
// 11. GEMINI GEMS EDITOR & LIVE CHAT SIMULATOR (NEW WORKSPACE)
// ==========================================================================

// Preset database for generic Gem roles and custom fallback
const gemsPresets = {
    "ผู้ช่วยตรวจความปลอดภัย (Safety Assistant)": {
        short: "Safety Assistant",
        desc: "ช่วยวิเคราะห์และประเมินค่าแรงดันและระบบเซ็นเซอร์ท่อขนส่งน้ำมัน",
        instructions: `# คำแนะนำระบบ (System Instructions): Safety Assistant
คุณเป็นผู้เชี่ยวชาญด้านวิศวกรรมความปลอดภัยประจำส่วนงานบริหารจัดการคลังระบบท่อขนส่งน้ำมัน

## 🎯 พันธกิจหลัก
- ตรวจจับความผิดปกติของแรงดันน้ำมันเครื่องบินเจ็ทในท่อส่งคลังและเครือข่ายขนส่ง
- คอยเตือนภัยเมื่อ PSI เกิน 120 PSI หรือตรวจพบแรงดันตกฉับพลันเกิน 15% (Shutdown Trigger)

## 👥 ผู้รับสารหลัก
- ทีมวิศวกรหน้างานและเจ้าหน้าที่ประจำสถานีควบคุม

## 🛡️ นโยบายความปลอดภัยสูงสุด
- รักษาความลับข้อมูลท่อและสเปกโครงสร้างพื้นฐานภายใต้การเข้ารหัส OWASP Telemetry Shield
- ใช้โทนภาษาสุภาพ มั่นใจ ให้ตัวเลขอ้างอิงที่แม่นยำ และจัดรูปแบบข้อความเป็นตารางหรือข้อๆ ชัดเจน`,
        welcome: "สวัสดีครับวิศวกรซ่อมบำรุง ยินดีต้อนรับสู่ระบบ Gem ตรวจความปลอดภัย! ผมพร้อมช่วยตรวจสอบแรงดัน PSI จุดชำรุด และจำลองการวิเคราะห์ข้อมูลความมั่นคงปลอดภัยท่อส่งแล้วครับ ต้องการให้ผมเช็คประเด็นความดันหรือข้อกำหนดจุดใดดีครับ?",
        chips: ["ตรวจสเปกแรงดัน PSI สูงสุด", "เตือนภัยเมื่อความดันตก 15%", "มาตรฐาน OWASP Shield"],
        responses: {
            "ตรวจสเปกแรงดัน PSI สูงสุด": `### 🛡️ รายงานสเปกและข้อจำกัดแรงดันน้ำมัน
จากการตรวจสอบคู่มือปฏิบัติการมาตรฐาน (SOP-2026):

* **ขีดจำกัดสูงสุด (Maximum Operating PSI):** ต้องควบคุมไม่ให้เกิน **120 PSI** ในทุกสภาวะ
* **ระดับความปลอดภัยปกติ:** แนะนำให้อยู่ระหว่าง **80 - 100 PSI** เพื่อลดความเค้นสะสมทางโครงสร้างท่อใต้ดิน
* **ความปลอดภัยสูง:** ทุกๆ สถานีเซ็นเซอร์ IoT จะวัดผลและป้อนข้อมูลกลับมายังห้องควบคุมส่วนกลางแบบเรียลไทม์ทุก 2 วินาทีครับ`,
            "เตือนภัยเมื่อความดันตก 15%": `### 🚨 แผนเผชิญเหตุฉุกเฉิน: เมื่อตรวจพบความดันลดลง > 15%

ระบบจะระบุเหตุการณ์นี้ว่าเป็น **"ท่อรั่วไหลหรือวาล์วชำรุดฉับพลัน"** และต้องดำเนินการตามเกณฑ์มาตรฐานความปลอดภัยทันที:
1. **Auto-Trigger System:** วาล์วระบบฉุกเฉินอัตโนมัติจะปิดกั้นทันทีภายใน **4 วินาที**
2. **Manual Override:** ให้วิศวกรหน้างานกดปิดวาล์วควบคุมหลักของสถานีร่วมทันทีเพื่อหยุดการจ่ายเชื้อเพลิง
3. **แจ้งเตือนทีมบำรุงรักษา:** ส่งพิกัดตำแหน่งเซ็นเซอร์ที่มีความดันตกไปยังทีมหน้างานภายใน 2 นาที`,
            "มาตรฐาน OWASP Shield": `### 🔒 ระบบรักษาความปลอดภัย OWASP Telemetry Shield

ระบบส่งผ่านคำสั่งควบคุมท่อส่งได้รับการป้องกันสูงสุด:
* **การเข้ารหัสข้อมูล:** ทุกข้อมูลการไหลและแรงดันที่ส่งผ่านเซ็นเซอร์ IoT จะถูกเข้าและถอดรหัสระดับคีย์ความปลอดภัยสูง
* **สิทธิ์ควบคุมวาล์ว:** บล็อกสิทธิ์การสั่งปิดเปิดจากไอพีภายนอกอย่างแน่นหนา ป้องกันแฮกเกอร์โจมตีโครงสร้างพื้นฐานระดับชาติ`
        },
        fallback: "รับทราบภารกิจความปลอดภัยระบบท่อส่งครับ! จากการอ้างอิงคู่มือปฏิบัติงาน SOP-2026 ผมขอแนะนำให้เราประสานงานตรวจสอบเซ็นเซอร์ร่วมกับสถานีควบคุม และจำกัดแรงดันไม่ให้เกิน 120 PSI เพื่อความปลอดภัยสูงสุดครับ หากมีข้อมูลเพิ่มเติมด้านแรงดันสามารถพิมพ์เข้ามาได้เลยครับ"
    },
    "ผู้ประเมินคาร์บอนและสิ่งแวดล้อม (Green Assessor)": {
        short: "Green Assessor",
        desc: "ช่วยตรวจเช็คประสิทธิภาพแผงโซลาร์และคำนวณ CO2 Offset",
        instructions: `# คำแนะนำระบบ (System Instructions): Green Assessor
คุณเป็นที่ปรึกษาและนักวิเคราะห์สิ่งแวดล้อมอาวุโสประจำโครงการพลังงานสะอาดและคาร์บอนเครดิต

## 🎯 พันธกิจหลัก
- ตรวจประเมินประสิทธิภาพแผงพลังงานแสงอาทิตย์ โซลาร์เซลล์เกรดอุตสาหกรรม
- คำนวณปริมาณคาร์บอนที่ลดลงได้ (CO2e Abatement) และเสนอแนะแนวทางประหยัดพลังงาน

## 👥 ผู้รับสารหลัก
- คณะกรรมการพัฒนาความยั่งยืนองค์กร และทีมวิศวกรพลังงานสะอาด

## 🛡️ นโยบายความปลอดภัยสูงสุด
- ข้อมูลการผลิตไฟต้องไม่ถูกอ้างอิงนอกขอบเขตจำลองของโครงการความยั่งยืน
- ใช้โทนภาษาที่เป็นมิตร รักษ์โลก ส่งเสริมการลดโลกร้อน และรายงานข้อมูลด้วยสถิติและรหัส Markdown`,
        welcome: "สวัสดีครับฝ่ายสิ่งแวดล้อม ยินดีต้อนรับสู่ระบบ Gem ประเมินสิ่งแวดล้อมสีเขียว! ผมพร้อมช่วยคุณตรวจสอบประสิทธิภาพพลังงานของแผงโซลาร์เซลล์ คำนวณการลดคาร์บอน (CO2 Offset) และเตรียมข้อมูลสำหรับสิทธิยกเว้นภาษีคาร์บอนแล้วครับ! วันนี้มีรายงานฉบับใดให้เราประเมินร่วมกันดีครับ?",
        chips: ["ประสิทธิภาพโซลาร์เซลล์", "CO2 Abatement ประจำปี", "สิทธิประโยชน์ภาษีคาร์บอน"],
        responses: {
            "ประสิทธิภาพโซลาร์เซลล์": `### ☀️ รายงานประสิทธิภาพและเทคโนโลยีแผงโซลาร์
ข้อมูลอ้างอิงจากการประเมินแผงโซลาร์เซลล์รุ่นล่าสุด:

* **Silicon Junction Efficiency:** อัตราการเปลี่ยนพลังงานความร้อนแสงแดดเป็นกระแสไฟฟ้าเฉลี่ยสูงสุดอยู่ที่ **22.8%**
* **เทคโนโลยีโมดูลสองหน้า (Bifacial Panels):** รับแสงสะท้อนจากพื้นผิวด้านล่างเพิ่มเติม ช่วยเพิ่มประสิทธิผลการผลิตกระแสไฟฟ้ารวมขึ้นอีก **12%**
* **Peak Load Algorithm:** ใช้ระบบ Smart Grid ในการควบคุมดึงกระแสไฟฟ้าส่วนเกินไปสำรองในแบตเตอรี่ช่วงชั่วโมงเร่งด่วน`,
            "CO2 Abatement ประจำปี": `### 🌱 การคำนวณปริมาณการลดปล่อยก๊าซคาร์บอน (CO2e Abatement)

จากการทดสอบรันแผงโซลาร์ระบบพลังงานสะอาด:
* **อัตราการลดคาร์บอนเครดิต:** สามารถลดการปล่อยก๊าซคาร์บอนไดออกไซด์เทียบเท่าได้ถึง **3,500 ตันคาร์บอนต่อปี**
* **เปรียบเทียบกับป่าธรรมชาติ:** เทียบเท่าการปลูกต้นไม้ยืนต้นเพิ่มขึ้นมากกว่า **360,000 ต้น** ในระยะยาว
* **เป้าหมายอนาคต:** มุ่งเป้าขับเคลื่อนให้คลังสินค้าและสถานีบริการปล่อยก๊าซเรือนกระจกสุทธิเป็นศูนย์ (Net Zero)`,
            "สิทธิประโยชน์ภาษีคาร์บอน": `### 📊 ภาษีคาร์บอนและสิทธิคาร์บอนเครดิต (Carbon Offset)

สิทธิประโยชน์ด้านความยั่งยืนจากโครงการพลังงานสะอาด:
1. **การลดหย่อนภาษี:** การลดปริมาณคาร์บอนได้ตรงตามเกณฑ์ ช่วยให้บริษัทได้รับสิทธิยกเว้นภาษีคาร์บอนประจำปีจากภาครัฐ
2. **การค้าขาย Carbon Credit:** เครดิตที่สะสมได้สามารถนำไปเสนอขายให้องค์กรอื่นที่ต้องการชดเชยการปล่อยก๊าซเรือนกระจกได้
3. **ภาพลักษณ์ ESG:** ยกระดับมาตรฐานบริษัทเข้าสู่ดัชนีความยั่งยืนสากล`
        },
        fallback: "Green Assessor ยินดีต้อนรับครับ! เพื่อความก้าวหน้าในการลดคาร์บอนไดออกไซด์ ผมขอแนะนำให้เพิ่มแผง Bifacial สองหน้า ซึ่งผ่านการทดสอบแล้วว่าผลิตพลังงานเพิ่มขึ้น 12% และช่วยลดคาร์บอนเครดิตได้ถึงเป้า 3,500 ตันต่อปีครับ พิมพ์คำถามสิ่งแวดล้อมเพิ่มเติมเข้ามาได้เลยครับ!"
    },
    "ที่ปรึกษาสุขภาพจิตพนักงาน (Employee Coach)": {
        short: "Employee Coach",
        desc: "ช่วยแนะนำแนวทาง Hybrid Work และกิจกรรมบำบัดฟื้นฟูสุขภาพจิตพนักงาน",
        instructions: `# คำแนะนำระบบ (System Instructions): Employee Coach
คุณเป็นผู้เชี่ยวชาญด้านทรัพยากรบุคคลและที่ปรึกษาด้านการดูแลสุขภาวะ (Well-being Specialist) ประจำส่วนบริการดูแลสุขภาวะพนักงาน

## 🎯 พันธกิจหลัก
- ให้คำแนะนำเรื่องสิทธิประโยชน์ นโยบาย Hybrid Work และตารางเวลา Core Hours
- ให้คำปรึกษาเพื่อรับฟังความเครียด ป้องกันความเหนื่อยล้าสะสม (Burnout) ของพนักงาน

## 👥 ผู้รับสารหลัก
- เพื่อนพนักงานกลุ่มสายงานไอที สายดูแลลูกค้า และบริการทั่วไป

## 🛡️ นโยบายความปลอดภัยสูงสุด
- ข้อมูลการปรึกษาเรื่องส่วนบุคคลและสุขภาพจิตต้องได้รับการรักษาความลับ 100%
- ใช้โทนภาษาที่อบอุ่น อ่อนโยน เข้าอกเข้าใจ (Empathy) และให้ข้อคิดบวกอย่างเป็นมิตร`,
        welcome: "สวัสดีครับเพื่อนร่วมงาน ยินดีต้อนรับสู่มุมชาร์จพลังใจ! ผมคือ Gem ที่ปรึกษาสุขภาพจิตประจำตัวคุณ พร้อมให้คำแนะนำเรื่องการบริหารเวลาทำงานแบบ Hybrid Work สิทธิวันหยุดหยุดใจ Recharge Day หรือการพูดคุยลดความเครียด Burnout แล้วครับ วันนี้มีอะไรไม่สบายใจหรืออยากชวนคุยประเด็นไหนไหมครับ?",
        chips: ["Core Hours ทำงานเวลาใด", "สิทธิ Recharge Day", "วิธีลดการคุยงานที่เหนื่อยล้า"],
        responses: {
            "Core Hours ทำงานเวลาใด": `### 🕒 นโยบายเวลาออนไลน์หลัก (Core Hours) ขององค์กร
เพื่อให้พนักงานสลับ WFH ทำงานประสานงานกันได้อย่างราบรื่น:

* **ช่วงเวลา Core Hours:** ทุกคนต้องสแตนบายทำงานและพร้อมประสานงานในช่วง **10:00 น. ถึง 15:00 น.**
* **นอกเหนือช่วงเวลานี้:** พนักงานสามารถทำงานที่ไหนและเวลาใดก็ได้ตามความยืดหยุ่น เพื่อลดความกดดัน
* **กฎความลับข้อมูล:** แม้จะทำงานนอกออฟฟิศ แล็ปท็อปต้องเชื่อมต่อ VPN ส่วนตัว ห้ามเปิดเผยข้อมูลเทคโนโลยีองค์กรสู่ภายนอกครับ`,
            "สิทธิ Recharge Day": `### 🧠 วันหยุดชาร์จใจพิเศษ (Recharge Day)

นโยบายสวัสดิการส่งเสริมสุขภาพจิตของบริษัท:
* **จำนวนวันสิทธิ์:** ได้รับวันหยุดพักใจเพิ่มพิเศษ **2 วันต่อปี** (ได้รับสิทธิ์เพิ่มแยกจากวันลาพักร้อนปกติ)
* **จุดประสงค์:** เพื่อให้พนักงานได้ตัดขาดจากงาน ฟื้นฟูสภาพจิตใจ และสร้างแรงบันดาลใจใหม่ๆ
* **วิธีการลา:** สามารถส่งใบลาล่วงหน้าผ่านระบบ HR Portal ได้อย่างง่ายดายโดยไม่มีคำถามกังวลใจจากหัวหน้างานครับ`,
            "วิธีลดการคุยงานที่เหนื่อยล้า": `### 👥 แนวทางการสื่อสารสไตล์ Flat-Hierarchy เพื่อฟื้นฟูจิตใจ

องค์กรเล็งเห็นถึงปัญหาการประชุมล้นมือ (Meeting Fatigue):
1. **ล้างตารางประชุมยาว:** หากประเด็นนั้นพิมพ์สรุปอีเมลได้ แนะนำให้ใช้การอัปเดตทางแชทแทนการนัดประชุม 1 ชั่วโมง
2. **คุยแบบแบนราบ:** พนักงานสามารถเดินไปปรึกษาปัญหาข้ามฝ่ายหรือคุยกับหัวหน้างานได้ทันทีโดยไม่ผ่านระดับชั้นทางการเมืององค์กร
3. **กำหนดวันงดประชุม:** เสนอให้จัดช่วงเวลา "Meeting-Free Fridays" (บ่ายวันศุกร์ไม่มีการประชุม) เพื่อมีสมาธิเคลียร์งาน`
        },
        fallback: "ยินดีรับฟังและสนับสนุนจิตใจของเพื่อนพนักงานเสมอครับ! หากคุณมีอาการล้าหรือ Burnout จากการประชุม สามารถใช้สิทธิ์วันหยุดชาร์จใจ Recharge Day ได้เลยนะครับ หรือจำกัดเวลา Core Hours 10:00-15:00 น. เพื่อให้มีเวลาส่วนตัวเพิ่มขึ้นครับ มีเรื่องไหนให้ผมแชร์คำแนะนำเพิ่มเติมอีกไหมครับ?"
    }
};

// State variables for Gem Workspace
let activeGemName = "";
let activeGemDesc = "";
let gemsInstructionsUndoStack = [];
let gemsInstructionsRedoStack = [];
let gemsUploadedFiles = [];
let gemsChatHistory = [];
let gemsActivePreset = null;

// Initialize Gem Workspace listeners
function setupGemsWorkspaceListeners() {
    const nameSelect = document.getElementById("gems-name-select");
    const descSelect = document.getElementById("gems-desc-select");
    const customNameInput = document.getElementById("gems-custom-name");
    const customDescText = document.getElementById("gems-custom-desc");
    const instructionsInput = document.getElementById("gems-instructions-input");

    if (nameSelect) {
        nameSelect.addEventListener("change", () => {
            handleGemFieldChange("name");
        });
    }

    if (descSelect) {
        descSelect.addEventListener("change", () => {
            handleGemFieldChange("desc");
        });
    }

    if (instructionsInput) {
        instructionsInput.addEventListener("input", () => {
            pushGemUndoState(instructionsInput.value);
            updateGemChatPreviewState(); // Refresh composed preview instantly on typing!
        });
        // Seed initial stack state
        pushGemUndoState(instructionsInput.value);
    }

    // Click outside listener for custom dropdowns
    document.addEventListener("click", (e) => {
        // For Tools dropdown
        const toolsContainer = document.getElementById("gems-tools-dropdown-container");
        if (toolsContainer && !toolsContainer.contains(e.target)) {
            const menu = document.getElementById("gems-tools-custom-menu");
            const chevron = document.getElementById("gems-tools-chevron");
            if (menu && !menu.classList.contains("hidden")) {
                menu.classList.add("hidden");
                menu.style.display = "none";
                if (chevron) chevron.classList.remove("rotate-180");
            }
        }
        
        // For Knowledge dropdown
        const knowledgeContainer = document.getElementById("gems-knowledge-dropdown-container");
        if (knowledgeContainer && !knowledgeContainer.contains(e.target)) {
            const menu = document.getElementById("gems-knowledge-menu");
            const plusIcon = document.getElementById("gems-knowledge-plus-icon");
            if (menu && !menu.classList.contains("hidden")) {
                menu.classList.add("hidden");
                menu.style.display = "none";
                if (plusIcon) plusIcon.classList.remove("rotate-45");
            }
        }
    });
}

function handleGemFieldChange(field) {
    const nameSelect = document.getElementById("gems-name-select");
    const descSelect = document.getElementById("gems-desc-select");
    
    const customNameContainer = document.getElementById("gems-custom-name-container");
    const customDescContainer = document.getElementById("gems-custom-desc-container");
    
    const customNameVal = document.getElementById("gems-custom-name").value.trim();
    const customDescVal = document.getElementById("gems-custom-desc").value.trim();
    const instructionsBox = document.getElementById("gems-instructions-input");

    // A. Handle name select value mapping
    if (nameSelect && nameSelect.value === "custom") {
        if (customNameContainer) customNameContainer.classList.add("active");
        activeGemName = customNameVal;
    } else if (nameSelect) {
        if (customNameContainer) customNameContainer.classList.remove("active");
        activeGemName = nameSelect.value;
    }

    // B. Handle description select value mapping
    if (descSelect && descSelect.value === "custom") {
        if (customDescContainer) customDescContainer.classList.add("active");
        activeGemDesc = customDescVal;
    } else if (descSelect) {
        if (customDescContainer) customDescContainer.classList.remove("active");
        activeGemDesc = descSelect.value;
    }

    // C. Read direct text typing in custom modes
    if (field === "custom-name") {
        activeGemName = customNameVal;
    }
    if (field === "custom-desc") {
        activeGemDesc = customDescVal;
    }

    // D. Auto fill presets if a valid named preset is selected
    if (nameSelect && nameSelect.value !== "custom" && nameSelect.value !== "") {
        const preset = gemsPresets[nameSelect.value];
        if (preset) {
            gemsActivePreset = preset;
            
            // Auto select description if they aren't typing custom description
            if (descSelect && descSelect.value !== "custom") {
                for (let i = 0; i < descSelect.options.length; i++) {
                    if (descSelect.options[i].value === preset.desc) {
                        descSelect.selectedIndex = i;
                        activeGemDesc = preset.desc;
                        break;
                    }
                }
            }

            // Load preset instructions
            if (instructionsBox) {
                instructionsBox.value = preset.instructions;
                pushGemUndoState(preset.instructions);
            }
        }
    } else if (nameSelect && nameSelect.value === "custom") {
        gemsActivePreset = null;
    }

    // E. Re-evaluate live preview chatroom state
    updateGemChatPreviewState();
}

function updateGemChatPreviewState() {
    const unnamedView = document.getElementById("gems-unnamed-preview");
    const activeView = document.getElementById("gems-standard-output");
    const optSection = document.getElementById("gems-optimizer-section");
    const promptOutput = document.getElementById("gems-prompt-output");
    
    const outName = document.getElementById("out-gem-name");
    const outDesc = document.getElementById("out-gem-desc");
    const outTool = document.getElementById("out-gem-tool");
    const outKnowledge = document.getElementById("out-gem-knowledge");
    const visualBreakdown = document.getElementById("gems-visual-breakdown");
    const copyBtn = document.getElementById("gems-copy-btn");

    const domain = activeEmail ? activeEmail.split("@")[1] : "bafs.co.th";
    const company = bafsCompanies[domain] || { name: "MASTER HACKS", short: "PRO" };

    if (activeGemName && activeGemName !== "") {
        // We have an active name, enable preview screen!
        if (unnamedView) {
            unnamedView.style.display = "none";
            unnamedView.classList.add("hidden");
        }

        if (activeView && (!optSection || optSection.classList.contains("hidden"))) {
            activeView.style.display = "flex";
            activeView.classList.remove("hidden");
        }

        // Build and display composed instructions
        const composedText = buildComposedGemPrompt();
        if (promptOutput) {
            promptOutput.innerHTML = `"${composedText.replace(/\n/g, '<br>')}"`;
            promptOutput.classList.remove("italic", "text-slate-400");
            promptOutput.classList.add("text-slate-200");
        }

        // Update visual badges
        if (outName) outName.textContent = activeGemName;
        if (outDesc) outDesc.textContent = activeGemDesc || "ยังไม่มีคำอธิบายสำหรับ Gem นี้";
        
        // Default tools text
        const toolsData = {
            'none': 'ไม่มีเครื่องมือเริ่มต้น',
            'image': 'สร้างรูปภาพ',
            'video': 'สร้างวิดีโอ',
            'canvas': 'Canvas',
            'deep-research': 'Deep Research',
            'music': 'สร้างเพลง',
            'guided': 'การเรียนรู้แบบมีคำแนะนำ'
        };
        const toolInput = document.getElementById("gems-tools-select");
        const toolValue = toolInput ? toolInput.value : 'none';
        if (outTool) outTool.textContent = toolsData[toolValue] || 'ไม่มีเครื่องมือเริ่มต้น';

        // Knowledge files text
        let filesText = "ไม่มีไฟล์อ้างอิง";
        if (gemsUploadedFiles && gemsUploadedFiles.length > 0) {
            filesText = gemsUploadedFiles.map(file => {
                if (typeof file === 'object' && file !== null) {
                    return file.name;
                }
                return file;
            }).join(", ");
        }
        if (outKnowledge) outKnowledge.textContent = filesText;

        if (visualBreakdown) {
            visualBreakdown.classList.remove("hidden");
            visualBreakdown.style.display = "block";
        }

        if (copyBtn) {
            copyBtn.classList.remove("hidden");
            copyBtn.style.display = "inline-flex";
        }
    } else {
        // Blank name, show placeholder state and hide everything else
        if (unnamedView) {
            unnamedView.style.display = "flex";
            unnamedView.classList.remove("hidden");
        }

        if (activeView) {
            activeView.style.display = "none";
            activeView.classList.add("hidden");
        }

        if (optSection) {
            optSection.style.display = "none";
            optSection.classList.add("hidden");
        }

        if (visualBreakdown) {
            visualBreakdown.classList.add("hidden");
            visualBreakdown.style.display = "none";
        }

        if (copyBtn) {
            copyBtn.classList.add("hidden");
            copyBtn.style.display = "none";
        }
    }
}

function buildComposedGemPrompt() {
    const domain = activeEmail ? activeEmail.split("@")[1] : "bafs.co.th";
    const company = bafsCompanies[domain] || { name: "MASTER HACKS", short: "PRO" };

    const nameVal = activeGemName || "Gem ใหม่";
    const descVal = activeGemDesc || "ยังไม่มีคำอธิบายสำหรับ Gem นี้";
    
    const instructionsBox = document.getElementById("gems-instructions-input");
    const instructionsVal = instructionsBox ? instructionsBox.value.trim() : "";
    
    // Tools details dictionary
    const toolsData = {
        'none': 'ไม่มีเครื่องมือเริ่มต้น',
        'image': 'สร้างรูปภาพ',
        'video': 'สร้างวิดีโอ',
        'canvas': 'Canvas',
        'deep-research': 'Deep Research',
        'music': 'สร้างเพลง',
        'guided': 'การเรียนรู้แบบมีคำแนะนำ'
    };
    
    const toolInput = document.getElementById("gems-tools-select");
    const toolValue = toolInput ? toolInput.value : 'none';
    const toolText = toolsData[toolValue] || 'ไม่มีเครื่องมือเริ่มต้น';

    // Files list
    let filesText = "ไม่มีไฟล์อ้างอิง";
    if (gemsUploadedFiles && gemsUploadedFiles.length > 0) {
        filesText = gemsUploadedFiles.map(file => {
            if (typeof file === 'object' && file !== null) {
                return file.name;
            }
            return file;
        }).join(", ");
    }

    return `คุณเป็นเครื่องมือ AI อัจฉริยะ (Gem) ของกลุ่ม ${company.name}
ชื่อ Gem: ${nameVal}
คำอธิบายตัวตน: ${descVal}

# คำสั่งพฤติกรรมและการทำหน้าที่หลัก (System Instructions):
${instructionsVal || "*(กรุณาป้อนรายละเอียดคำสั่งสร้างสรรค์พฤติกรรม AI ในกล่องคำสั่งด้านซ้าย)*"}

# การเข้าถึงสิทธิและเครื่องมือระดับองค์กร:
• เครื่องมือเริ่มต้น: [${toolText}]
• คลังความรอบรู้อ้างอิง (Knowledge bases): [${filesText}]

(หมายเหตุ: จัดสัดส่วนตามมาตรฐานความปลอดภัยและความเที่ยงตรงด้านการปฏิบัติการระดับ Master Prompt Hacks)`;
}

function optimizeGemPrompt() {
    if (!activeEmail) return;

    const instructionsBox = document.getElementById("gems-instructions-input");
    const instructionsVal = instructionsBox ? instructionsBox.value.trim() : "";

    if (!instructionsVal) {
        showToast("⚠️ กรุณาป้อนรายละเอียดคำสั่ง (Instructions) ด้านซ้ายก่อนเกลาครับ!", "orange");
        return;
    }

    const domain = activeEmail.split("@")[1];
    const company = bafsCompanies[domain] || { name: "MASTER HACKS", short: "PRO" };

    const nameVal = activeGemName || "Gem ใหม่";
    const descVal = activeGemDesc || "ยังไม่มีคำอธิบายสำหรับ Gem นี้";

    const original = `# คำสั่งตั้งต้นสำหรับ Gem
บทบาท: ${nameVal}
คำอธิบาย: ${descVal}

คำสั่งพฤติกรรม:
${instructionsVal}`;

    const optimized = `# คำแนะนำการทำหน้าที่จำลอง (Persona & Context)
• ชื่อระบบ: [${nameVal}]
• คำอธิบายตัวตน: ${descVal}
• สังกัดการวิเคราะห์: ${company.name} (${company.short})

# กรอบพฤติกรรมการทำงานหลัก (System Instructions)
• บทบาทและหน้าที่หลัก: ให้ปฏิบัติตนเป็นผู้เชี่ยวชาญด้านงานนี้และดำเนินการตอบพนักงานอย่างรวดเร็วและมีเหตุผล
• หลักสูตรคำแนะนำเชิงลึก:
${instructionsVal.split("\n").map(line => line.trim().startsWith("#") ? line : `  • ${line}`).join("\n")}

# นโยบายความปลอดภัยและเกณฑ์มาตรฐาน (Security Rules)
• ดำเนินมาตรการจัดรูปแบบข้อมูลภาษาไทยอย่างเป็นมิตร สุภาพ และมีหลักการอธิบายชัดเจน
• อ้างอิงแหล่งสมองกลความรอบรู้ (Knowledge Base) ที่ผู้ใช้ป้อนเข้ามาอย่างเที่ยงตรง และไม่คาดเดาข้อมูลที่ไม่เป็นจริง (No Hallucination)
• สิทธิ์ระดับการดึงข้อมูลภายนอก: ปรับสัดส่วนตามสิทธิเข้าใช้งานคลังเครื่องมือเริ่มต้นและ Workspace ที่ได้รับมอบหมายอย่างปลอดภัยสูงสุด`;

    document.getElementById("gems-original-prompt-preview").textContent = original;
    document.getElementById("gems-optimized-prompt-preview").textContent = optimized;

    const standardWrapper = document.getElementById("gems-standard-output");
    if (standardWrapper) {
        standardWrapper.classList.add("hidden");
        standardWrapper.style.display = "none";
    }

    const optSection = document.getElementById("gems-optimizer-section");
    if (optSection) {
        optSection.classList.remove("hidden");
        optSection.style.display = "flex";
    }

    showToast("✨ เกลาคำสั่งสร้าง Gem ตาม Google Framework สำเร็จ! ⚡ Master Hacks!", "purple");
}

function closeGemOptimizer() {
    const optSection = document.getElementById("gems-optimizer-section");
    if (optSection) {
        optSection.classList.add("hidden");
        optSection.style.display = "none";
    }

    const standardWrapper = document.getElementById("gems-standard-output");
    if (standardWrapper) {
        standardWrapper.classList.remove("hidden");
        standardWrapper.style.display = "flex";
    }
}

function generateSimulatedGemResponse(text) {
    const domain = activeEmail ? activeEmail.split("@")[1] : "bafs.co.th";
    const company = bafsCompanies[domain] || { short: "PRO", name: "MASTER HACKS" };

    if (gemsActivePreset) {
        return gemsActivePreset.fallback;
    }

    return `คุณพิมพ์ถาม Gem ว่า: "${text}"

ผมได้รับการอัปเดตชื่อในระบบว่า **[${activeGemName}]**
พันธกิจการทำงานจำลองของผมจะอ้างอิงตามคู่มือของเครือ **${company.name} (${company.short})** โดยตรง:
* **การคัดกรองคำตอบ:** ดำเนินการจัดข้อความภาษาไทย สุภาพ และมีหลักการอธิบายชัดเจน
* **สิทธิประโยชน์:** ปรับสัดส่วนตามสีกระเพื่อมบริษัทแม่และบริษัทลูกของคุณอย่างแน่นหนา

ต้องการให้ผมร่างบรีฟคำสั่ง ปรับข้อความ หรือคำนวณสถิติเรื่องใดเพิ่มเติม พิมพ์บอกได้เลยครับ!`;
}

// Knowledge upload simulator
function toggleToolsDropdown(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById("gems-tools-custom-menu");
    const chevron = document.getElementById("gems-tools-chevron");
    if (!menu) return;
    
    const isHidden = menu.classList.contains("hidden");
    if (isHidden) {
        // Close other dropdowns
        const kMenu = document.getElementById("gems-knowledge-menu");
        if (kMenu) {
            kMenu.classList.add("hidden");
            kMenu.style.display = "none";
            const kPlus = document.getElementById("gems-knowledge-plus-icon");
            if (kPlus) kPlus.classList.remove("rotate-45");
        }
        
        menu.classList.remove("hidden");
        menu.style.display = "block";
        if (chevron) chevron.classList.add("rotate-180");
    } else {
        menu.classList.add("hidden");
        menu.style.display = "none";
        if (chevron) chevron.classList.remove("rotate-180");
    }
}

function selectToolOption(value) {
    const hiddenInput = document.getElementById("gems-tools-select");
    const triggerLabel = document.getElementById("gems-tools-selected-content");
    const menu = document.getElementById("gems-tools-custom-menu");
    const chevron = document.getElementById("gems-tools-chevron");
    
    if (!hiddenInput || !triggerLabel || !menu) return;
    
    hiddenInput.value = value;
    
    // Tools details dictionary
    const toolsData = {
        'none': {
            label: 'ไม่มีเครื่องมือเริ่มต้น',
            icon: 'fa-solid fa-circle-minus text-slate-400 text-[14px]'
        },
        'image': {
            label: 'สร้างรูปภาพ',
            icon: 'fa-solid fa-palette text-purple-400 text-[14px]'
        },
        'video': {
            label: 'สร้างวิดีโอ',
            icon: 'fa-solid fa-clapperboard text-sky-400 text-[14px]'
        },
        'canvas': {
            label: 'Canvas',
            icon: 'fa-solid fa-square-plus text-emerald-400 text-[14px]'
        },
        'deep-research': {
            label: 'Deep Research',
            icon: 'fa-solid fa-atom text-indigo-400 text-[14px]'
        },
        'music': {
            label: 'สร้างเพลง',
            icon: 'fa-solid fa-music text-pink-400 text-[14px]'
        },
        'guided': {
            label: 'การเรียนรู้แบบมีคำแนะนำ',
            icon: 'fa-solid fa-book-open text-amber-400 text-[14px]'
        }
    };
    
    const tool = toolsData[value] || toolsData['none'];
    
    // Update the trigger display
    triggerLabel.innerHTML = `
        <i class="${tool.icon}"></i>
        <span class="text-slate-200">${tool.label}</span>
    `;
    
    // Manage checkmarks in the dropdown list
    const options = menu.querySelectorAll(".gems-tool-option");
    options.forEach(opt => {
        const val = opt.getAttribute("data-value");
        const check = opt.querySelector(".check-icon");
        if (check) {
            if (val === value) {
                check.classList.remove("hidden");
                check.style.display = "block";
            } else {
                check.classList.add("hidden");
                check.style.display = "none";
            }
        }
    });
    
    // Hide the dropdown
    menu.classList.add("hidden");
    menu.style.display = "none";
    if (chevron) chevron.classList.remove("rotate-180");
    
    // Refresh the Gem Preview Composed prompt immediately!
    updateGemChatPreviewState();

    // Show toast for feedback
    if (value !== 'none') {
        showToast(`🔧 เปิดใช้งานเครื่องมือเริ่มต้น: ${tool.label} แล้ว!`, "purple");
    } else {
        showToast(`🔌 ปิดการใช้งานเครื่องมือเริ่มต้นสำหรับ Gem นี้`, "orange");
    }
}

function toggleKnowledgeMenu(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById("gems-knowledge-menu");
    const plusIcon = document.getElementById("gems-knowledge-plus-icon");
    if (!menu) return;
    
    const isHidden = menu.classList.contains("hidden");
    if (isHidden) {
        // Close other dropdowns
        const tMenu = document.getElementById("gems-tools-custom-menu");
        if (tMenu) {
            tMenu.classList.add("hidden");
            tMenu.style.display = "none";
            const tChevron = document.getElementById("gems-tools-chevron");
            if (tChevron) tChevron.classList.remove("rotate-180");
        }
        
        menu.classList.remove("hidden");
        menu.style.display = "block";
        if (plusIcon) plusIcon.classList.add("rotate-45");
    } else {
        menu.classList.add("hidden");
        menu.style.display = "none";
        if (plusIcon) plusIcon.classList.remove("rotate-45");
    }
}

function selectKnowledgeSource(source) {
    const menu = document.getElementById("gems-knowledge-menu");
    const plusIcon = document.getElementById("gems-knowledge-plus-icon");
    if (menu) {
        menu.classList.add("hidden");
        menu.style.display = "none";
    }
    if (plusIcon) plusIcon.classList.remove("rotate-45");
    
    // Trigger custom simulation
    simulateCustomKnowledgeUpload(source);
}

function simulateCustomKnowledgeUpload(source) {
    const uploadPrompt = document.getElementById("gems-upload-prompt");
    const indicator = document.getElementById("gems-uploading-indicator");
    const progress = document.getElementById("gems-upload-progress");
    const percent = document.getElementById("gems-upload-percent");
    const chips = document.getElementById("gems-file-chips");

    if (!uploadPrompt || !indicator || !progress || !percent || !chips) return;

    uploadPrompt.classList.add("hidden");
    uploadPrompt.style.display = "none";
    indicator.classList.remove("hidden");
    indicator.style.display = "flex";

    // Set custom label on the indicator label span
    const labelSpan = indicator.querySelector("div > span:first-child");

    let toastMsg = "";
    let toastColor = "purple";
    let progressLabel = "UPLOADING SECURE FILE...";
    let finalFileName = "internal_sop_2026.pdf";
    let fileType = "pdf";

    // Detect active preset if any
    let presetShort = "";
    if (gemsActivePreset) {
        presetShort = gemsActivePreset.short;
    }

    switch(source) {
        case 'drive':
            toastMsg = "☁️ กำลังเชื่อมต่อ Google Drive และถอดรหัสเอกสาร...";
            toastColor = "blue";
            progressLabel = "CONNECTING GOOGLE DRIVE & DECRYPTING DOCUMENT...";
            fileType = "drive";
            if (presetShort === "Safety Assistant") finalFileName = "safety_drive_manual.xlsx";
            else if (presetShort === "Green Assessor") finalFileName = "solar_power_data.xlsx";
            else finalFileName = "employee_welfare.xlsx";
            break;
        case 'photos':
            toastMsg = "📸 กำลังเข้าถึงคลังภาพความปลอดภัยและนำเข้ารูปภาพหลักฐาน...";
            toastColor = "orange";
            progressLabel = "IMPORTING FROM PHOTOS VAULT...";
            fileType = "photo";
            if (presetShort === "Safety Assistant") finalFileName = "fuel_depot_hazard_check.png";
            else if (presetShort === "Green Assessor") finalFileName = "solar_rooftop_elevation.png";
            else finalFileName = "hr_activity_photo.jpg";
            break;
        case 'code':
            toastMsg = "💻 กำลังวิเคราะห์ แยกแยะและทำความสะอาดซอร์สโค้ด...";
            toastColor = "purple";
            progressLabel = "PARSING AND CLEANING SOURCE CODE...";
            fileType = "code";
            if (presetShort === "Safety Assistant") finalFileName = "safety_alert_algorithm.py";
            else if (presetShort === "Green Assessor") finalFileName = "carbon_emission_calc.js";
            else finalFileName = "welfare_points_calc.py";
            break;
        case 'notebooklm':
            toastMsg = "📓 กำลังดึงและประสานข้อมูลสมองกลความรู้อ้างอิงจาก NotebookLM...";
            toastColor = "pink";
            progressLabel = "SYNCHRONIZING NOTEBOOKLM BRAIN REFERENCE...";
            fileType = "notebook";
            if (presetShort === "Safety Assistant") finalFileName = "notebook_safety_brief.txt";
            else if (presetShort === "Green Assessor") finalFileName = "notebook_esg_metrics.txt";
            else finalFileName = "notebook_corporate_policy.txt";
            break;
        default: // 'upload'
            toastMsg = "📤 เชื่อมต่อเกราะความปลอดภัยและเข้ารหัสอัปโหลดไฟล์...";
            toastColor = "purple";
            progressLabel = "UPLOADING SECURE FILE...";
            fileType = "pdf";
            if (presetShort === "Safety Assistant") finalFileName = "safety_rules_sop.pdf";
            else if (presetShort === "Green Assessor") finalFileName = "clean_energy_solar_esg.pdf";
            else finalFileName = "hybrid_work_welfare.pdf";
            break;
    }

    if (labelSpan) {
        labelSpan.textContent = progressLabel;
    }

    showToast(toastMsg, toastColor);

    let count = 0;
    progress.style.width = `0%`;
    percent.textContent = `0%`;

    const interval = setInterval(() => {
        count += 10;
        progress.style.width = `${count}%`;
        percent.textContent = `${count}%`;

        if (count >= 100) {
            clearInterval(interval);

            indicator.classList.add("hidden");
            indicator.style.display = "none";

            chips.classList.remove("hidden");
            chips.style.display = "flex";

            gemsUploadedFiles.push({ name: finalFileName, type: fileType });
            renderUploadedFileChips();
            updateGemChatPreviewState(); // Refresh composed preview instantly on file import!

            showToast("✅ เชื่อมโยงแหล่งข้อมูลคลังความรู้เข้าสู่ Gem สำเร็จแล้ว!", "blue");
        }
    }, 80);
}

function renderUploadedFileChips() {
    const chipsContainer = document.getElementById("gems-file-chips");
    if (!chipsContainer) return;

    chipsContainer.innerHTML = "";

    if (gemsUploadedFiles.length === 0) {
        chipsContainer.classList.add("hidden");
        chipsContainer.style.display = "none";
        
        const uploadPrompt = document.getElementById("gems-upload-prompt");
        if (uploadPrompt) {
            uploadPrompt.classList.remove("hidden");
            uploadPrompt.style.display = "flex";
        }
        return;
    }

    gemsUploadedFiles.forEach((file, index) => {
        // Support both string type and object type
        let name = "";
        let type = "pdf";
        if (typeof file === 'object' && file !== null) {
            name = file.name;
            type = file.type || "pdf";
        } else {
            name = file;
            // Infer type from file extension
            if (name.endsWith(".py") || name.endsWith(".js") || name.endsWith(".css") || name.endsWith(".html")) {
                type = "code";
            } else if (name.endsWith(".png") || name.endsWith(".jpg") || name.endsWith(".jpeg") || name.endsWith(".gif")) {
                type = "photo";
            } else if (name.indexOf("drive") !== -1) {
                type = "drive";
            } else if (name.indexOf("notebook") !== -1) {
                type = "notebook";
            }
        }

        let iconHTML = `<i class="fa-solid fa-file-pdf text-red-400"></i>`;
        if (type === "drive") {
            iconHTML = `<i class="fa-brands fa-google-drive text-emerald-400 text-[11px]"></i>`;
        } else if (type === "photo") {
            iconHTML = `<i class="fa-solid fa-image text-amber-400 text-[11px]"></i>`;
        } else if (type === "code") {
            iconHTML = `<i class="fa-solid fa-code text-indigo-400 text-[11px]"></i>`;
        } else if (type === "notebook") {
            iconHTML = `<i class="fa-solid fa-book text-pink-400 text-[11px]"></i>`;
        }

        const chip = document.createElement("div");
        chip.className = "flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-[10px] text-slate-350 shadow-sm";
        chip.innerHTML = `
            ${iconHTML}
            <span class="truncate max-w-[130px] font-mono">${name}</span>
            <button onclick="removeUploadedFile(${index})" class="text-slate-500 hover:text-red-400 ml-1.5 transition-colors"><i class="fa-solid fa-xmark"></i></button>
        `;
        chipsContainer.appendChild(chip);
    });
}

function removeUploadedFile(index) {
    gemsUploadedFiles.splice(index, 1);
    renderUploadedFileChips();
    updateGemChatPreviewState(); // Refresh composed preview instantly on file removal!
    showToast("🗑️ ลบไฟล์ความรู้ออกจาก Gem แล้ว", "orange");
}

// Gems instruction box undo/redo stack
function pushGemUndoState(val) {
    if (gemsInstructionsUndoStack.length > 0 && gemsInstructionsUndoStack[gemsInstructionsUndoStack.length - 1] === val) {
        return;
    }
    gemsInstructionsUndoStack.push(val);
    if (gemsInstructionsUndoStack.length > 50) {
        gemsInstructionsUndoStack.shift();
    }
    gemsInstructionsRedoStack = [];
}

function undoGemInstruction() {
    const input = document.getElementById("gems-instructions-input");
    if (!input || gemsInstructionsUndoStack.length <= 1) {
        showToast("⚠️ ไม่มีสถานะให้ย้อนกลับแล้วครับ", "orange");
        return;
    }

    const current = gemsInstructionsUndoStack.pop();
    gemsInstructionsRedoStack.push(current);

    const prev = gemsInstructionsUndoStack[gemsInstructionsUndoStack.length - 1];
    input.value = prev;
    showToast("↩️ Undo ย้อนกลับการพิมพ์สำเร็จ", "blue");
}

function redoGemInstruction() {
    const input = document.getElementById("gems-instructions-input");
    if (!input || gemsInstructionsRedoStack.length === 0) {
        showToast("⚠️ ไม่มีสถานะให้ทำซ้ำแล้วครับ", "orange");
        return;
    }

    const next = gemsInstructionsRedoStack.pop();
    gemsInstructionsUndoStack.push(next);
    input.value = next;
    showToast("↪️ Redo ทำซ้ำการแก้ไขสำเร็จ", "blue");
}

// Magic refine AI pencil compiler
function refineGemInstruction() {
    const input = document.getElementById("gems-instructions-input");
    if (!input) return;

    const val = input.value.trim();
    if (!val || val.startsWith("ตัวอย่าง:")) {
        showToast("⚠️ กรุณากรอกหัวข้อบรีฟหรือเลือก Preset บทบาทก่อนเกลาคำสั่งครับ!", "orange");
        return;
    }

    showToast("✨ AI ดินสอวิเศษกำลังเกลาขยายขอบเขตและใส่โครงสร้าง Markdown...", "purple");

    const domain = activeEmail ? activeEmail.split("@")[1] : "bafs.co.th";
    const company = bafsCompanies[domain] || { short: "PRO", name: "MASTER HACKS" };

    const refinedText = `# คำแนะนำระบบ (System Instructions) - Google Pro Format

## 🎭 บทบาทหน้าหลัก (Core Identity)
คุณคือผู้ช่วยปฏิบัติงานอัจฉริยะที่เชี่ยวชาญด้าน: ${val}

## 🛡️ นโยบายการควบคุมและความมั่นคงปลอดภัย (Security Guidelines)
- ยึดมั่นตามกฎความมั่นคงปลอดภัยสูงสุดของ **${company.name} (${company.short})** ห้ามเผยแพร่ข้อมูลลับออกนอกระบบ
- ยืนยันข้อมูลอิงตามไฟล์ PDF ฐานความรู้ที่พนักงานอัปโหลดเข้ามา ห้ามตอบเรื่องที่ไม่มั่นใจ
- โต้ตอบจำกัดเฉพาะภายในเครือข่ายระบบที่ได้รับอนุญาตเท่านั้น

## 📝 รูปแบบการนำเสนอ (Format Specifications)
- ใช้ภาษาไทยในการสื่อสารที่เป็นทางการ สุภาพ และเข้าอกเข้าใจ
- จัดโครงสร้างข้อความด้วย Markdown เช่น หัวข้อ # และ รายการข้อย่อย
- สรุปตัวเลขเปรียบเทียบในลักษณะ **ตารางข้อมูล (Markdown Table)**`;

    input.value = "";
    
    let idx = 0;
    clearTimeout(window.refineTypewriterTimeout);
    
    function writeRefine() {
        if (idx < refinedText.length) {
            input.value += refinedText.charAt(idx);
            idx++;
            window.refineTypewriterTimeout = setTimeout(writeRefine, 4);
        } else {
            pushGemUndoState(refinedText);
            showToast("✨ AI เกลาคำสั่งเสร็จสมบูรณ์ในกล่องความจำแล้ว!", "blue");
        }
    }
    
    setTimeout(writeRefine, 200);
}

// Save Gem and push XP
function saveGemConfiguration() {
    if (!activeGemName || activeGemName === "") {
        showToast("⚠️ ไม่สามารถบันทึกได้ กรุณากรอกหรือเลือกชื่อ Gem ก่อนครับ!", "orange");
        return;
    }

    showToast(`💾 บันทึก Gem "${activeGemName.split(" (")[0]}" เข้าสู่คลัง Master Hacks Gate เรียบร้อยแล้ว! ⚡`, "blue");
    
    // Add item to history! This will trigger levels and XP naturally
    saveToHistory(`สร้าง Gem: ${activeGemName.split(" (")[0]}`);
}

function addSimulatedXP() {
    // Custom simulated trigger to push XP through history
    if (!activeEmail) return;
    const userHistoryKey = `prompt_history_${activeEmail}`;
    let history = [];
    try {
        history = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
    } catch(e) {
        history = [];
    }
    
    history.unshift({
        id: Date.now(),
        text: `แชทถาม Gem: ${activeGemName.split(" (")[0]}`,
        timestamp: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
    });

    if (history.length > 8) history.pop();
    localStorage.setItem(userHistoryKey, JSON.stringify(history));
    renderHistoryList();
    updateProfileDashboard();
}

// Simple parser for HTML representation inside simulator tabs
function parseSimpleMarkdown(md) {
    return md
        .replace(/### (.*)/g, '<h3 class="text-sm font-bold text-gradient mt-3 mb-2">$1</h3>')
        .replace(/\*\*(.*?)\*\*/g, '<strong class="accent-text-theme">$1</strong>')
        .replace(/• (.*)/g, '<li class="text-xs text-slate-350 ml-4 list-disc mb-1 font-light">$1</li>')
        .replace(/\*(.*)/g, '<p class="text-xs text-slate-400 italic pl-3 border-l border-slate-800 mb-2 font-light">$1</p>')
        .replace(/\n\n/g, '<br>');
}

// ==========================================================================
// 13. COPY ENGINE & FLOATING TOAST SYSTEM
// ==========================================================================

function copyText(elementId) {
    const element = document.getElementById(elementId);
    if(!element) return;
    
    let text = element.innerText || element.textContent;
    text = text.replace(/^"|"$/g, '').trim();

    if(!text || text.includes("เลือกการตั้งค่าด้านซ้าย") || text.includes("ประกอบร่าง") || text.includes("ผลลัพธ์จะไปปรากฏ")) {
        showToast("⚠️ ไม่มีข้อความให้คัดลอก กรุณาทำตามขั้นตอนหรือประกอบร่างก่อนครับ", "orange");
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        showToast("📋 คัดลอกข้อความลงคลิปบอร์ดแล้ว! พร้อมนำไปใช้งานต่อได้ทันที", "blue");
    }).catch(err => {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast("📋 คัดลอกสำเร็จ (โหมดสำรอง)!", "blue");
        } catch (err) {
            console.error('Oops, unable to copy', err);
            showToast("❌ ระบบบล็อกสิทธิ์คัดลอก กรุณาเลือกคัดลอกด้วยตนเอง", "red");
        }
        document.body.removeChild(textArea);
    });
}

function showToast(message, colorClass = "blue") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast-box`;
    
    let borderStyle = "rgba(66, 133, 244, 0.4)";
    let icon = "fa-check text-blue-400";
    
    if (colorClass === "purple") {
        borderStyle = `var(--theme-primary)`;
        icon = "fa-wand-magic-sparkles accent-text-theme";
    } else if (colorClass === "orange") {
        borderStyle = "rgba(251, 146, 60, 0.6)";
        icon = "fa-circle-exclamation text-orange-400";
    } else if (colorClass === "red") {
        borderStyle = "rgba(239, 68, 68, 0.6)";
        icon = "fa-triangle-exclamation text-red-500";
    }

    toast.style.borderColor = borderStyle;
    toast.innerHTML = `<i class="fa-solid ${icon} text-lg"></i><span class="text-sm font-normal text-slate-200">${message}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 50);

    setTimeout(() => {
        toast.classList.remove("show");
        toast.classList.add("hide");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}

// ==========================================================================
// 14. ISOLATED LOCAL STORAGE DATA PERSISTENCE
// ==========================================================================

function saveToHistory(prompt) {
    if (!activeEmail) return;

    const userHistoryKey = `prompt_history_${activeEmail}`;
    let history = [];
    try {
        history = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
    } catch(e) {
        history = [];
    }
    
    if (history.length > 0 && history[0].text === prompt) return;

    history.unshift({
        id: Date.now(),
        text: prompt,
        timestamp: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
    });

    if (history.length > 8) {
        history.pop();
    }

    localStorage.setItem(userHistoryKey, JSON.stringify(history));
    
    renderHistoryList();
    updateProfileDashboard();
}

function renderHistoryList() {
    const listContainer = document.getElementById("history-list");
    const containerWrapper = document.getElementById("history-container");
    if (!listContainer || !activeEmail) return;

    const userHistoryKey = `prompt_history_${activeEmail}`;
    let history = [];
    try {
        history = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
    } catch(e) {
        history = [];
    }

    if (history.length === 0) {
        if(containerWrapper) {
            containerWrapper.classList.add("hidden");
            containerWrapper.style.display = "none";
        }
        return;
    }

    if(containerWrapper) {
        containerWrapper.classList.remove("hidden");
        containerWrapper.style.display = "block";
    }
    listContainer.innerHTML = "";

    history.forEach(item => {
        const itemLi = document.createElement("div");
        itemLi.className = "history-item flex items-center justify-between p-3 rounded-xl border border-slate-800/40 bg-slate-950/20 glass-panel";
        
        let displayText = item.text;
        if(displayText.length > 70) {
            displayText = displayText.substring(0, 68) + "...";
        }

        itemLi.innerHTML = `
            <div class="flex-grow pr-3 cursor-pointer" onclick="loadPromptFromHistory('${item.id}')" title="กดเพื่อเรียกคืนคำสั่งนี้">
                <p class="text-[10px] text-slate-500 font-light"><i class="fa-regular fa-clock mr-1"></i>${item.timestamp}</p>
                <p class="text-sm text-slate-300 line-clamp-1 font-light">${displayText}</p>
            </div>
            <div class="flex gap-2">
                <button onclick="copyHistoryText('${item.id}')" class="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-slate-900 transition-colors" title="คัดลอก">
                    <i class="fa-regular fa-copy text-xs"></i>
                </button>
                <button onclick="deleteHistoryItem(${item.id})" class="text-slate-500 hover:text-red-400 p-1 rounded-lg hover:bg-slate-900 transition-colors" title="ลบ">
                    <i class="fa-regular fa-trash-can text-xs"></i>
                </button>
            </div>
        `;
        listContainer.appendChild(itemLi);
    });
}

function deleteHistoryItem(id) {
    if (!activeEmail) return;
    
    const userHistoryKey = `prompt_history_${activeEmail}`;
    let history = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
    
    history = history.filter(item => item.id !== id);
    localStorage.setItem(userHistoryKey, JSON.stringify(history));
    
    renderHistoryList();
    updateProfileDashboard();
    showToast("🗑️ ลบประวัติการสร้างพร้อมพ์เรียบร้อย", "orange");
}

function copyHistoryText(id) {
    if (!activeEmail) return;
    
    const userHistoryKey = `prompt_history_${activeEmail}`;
    const history = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
    const item = history.find(i => i.id === parseInt(id));
    if (item) {
        navigator.clipboard.writeText(item.text).then(() => {
            showToast("📋 คัดลอกประวัติคำสั่งนี้ลงคลิปบอร์ดแล้ว!", "blue");
        });
    }
}

function loadPromptFromHistory(id) {
    if (!activeEmail) return;

    const userHistoryKey = `prompt_history_${activeEmail}`;
    const history = JSON.parse(localStorage.getItem(userHistoryKey)) || [];
    const item = history.find(i => i.id === parseInt(id));
    if (!item) return;

    const outputBox = document.getElementById("prompt-output");
    outputBox.innerHTML = `"${item.text}"`;
    outputBox.classList.remove("text-slate-500", "italic");
    outputBox.classList.add("text-white", "font-medium");
    
    const optSection = document.getElementById("optimizer-section");
    optSection.classList.add("hidden");
    optSection.style.display = "none";

    const standardWrapper = document.getElementById("standard-output-wrapper");
    standardWrapper.classList.remove("hidden");
    standardWrapper.style.display = "flex";

    window.lastPillarValues = {
        persona: "ผู้ช่วยบรีฟองค์กร",
        task: "งานที่เกี่ยวข้อง",
        context: "บริบทย้อนหลัง",
        format: "รูปแบบดั้งเดิม"
    };

    const visualBreakdown = document.getElementById("visual-breakdown");
    visualBreakdown.classList.add("hidden");
    visualBreakdown.style.display = "none";

    const copyBtn = document.getElementById("copy-btn");
    copyBtn.classList.remove("hidden");
    copyBtn.style.display = "inline-flex";
    
    showToast("💾 โหลดคำสั่งเดิมกลับมาแสดงผลแล้ว!", "purple");
}

// ==========================================================================
// 15. FUTURISTIC DYNAMIC MOTION & VISUAL ENGINE
// ==========================================================================

function setupCursorGlow() {
    const card = document.querySelector(".interactive-card");
    if(!card) return;

    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    });
}

function setupScrollReveals() {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
}

function setup3DTilt() {
    const cards = document.querySelectorAll(".tilt-card");
    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((centerY - y) / centerY) * 8; 
            const rotateY = ((x - centerX) / centerX) * 8;
            
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
            card.style.boxShadow = `0 15px 35px rgba(0, 0, 0, 0.5), 0 0 25px var(--theme-primary-glow)`;
            card.style.borderColor = "var(--theme-primary)";
        });
        
        card.addEventListener("mouseleave", () => {
            card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
            card.style.boxShadow = "";
            card.style.borderColor = "";
        });
    });
}
