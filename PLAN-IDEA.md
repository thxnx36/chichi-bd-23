# 🎂 Birthday Surprise Web App — แผนและไอเดีย (ยังไม่ลงมือทำ)

> โฟลว์ทั้งหมด + ไอเดียวิธีทำ + สิ่งที่ต้องเตรียม ก่อนลงมือเขียนโค้ดจริง

---

## 1. โฟลว์หน้าจอทั้งหมด (User Flow)

```
[เปิดเว็บ]
    ↓
① หน้าแรก: GIF ประตู/กล่องของขวัญ (ขยับดุ้กดิ้ก) → กดเพื่อเปิด
    ↓
② หน้า "Who's there?": GIF + ปุ่มเลือกคำตอบ
    - "P'phoy's girlfriend"
    - "Phoy's lover"
    ↓ (กดเลือกอันใดอันหนึ่ง)
③ ลำดับข้อความ 5 ชุด: แสดงข้อความทีละชุด → fade in/out ไปเรื่อยๆ
    ↓ (จบชุดที่ 5)
④ การ์ดอวยพรน่ารักๆ
    ↓
⑤ คลิปสั้นๆ (จบ)
```

---

## 2. เทคโนโลยีที่แนะนำ

| หัวข้อ | แนะนำ | เหตุผล |
|--------|--------|--------|
| **Framework** | **Next.js** | Deploy ขึ้น Vercel ได้ทันที (one-click), รองรับ static export ถ้าต้องการแค่ frontend ล้วน |
| **Motion** | **Framer Motion** | ทำ transition / fade / stagger สวย ลูกเล่นเยอะ ใช้กับ React ได้ดีมาก |
| **Fonts** | Google Fonts (ตามที่ให้มา) | ใส่ใน `_document` หรือ `layout` + CSS variables |
| **Style** | Tailwind CSS (ถ้าต้องการ) หรือ CSS Modules | ทำสีชมพู-ฟ้า-ขาว-ครีม + ขอบมน + opacity ง่าย |

**ทางเลือก:** ถ้าไม่อยากใช้ Next อาจใช้ **Vite + React** แล้ว deploy เป็น static site ขึ้น Vercel ก็ได้ (โฟลว์ไม่ซับซ้อน ไม่จำเป็นต้องมี API)

---

## 3. แบ่งหน้าจอ / Components (คร่าวๆ)

- **Screen 1 — Cover:**  
  GIF กล่อง/ประตู full screen, กดที่ใดก็ได้ (หรือปุ่ม "เปิด") → transition ไป Screen 2  
