import React, { useEffect, useState } from "react";

const CATEGORIES = [
  { id: "all", label: "All", badge: "bg-oatmeal" },
  { id: "industry", label: "Industry Certifications", badge: "bg-butter" },
  {
    id: "chula",
    label: "Chula MOOC Certificates",
    badge: "bg-sage-light/60",
  },
  {
    id: "ku",
    label: "Kasetsart University Certificates",
    badge: "bg-terracotta/20",
  },
];

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

const CERTIFICATES = [
  // Industry Certifications
  {
    id: "aipass-ge",
    category: "industry",
    title: "AIPASS — Gemini Enterprise",
    issuer: "BDE · National Digital Economy and Society Commission",
    date: "Nov 6, 2026",
    desc: "Completed the learning modules and earned points through the AIPASS platform, qualifying for access to Gemini Enterprise.",
    image: "/Cert/certificate-aip-ge.png",
  },
  {
    id: "cisco-networking-basics",
    category: "industry",
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "Oct 16, 2026",
    certId: "64f1b885-3180-48c3-993e-d3e8412ef81f",
    desc: "Successfully completed the Networking Basics course offered through the Cisco Networking Academy program.",
    image: "/Cert/Networking_Basics_certificate.png",
  },
  {
    id: "aws-cloud-practitioner-essentials",
    category: "industry",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    date: "Oct 10, 2026",
    desc: "Completion certificate awarded by AWS Training & Certification for finishing AWS Cloud Practitioner Essentials.",
    image: "/Cert/aws.png",
  },

  // Chula MOOC Certificates — IT/Data/Technology
  {
    id: "chula-mixed-realities",
    category: "chula",
    title: "Exploring Mixed Realities",
    issuer: "Chula MOOC Neuron · IT / Data / Technology",
    date: "Dec 28, 2024",
    courseCode: "CHULAMOOC2673.03 (2024/1)",
    certId: "CV1084715",
    desc: "Completed the General Digital Skills open online non-credit course 'Exploring Mixed Realities (สำรวจโลกความจริงผสม)' from Chulalongkorn University.",
    image: "/Cert/certificateสำรวจโลกความจริงผสม.jpg",
  },
  {
    id: "chula-digital-tech-landscape",
    category: "chula",
    title: "Exploring Digital Technology Landscape",
    issuer: "Chula MOOC · IT / Data / Technology",
    date: "Dec 25, 2024",
    courseCode: "CHULAMOOC2671.03 (2024/1)",
    certId: "CV1084715",
    desc: "Completed the open online non-credit course 'Exploring Digital Technology Landscape (การสำรวจดิจิทัลเทคโนโลยี)' from Chulalongkorn University.",
    image: "/Cert/certificateการสำรวจดิจิทัลเทคโนโลยี.jpg",
  },
  {
    id: "chula-cloud-computing",
    category: "chula",
    title: "Cloud Computing for Everyone",
    issuer: "Chula MOOC Neuron · IT / Data / Technology",
    date: "Dec 6, 2024",
    courseCode: "CHULAMOOC2672.03 (2024/1)",
    certId: "CV1084715",
    desc: "Completed the General Digital Skills open online non-credit course 'Cloud Computing for Everyone (การประมวลผลบนคลาวด์สำหรับทุกคน)' from Chulalongkorn University.",
    image: "/Cert/certificateการประมวลผลบนคลาวด์.jpg",
  },
  {
    id: "chula-prototyping-apps",
    category: "chula",
    title: "Prototyping Applications",
    issuer: "Chula MOOC · IT / Data / Technology",
    date: "Dec 4, 2024",
    courseCode: "CHULAMOOC2674.03 (2024/1)",
    certId: "CV1084715",
    desc: "Completed the open online non-credit course 'Prototyping Applications (การสร้างต้นแบบแอปพลิเคชัน)' from Chulalongkorn University.",
    image: "/Cert/certificateการสร้างต้นแบบแอปพลิเคชัน.jpg",
  },
  {
    id: "chula-digital-media",
    category: "chula",
    title: "Digital Media and Audience Participation",
    issuer: "Chula MOOC · IT / Data / Technology",
    date: "Dec 3, 2024",
    courseCode: "CHULAMOOC2021 (2023/2)",
    certId: "CV1084715",
    desc: "Completed the open online non-credit course 'Digital Media and Audience Participation (การสร้างสื่อดิจิทัลเพื่อการมีส่วนร่วม)' from Chulalongkorn University.",
    image: "/Cert/certificateการสร้างสื่อดิจิทัลเพื่อการมีส่วนร่วม.jpg",
  },

  // Chula MOOC Certificates — Management
  {
    id: "chula-critical-thinking",
    category: "chula",
    title: "Critical Thinking for Business",
    issuer: "Chula MOOC · Management",
    date: "Dec 26, 2024",
    courseCode: "CHULAMOOC3003.09 (2024/1)",
    certId: "CV1084715",
    desc: "Completed the open online non-credit course 'Critical Thinking for Business' from Chulalongkorn University.",
    image: "/Cert/certificate-Critical thinking Business.jpg",
  },

  // Chula MOOC Certificates — Language
  {
    id: "chula-essential-grammar",
    category: "chula",
    title: "Essential Grammar for Writing and Speaking",
    issuer: "Chula MOOC · Language",
    date: "Dec 28, 2024",
    courseCode: "CHULAMOOC1103.06 (2024/1)",
    certId: "CV1084715",
    desc: "Completed the open online non-credit course 'Essential Grammar for Writing and Speaking' from Chulalongkorn University.",
    image: "/Cert/certificate Grammar writing speaking.jpg",
  },
  {
    id: "chula-confident-conversations",
    category: "chula",
    title: "Upgrading your English: Confident Conversations",
    issuer: "Chula MOOC · Language",
    date: "Dec 27, 2024",
    courseCode: "CHULAMOOC1615.11 (2024/1)",
    certId: "CV1084715",
    desc: "Completed the open online non-credit course 'Upgrading your English: Confident Conversations (มหากาพย์ อังกฤษ อัปเกรด: Conversation มั่นใจ)' from Chulalongkorn University.",
    image: "/Cert/certificate conversation.jpg",
  },
  {
    id: "chula-job-hunters",
    category: "chula",
    title: "English for Job Hunters",
    issuer: "Chula MOOC · Language",
    date: "Dec 27, 2024",
    courseCode: "CHULAMOOC1651.10 (2024/1)",
    certId: "CV1084715",
    desc: "Completed the open online non-credit course 'English for Job Hunters' from Chulalongkorn University.",
    image: "/Cert/certificate Job hunters.jpg",
  },

  // Kasetsart University Certificates
  {
    id: "ku-software-testing",
    category: "ku",
    title: "Software Testing Career Path (12 hrs)",
    issuer: "Kasetsart University · Kamphaeng Saen Campus",
    date: "Apr 26, 2026",
    desc: "Completed the 12-hour training program 'เส้นทางสู่อาชีพนักทดสอบซอฟต์แวร์ สายไหนก็เรียนได้ เริ่มจากพื้นฐานสู่การประกอบอาชีพจริง' covering foundational to career-ready software testing.",
    image: "/Cert/1798478867870.jpg",
  },
  {
    id: "ku-digital-literacy",
    category: "ku",
    title: "KU Digital Literacy Assessment",
    issuer: "Office of Computer Services (OCS), Kasetsart University",
    date: "Mar 6, 2026",
    certId: "68-008-KPS-5391",
    desc: "Passed the Kasetsart University Digital Literacy assessment across 5 domains: Basic Digital Skills, Workplace Essentials, Online Collaboration & Media, AI Literacy, and Basic Digital Laws.",
    images: ["/Cert/ku-digital-page1.png", "/Cert/ku-digital-page2.png"],
    pageLabels: ["Front — Certificate", "Back — 5 Test Domains"],
  },
  {
    id: "ku-frontend-bootcamp",
    category: "ku",
    title: "Frontend Developer Bootcamp: HTML to React (12 hrs)",
    issuer: "Kasetsart University · Kamphaeng Saen Campus",
    date: "Feb 15, 2026",
    desc: "Completed the 12-hour training program 'Frontend Developer Bootcamp สร้างเว็บตั้งแต่พื้นฐาน HTML ถึง React แบบมืออาชีพ'.",
    image: "/Cert/1798478866820.jpg",
  },
  {
    id: "ku-graphic-design",
    category: "ku",
    title: "Graphic Design Workshop (12 hrs)",
    issuer: "Kasetsart University · Kamphaeng Saen Campus",
    date: "Apr 6, 2025",
    desc: "Completed the 12-hour training program 'ท้าชนทุกสายตาด้วยกราฟิกดีไซน์สุดปัง' focused on visual communication and graphic design.",
    image: "/Cert/1798478869321.jpg",
  },
  {
    id: "ku-basic-network",
    category: "ku",
    title: "Basic Network and Configuration (12 hrs)",
    issuer: "Kasetsart University · Kamphaeng Saen Campus",
    date: "Feb 16, 2025",
    desc: "Completed the 12-hour training program 'เครือข่ายเบื้องต้นและการปรับแต่ง (Basic Network and Configuration)'.",
    image: "/Cert/1798478868629.jpg",
  },
  {
    id: "ku-ms-office",
    category: "ku",
    title: "Microsoft Office Word, Excel & PowerPoint (12 hrs)",
    issuer: "Kasetsart University · Kamphaeng Saen Campus",
    date: "Feb 2, 2025",
    desc: "Completed the 12-hour training program 'การใช้งานโปรแกรม Microsoft Office Word, Excel, PowerPoint อย่างมืออาชีพ'.",
    image: "/Cert/1798478870030.jpg",
  },
];

