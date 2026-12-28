import React, { useEffect, useState } from "react";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Activities from "./components/Activities";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "profile", label: "Profile" },
  { id: "projects", label: "Projects" },
  { id: "activities", label: "Activities" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

const PUNCH_LETTERS = [
  { char: "P", bg: "bg-terracotta", text: "text-cream", rot: "-6deg", delay: "0s" },
  { char: "U", bg: "bg-butter", text: "text-olive", rot: "4deg", delay: "0.18s" },
  { char: "N", bg: "bg-sage-light", text: "text-olive", rot: "-4deg", delay: "0.36s" },
  { char: "C", bg: "bg-slate-blue", text: "text-olive", rot: "6deg", delay: "0.54s" },
  { char: "H", bg: "bg-kraft", text: "text-olive", rot: "-3deg", delay: "0.72s" },
];

// เปลี่ยนชื่อไฟล์/นามสกุลให้ตรงกับไฟล์พื้นหลังใสในโฟลเดอร์ public/
const ME_IMAGES = [
  { src: "/me.png", alt: "Punch holding a laptop" },
  { src: "/me2.png", alt: "Punch with arms crossed" },
];

export default function App() {
  const [toast, setToast] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [meIndex, setMeIndex] = useState(0);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  // สลับรูปตัวคนอัตโนมัติทุก 3.0 วินาที และรีเซ็ตเวลานับใหม่เมื่อคลิกเปลี่ยนเอง
  useEffect(() => {
    const timer = setTimeout(() => {
      setMeIndex((prev) => (prev + 1) % ME_IMAGES.length);
    }, 3000);
    return () => clearTimeout(timer);
  }, [meIndex]);

  // ติดตาม section ที่กำลังแสดงอยู่ขณะเลื่อนหน้าจอ เพื่อย้ายปุ่มสีเขียวใน Header
  useEffect(() => {
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ล็อกการเลื่อนพื้นหลังและรองรับปุ่ม Escape ตอนเปิด Sidebar มือถือ
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <div className="min-h-screen bg-cream text-olive selection:bg-butter">
      {/* Toast Notification (วางต่ำกว่า Header ที่ติดค้าง) */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-olive text-cream px-5 py-2 rounded-full shadow-lg text-sm font-medium border border-cream/20 whitespace-nowrap">
          ✨ {toast}
        </div>
      )}

      {/* FIXED HEADER BAR */}
      <div className="fixed top-0 left-0 right-0 z-40 top-stripe-trim h-14 sm:h-16 shadow-xs">
        <nav className="relative w-full max-w-6xl mx-auto px-4 sm:px-8 h-full flex items-center justify-start gap-3">
          {/* ปุ่ม Hamburger Menu (อยู่ซ้ายสุดบนมือถือ / แนวตั้ง) */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            className="md:hidden w-10 h-10 rounded-full bg-cream/90 border border-olive/25 flex items-center justify-center text-olive shadow-xs active:scale-95 transition cursor-pointer shrink-0"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>

          {/* โลโก้ (มือถือวางต่อจากปุ่ม Hamburger / จอคอมอยู่ซ้ายเหมือนเดิม) */}
          <a
            href="#home"
            className="flex items-center gap-1.5 font-hand text-2xl sm:text-3xl font-bold text-olive shrink-0"
          >
            <span className="border-b-2 border-olive/30 leading-none pb-0.5">
              Punch Portfolio
            </span>
            <span className="text-xl sm:text-2xl">♥</span>
          </a>

          {/* เมนูแนวนอน (จัดกึ่งกลาง Header บนจอคอม) */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2 text-xs lg:text-sm font-medium text-olive md:absolute md:left-1/2 md:-translate-x-1/2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`whitespace-nowrap transition-all ${
                    isActive
                      ? "px-3.5 lg:px-4 py-1.5 rounded-full bg-sage text-cream shadow-xs"
                      : "px-2.5 lg:px-3 py-1.5 rounded-full hover:text-terracotta"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      </div>

      {/* MOBILE SIDEBAR DRAWER */}
      <div
        className={`fixed inset-0 z-50 bg-olive/40 backdrop-blur-[2px] md:hidden transition-opacity duration-300 ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden={!isMenuOpen}
      />

      <aside
        aria-label="Mobile navigation"
        className={`fixed top-0 left-0 z-50 h-full w-72 max-w-[82vw] bg-cream border-r-2 border-olive shadow-2xl md:hidden flex flex-col transition-transform duration-300 ease-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* ส่วนหัว Sidebar */}
        <div className="h-16 px-5 top-stripe-trim flex items-center justify-between shrink-0">
          <a
            href="#home"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-1.5 font-hand text-2xl font-bold text-olive"
          >
            <span className="border-b-2 border-olive/30 leading-none pb-0.5">
              Portfolio
            </span>
            <span className="text-xl">♥</span>
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-full bg-cream/95 border border-olive/25 flex items-center justify-center text-olive font-bold hover:bg-olive hover:text-cream transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* รายการเมนูใน Sidebar */}
        <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold transition-all ${
                  isActive
                    ? "bg-sage text-cream shadow-[0_3px_0_#2C3528]"
                    : "text-olive hover:bg-oatmeal"
                }`}
              >
                <span>{item.label}</span>
                <span className={isActive ? "text-cream" : "text-olive/40"}>
                  →
                </span>
              </a>
            );
          })}
        </div>

        {/* ส่วนท้าย Sidebar */}
        <div className="px-5 py-4 border-t border-olive/15 text-xs text-olive/70 font-medium text-center">
          Thank you for your time!
        </div>
      </aside>

      {/* HERO SECTION (หน้า Home)*/}
      <header
        id="home"
        className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden pt-14 sm:pt-16 bg-cover bg-bottom bg-no-repeat bg-[url('/bg-vertical.png')] md:bg-[url('/bg-horizon.png')]"
      >
        <div className="relative z-20 flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 items-end gap-4 md:gap-8 pt-6 md:pt-8">
          {/* ข้อความแนะนำตัว */}
          <div className="md:col-span-7 self-center pb-8 md:pb-32 lg:pb-40 md:pl-4 lg:pl-10 xl:pl-16 space-y-4 md:space-y-5 text-center md:text-left relative">
            <h1 className="font-playful font-semibold text-olive text-3xl sm:text-5xl md:text-[2.7rem] lg:text-[3.35rem] leading-[1.12] tracking-normal">
              <span className="block">
                <span className="text-olive/75 font-medium">Hello! I&apos;m </span>
                <span className="text-olive">Nichapa</span>
              </span>
              <span className="block text-olive">Dumripattanasakul</span>
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-olive/80 font-medium">
              Design <span className="mx-1.5 text-terracotta">•</span> Develop{" "}
              <span className="mx-1.5 text-terracotta">•</span> Database{" "}
              <span className="mx-1.5 text-terracotta">•</span> Deploy
            </p>

            <div className="pt-1 md:pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-sage text-cream font-semibold text-sm sm:text-base px-6 py-2.5 sm:py-3 rounded-full shadow-[0_4px_0_#2C3528] hover:-translate-y-0.5 hover:bg-terracotta transition-all"
              >
                Explore My Projects →
              </a>
            </div>

            {/* ตัวอักษร P U N C H ขยับได้ (แสดงเฉพาะหน้าจอแนวนอน) */}
            <div
              className="hidden md:flex items-center gap-3 lg:gap-4 absolute bottom-4 lg:bottom-6 md:left-4 lg:left-10 xl:left-16 select-none"
              aria-label="Punch"
            >
              {PUNCH_LETTERS.map((item) => (
                <span
                  key={item.char}
                  style={{ "--rot": item.rot, "--delay": item.delay }}
                  className={`punch-letter font-playful font-bold text-2xl lg:text-3xl w-11 h-11 lg:w-14 lg:h-14 rounded-2xl border-2 border-olive shadow-[0_4px_0_#2C3528] flex items-center justify-center cursor-default ${item.bg} ${item.text}`}
                >
                  {item.char}
                </span>
              ))}
            </div>
          </div>

          {/* รูปตัวคน + สติกเกอร์ไอคอน 4 ตัว */}
          <div className="md:col-span-5 relative flex justify-center items-end self-end">
            {/* 1. Folder = Projects (บนซ้าย) */}
            <a
              href="#projects"
              className="group absolute left-0 sm:left-4 md:-left-6 lg:-left-6 xl:-left-4 top-2 sm:top-4 z-30 hover:z-40 flex flex-col items-center -rotate-[7deg] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-0"
            >
              <div className="relative paper-cutout">
                <svg className="w-14 sm:w-16 h-auto" viewBox="0 0 96 78" fill="none">
                  <path
                    d="M6 16 C6 11 10 8 15 8 H36 L44 16 H81 C86 16 90 20 90 25 V64 C90 69 86 73 81 73 H15 C10 73 6 69 6 64 V16 Z"
                    fill="#C6A477"
                    stroke="#2C3528"
                    strokeWidth="2"
                  />
                  <path
                    d="M6 26 H90 V64 C90 69 86 73 81 73 H15 C10 73 6 69 6 64 V26 Z"
                    fill="#D5B68C"
                    stroke="#2C3528"
                    strokeWidth="2"
                  />
                  <rect x="20" y="38" width="28" height="4" rx="2" fill="#2C3528" opacity="0.25" />
                  <rect x="20" y="47" width="18" height="4" rx="2" fill="#2C3528" opacity="0.2" />
                </svg>
              </div>
              <span className="mt-1 whitespace-nowrap text-[10px] sm:text-[11px] font-semibold bg-white/95 text-olive px-2.5 py-0.5 rounded-full border border-olive/30 shadow-sm group-hover:bg-olive group-hover:text-cream transition-colors">
                Projects
              </span>
            </a>

            {/* 2. Phone = Activities (ล่างซ้าย) */}
            <a
              href="#activities"
              className="group absolute left-0 sm:left-6 md:-left-6 lg:-left-6 xl:-left-8 top-32 sm:top-40 md:top-40 lg:top-44 xl:top-48 z-30 hover:z-40 flex flex-col items-center rotate-[6deg] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-0"
            >
              <div className="relative paper-cutout">
                <svg className="w-11 sm:w-12 h-auto" viewBox="0 0 60 88" fill="none">
                  <rect x="8" y="5" width="44" height="78" rx="10" fill="#232528" stroke="#2C3528" strokeWidth="2" />
                  <rect x="13" y="13" width="34" height="60" rx="5" fill="#F5EFE2" />
                  <rect x="24" y="8" width="12" height="2.8" rx="1.4" fill="#5A6169" />
                  <rect x="18" y="20" width="24" height="19" rx="3" fill="#98A680" opacity="0.7" />
                  <circle cx="24" cy="26" r="2.5" fill="#F6EEAC" />
                  <path d="M18 39 L26 30 L32 35 L36 31 L42 39 Z" fill="#7C8B64" />
                  <rect x="18" y="45" width="22" height="3.5" rx="1.75" fill="#2C3528" opacity="0.35" />
                  <rect x="18" y="52" width="15" height="3.5" rx="1.75" fill="#2C3528" opacity="0.2" />
                  <rect x="18" y="60" width="12" height="6" rx="3" fill="#C96548" opacity="0.85" />
                  <circle cx="30" cy="78" r="2.2" fill="#5A6169" />
                </svg>
              </div>
              <span className="mt-1 whitespace-nowrap text-[10px] sm:text-[11px] font-semibold bg-white/95 text-olive px-2.5 py-0.5 rounded-full border border-olive/30 shadow-sm group-hover:bg-olive group-hover:text-cream transition-colors">
                Activities
              </span>
            </a>

            {/* 3. Pen = Skills (บนขวา) */}
            <a
              href="#skills"
              className="group absolute right-0 sm:right-4 md:-right-6 lg:-right-6 xl:-right-4 top-2 sm:top-4 z-30 hover:z-40 flex flex-col items-center -rotate-[10deg] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-0"
            >
              <div className="relative paper-cutout">
                <svg className="w-14 sm:w-16 h-auto" viewBox="0 0 92 86" fill="none">
                  <g transform="rotate(-42 46 43)">
                    <rect x="18" y="35" width="60" height="12" rx="4" fill="#232528" stroke="#111" strokeWidth="1.5" />
                    <rect x="44" y="35" width="6" height="12" fill="#D9DFE5" />
                    <rect x="52" y="33" width="22" height="3.5" rx="1.5" fill="#C4CCD4" />
                    <polygon points="18,35 18,47 5,41" fill="#D9DFE5" stroke="#2C3528" strokeWidth="1.2" />
                    <circle cx="6" cy="41" r="1.5" fill="#2C3528" />
                  </g>
                </svg>
              </div>
              <span className="mt-0.5 whitespace-nowrap text-[10px] sm:text-[11px] font-semibold bg-white/95 text-olive px-2.5 py-0.5 rounded-full border border-olive/30 shadow-sm group-hover:bg-olive group-hover:text-cream transition-colors">
                Skills
              </span>
            </a>

            {/* 4. Certificate = Certificates (ล่างขวา) */}
            <a
              href="#certificates"
              className="group absolute right-0 sm:right-6 md:-right-6 lg:-right-6 xl:-right-8 top-32 sm:top-40 md:top-40 lg:top-44 xl:top-48 z-30 hover:z-40 flex flex-col items-center rotate-[5deg] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 hover:rotate-0"
            >
              <div className="relative paper-cutout">
                <svg className="w-14 sm:w-16 h-auto" viewBox="0 0 88 74" fill="none">
                  <rect x="6" y="8" width="76" height="52" rx="6" fill="#F5EFE2" stroke="#2C3528" strokeWidth="2" />
                  <rect x="12" y="14" width="64" height="40" rx="3" stroke="#C6A477" strokeWidth="1.8" strokeDasharray="4 2" />
                  <rect x="22" y="23" width="32" height="4" rx="2" fill="#2C3528" opacity="0.55" />
                  <rect x="22" y="32" width="24" height="3" rx="1.5" fill="#2C3528" opacity="0.25" />
                  <rect x="22" y="40" width="18" height="3" rx="1.5" fill="#2C3528" opacity="0.25" />
                  <path d="M58 51 L53 66 L59 62 L63 66 L63 51 Z" fill="#C96548" stroke="#2C3528" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M63 51 L63 66 L67 62 L73 66 L68 51 Z" fill="#B25136" stroke="#2C3528" strokeWidth="1.5" strokeLinejoin="round" />
                  <circle cx="63" cy="45" r="10" fill="#C96548" stroke="#2C3528" strokeWidth="1.8" />
                  <circle cx="63" cy="45" r="5.5" fill="#F6EEAC" stroke="#2C3528" strokeWidth="1.2" />
                </svg>
              </div>
              <span className="mt-1 whitespace-nowrap text-[10px] sm:text-[11px] font-semibold bg-white/95 text-olive px-2.5 py-0.5 rounded-full border border-olive/30 shadow-sm group-hover:bg-olive group-hover:text-cream transition-colors">
                Certificates
              </span>
            </a>

            {/* รูปตัวคนพื้นหลังใส (ซ้อน 2 ภาพไว้เพื่อสลับแบบไม่กระตุก) */}
            <button
              type="button"
              onClick={() => setMeIndex((prev) => (prev + 1) % ME_IMAGES.length)}
              aria-label="Switch portrait pose"
              title="Click to switch pose"
              className="relative z-20 w-[290px] sm:w-[360px] md:w-[370px] lg:w-[400px] xl:w-[420px] max-w-none shrink-0 select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-2xl"
            >
              {ME_IMAGES.map((img, idx) => (
                <img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  aria-hidden={meIndex !== idx}
                  draggable={false}
                  className={`paper-cutout w-full h-auto object-contain select-none ${
                    idx === 0 ? "block" : "absolute inset-0 h-full"
                  } ${meIndex === idx ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* SECTIONS (แยกเป็น 6 ไฟล์ย่อยใน src/components/) */}
      <main>
        <Profile />
        <Projects />
        <Activities />
        <Skills />
        <Certificates />
      </main>

      <Contact onShowToast={showToast} />
    </div>
  );
}