- **Screen 2 — Who’s there:**  
  GIF + ข้อความ "Who's there?" + ปุ่ม 2 อัน (P'phoy's girlfriend / Phoy's lover) → กดแล้วไป Screen 3  
- **Screen 3 — Messages:**  
  state เก็บว่าแสดงชุดที่เท่าไหร่ (1–5) แต่ละชุด: ข้อความ fade in → ค้างสักครู่ → fade out → ต่อไปเรื่อยๆ จนครบ 5 ชุด แล้วไป Screen 4  
- **Screen 4 — Blessing card:**  
  การ์ดอวยพร (ข้อความ + อาจมีรูป/กราฟิก) มีปุ่มหรือ auto ไป Screen 5  
- **Screen 5 — Video:**  
  แสดง `<video>` คลิปสั้น เล่นจบอาจวนซ้ำหรือจบที่เฟรมสุดท้าย  

**ส่วนร่วมทุกหน้า**

- **Floating hearts:** component พื้นหลัง (absolute, z-index ต่ำ) สร้าง div/span รูปหัวใจหลายอัน กระจาย random position + animation เคลื่อนไหวช้าๆ + **opacity ~0.3** (ตามที่ต้องการ)

---

## 4. สไตล์และธีม

- **สีหลัก:** ชมพู, ฟ้า, ขาว, ครีม (กำหนดเป็น CSS variables จะแก้ทีหลังง่าย)
- **ขอบ:** border-radius เยอะๆ (เช่น `rounded-2xl`, `rounded-3xl`) ให้ทุกอย่างขอบมน
- **Font:**
  - อังกฤษ: IBM Plex Sans Thai, Mitr, Winky Rough
  - ไทย: เหมือนด้านบน + **Mali**
- **หัวใจลอย:** opacity ~0.3 ไม่ต้องชุด ดูนุ่มนวล

---

## 5. สิ่งที่ต้องเตรียม (Assets)

| สิ่งที่ต้องมี | รายละเอียด |
|----------------|-------------|
| **GIF หน้าแรก** | กล่องของขวัญ/ประตู น่ารัก ขยับดุ้กดิ้ก (ใช้ได้ทั้ง GIPHY หรือทำเอง) |
| **GIF หน้า Who’s there** | ตาม concept ที่อยากได้ (คนโผล่/ประตูเปิด ฯลฯ) |
| **ข้อความ 5 ชุด** | เนื้อหาที่จะให้แสดงทีละชุด (เก็บเป็น array ในโค้ดหรือ JSON ก็ได้) |
| **การ์ดอวยพร** | ข้อความ + (ถ้ามี) รูปหรือ illustration การ์ด |
| **คลิปสั้น** | ไฟล์วิดีโอ (MP4 เว็บเล่นได้) ความยาวตามที่ต้องการ |

ถ้า GIF อยากโหลดเร็ว อาจพิจารณาใช้ **WebP** หรือ **video loop สั้นๆ** แทน GIF ก็ได้

---

## 6. Motion / Transition ที่คิดไว้

- **หน้าหนึ่ง → อีกหน้า:**  
  ใช้ Framer Motion `<AnimatePresence>` + `mode="wait"` กับ state ว่าอยู่ step ไหน  
  ตัวอย่าง: หน้าปัจจุบัน `exit={{ opacity: 0 }}` หน้าถัดไป `initial={{ opacity: 0 }}` `animate={{ opacity: 1 }}`
- **ข้อความ 5 ชุด:**  
  แต่ละชุด: `opacity` + อาจ `y` เล็กน้อย (จากล่างขึ้นมาหรือจากบนลงมา) + `transition` นุ่ม
- **หัวใจลอย:**  
  `position: absolute` + `animation` (CSS keyframes หรือ Framer) เคลื่อนที่ช้าๆ + opacity 0.3

---

## 7. Deploy ผ่าน Vercel

- สร้าง repo (GitHub/GitLab/Bitbucket) แล้ว push โปรเจกต์ขึ้นไป
- ไปที่ [vercel.com](https://vercel.com) → Import project → เลือก repo
- ถ้าใช้ Next: Vercel รู้จัก Next อยู่แล้ว จะ build ให้เอง
- ถ้าใช้ Vite: เลือก framework เป็น Vite แล้ว build command เป็น `npm run build` (หรือ `pnpm build`) และ output เป็น `dist`
- ตั้งค่า domain ได้ (หรือใช้ subdomain ฟรีของ Vercel)

---

## 8. โครงโฟลเดอร์ (ไอเดียเมื่อลงมือทำ)

```
chi-bd-project/
├── app/                    # ถ้าใช้ Next App Router
│   ├── layout.tsx          # font, theme, hearts background
│   ├── page.tsx            # state หลัก + เปลี่ยน step
│   └── globals.css
├── components/
│   ├── ScreenCover.tsx     # ①
│   ├── ScreenWho.tsx       # ②
│   ├── ScreenMessages.tsx  # ③
│   ├── ScreenCard.tsx      # ④
│   ├── ScreenVideo.tsx     # ⑤
│   └── FloatingHearts.tsx  # หัวใจลอย
├── public/
│   ├── gif-cover.gif
│   ├── gif-who.gif
│   └── clip.mp4
└── package.json
```

หรือถ้าใช้ **Pages Router:** ใช้ `pages/index.tsx` เป็นจุดรวม state แล้วแยก component เหมือนด้านบน

---

## 9. สรุปสั้นๆ

- **โฟลว์:** เปิด → GIF กล่อง → Who’s there (เลือกคำตอบ) → ข้อความ 5 ชุด (fade ต่อเนื่อง) → การ์ดอวยพร → คลิป
- **สแต็ก:** Next.js (หรือ Vite+React) + Framer Motion + Google Fonts + สีชมพู-ฟ้า-ขาว-ครีม + หัวใจลอย opacity 0.3
- **ต้องเตรียม:** GIF 2 ตัว, ข้อความ 5 ชุด, เนื้อหาการ์ด, คลิป
- **Deploy:** Vercel ผูก repo แล้ว build/deploy

ถ้าพร้อมจะเริ่มทำจริง ค่อยบอกได้ว่าจะเริ่มจากขั้นไหน (ตั้งโปรเจกต์ / หน้าแรก / หัวใจลอย / ฯลฯ) แล้วค่อยลงมือทีละส่วนจากแผนนี้ได้เลยครับ