const getPages = (cert) =>
  cert.images?.length ? cert.images : [cert.image];

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedCert, setSelectedCert] = useState(null);
  const [activePage, setActivePage] = useState(0);

  const openCert = (cert) => {
    setSelectedCert(cert);
    setActivePage(0);
  };

  const filteredCerts =
    activeCategory === "all"
      ? [...CERTIFICATES].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        )
      : CERTIFICATES.filter((cert) => cert.category === activeCategory);

  const getCount = (catId) =>
    catId === "all"
      ? CERTIFICATES.length
      : CERTIFICATES.filter((cert) => cert.category === catId).length;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
        return;
      }
      if (!selectedCert) return;
      const pages = getPages(selectedCert);
      if (pages.length <= 1) return;
      if (e.key === "ArrowRight") {
        setActivePage((prev) => (prev + 1) % pages.length);
      } else if (e.key === "ArrowLeft") {
        setActivePage((prev) => (prev - 1 + pages.length) % pages.length);
      }
    };
    if (selectedCert) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  const modalPages = selectedCert ? getPages(selectedCert) : [];
  const hasMultiplePages = modalPages.length > 1;
  const currentModalImage = modalPages[activePage] || modalPages[0];

  return (
    <section
      id="certificates"
      className="scroll-mt-16 py-20 px-5 sm:px-8 bg-oatmeal/75 border-y border-olive/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            05 — Certificates
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-olive mt-1">
            Online Training Certificates
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Certificate categories"
          className="flex flex-wrap gap-2.5 mb-10"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = getCount(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-[1.5px] text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-sage text-cream border-olive shadow-[0_3px_0_#2C3528]"
                    : "bg-cream text-olive border-olive/25 hover:border-olive hover:bg-butter/40"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full leading-none ${
                    isActive
                      ? "bg-cream/25 text-cream"
                      : "bg-oatmeal text-olive/70"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificates Image Grid */}
        {filteredCerts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCerts.map((cert) => {
              const catInfo = CATEGORY_MAP[cert.category] || CATEGORIES[0];
              const pages = getPages(cert);

              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => openCert(cert)}
                  className="group text-left bg-cream rounded-3xl border-2 border-olive/20 hover:border-olive p-4 sm:p-5 transition-all hover:-translate-y-1 hover:shadow-[0_8px_0_#2C3528] cursor-pointer flex flex-col"
                >
                  {/* Certificate Image Frame */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl bg-white border border-olive/15 overflow-hidden mb-4">
                    <img
                      src={pages[0]}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {pages.length > 1 && (
                      <span className="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-olive/85 text-cream shadow-xs pointer-events-none">
                        {pages.length} Pages
                      </span>
                    )}
                  </div>

                  {/* Card Info */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-olive/20 text-olive ${catInfo.badge}`}
                    >
                      {catInfo.label}
                    </span>
                    <span className="text-[11px] font-semibold text-olive/60">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold text-olive leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-olive/65 mt-1">
                    {cert.issuer}
                  </p>
                  <span className="text-xs font-semibold text-olive/60 group-hover:text-terracotta mt-auto pt-3">
                    {pages.length > 1
                      ? `View Both Pages (${pages.length}) →`
                      : "Click to Enlarge →"}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="bg-cream/80 rounded-3xl border-2 border-dashed border-olive/25 p-10 text-center">
            <p className="font-editorial text-2xl font-semibold text-olive">
              {CATEGORY_MAP[activeCategory]?.label}
            </p>
            <p className="text-sm text-olive/65 mt-1.5">
              Certificates for this category will be added soon.
            </p>
          </div>
        )}
      </div>

      {/* Enlarged Image Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-olive/65 backdrop-blur-xs"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-cream w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border-2 border-olive p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-block text-xs font-bold px-3 py-0.5 rounded-full border border-olive/20 text-olive ${
                      CATEGORY_MAP[selectedCert.category]?.badge || "bg-butter"
                    }`}
                  >
                    {CATEGORY_MAP[selectedCert.category]?.label}
                  </span>
                  <span className="text-xs font-semibold text-olive/65">
                    {selectedCert.date}
                  </span>
                  {hasMultiplePages && (
                    <span className="text-xs font-bold text-terracotta">
                      Page {activePage + 1} / {modalPages.length}
                    </span>
                  )}
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-olive leading-tight">
                  {selectedCert.title}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-olive/60">
                  {selectedCert.issuer}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-oatmeal border border-olive/25 text-olive font-bold hover:bg-olive hover:text-cream transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Enlarged Image (+ prev/next arrows for multi-page certs) */}
            <div className="relative w-full rounded-2xl border border-olive/20 overflow-hidden bg-oatmeal/40 mb-3 flex items-center justify-center">
              <img
                src={currentModalImage}
                alt={`${selectedCert.title}${
                  hasMultiplePages ? ` — Page ${activePage + 1}` : ""
                }`}
                className="block w-auto max-w-full max-h-[65vh] object-contain"
              />

              {hasMultiplePages && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePage(
                        (prev) =>
                          (prev - 1 + modalPages.length) % modalPages.length
                      )
                    }
                    aria-label="Previous page"
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-cream/95 border-[1.5px] border-olive/50 text-olive shadow-md flex items-center justify-center hover:bg-sage hover:text-cream transition active:scale-95 cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePage((prev) => (prev + 1) % modalPages.length)
                    }
                    aria-label="Next page"
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-cream/95 border-[1.5px] border-olive/50 text-olive shadow-md flex items-center justify-center hover:bg-sage hover:text-cream transition active:scale-95 cursor-pointer"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Page switcher pills (for multi-page certificates) */}
            {hasMultiplePages && (
              <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                {modalPages.map((_, idx) => {
                  const isCurrent = activePage === idx;
                  const label =
                    selectedCert.pageLabels?.[idx] || `Page ${idx + 1}`;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setActivePage(idx)}
                      className={`px-3.5 py-1.5 rounded-full border-[1.5px] text-xs font-semibold transition cursor-pointer ${
                        isCurrent
                          ? "bg-sage text-cream border-olive shadow-[0_2px_0_#2C3528]"
                          : "bg-white text-olive border-olive/25 hover:border-olive"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Description */}
            <div className="bg-oatmeal/70 p-4 rounded-2xl border border-olive/10 space-y-1">
              <p className="text-sm text-olive/80 leading-relaxed">
                {selectedCert.desc}
              </p>
              {(selectedCert.certId || selectedCert.courseCode) && (
                <p className="text-[11px] font-semibold text-olive/60">
                  {selectedCert.courseCode &&
                    `Course Code: ${selectedCert.courseCode}`}
                  {selectedCert.courseCode && selectedCert.certId && " • "}
                  {selectedCert.certId && `Verify ID: ${selectedCert.certId}`}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}