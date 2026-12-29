import React, { useEffect, useState } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "Student Academic Success Prediction",
    subtitle: "Machine Learning Classification",
    tag: "Machine Learning",
    tagColor: "bg-terracotta/20",
    year: "2026",
    accent: "#C6A477",
    bg: "#F1E8D8",
    stackLabel: "Tech Stack",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Jupyter Notebook"],
    aiAssist: "Gemini, ChatGPT",
    highlights: [
      "Conducted data preprocessing, EDA, and class imbalance handling to prepare student outcome datasets while preventing data leakage.",
      "Developed and benchmarked KNN and Naive Bayes models using cross-validation, evaluating performance via Confusion Matrix, Precision, Recall, F1-score, and considering model fairness.",
    ],
    links: [
      {
        label: "Google Drive",
        href: "https://drive.google.com/drive/folders/1YOmtME-Iz39JCm22Z4O4eQEycjmoTGyv?usp=drive_link",
        primary: true,
      },
    ],
    images: [
      {
        src: "/Projects/student-success-predict.png",
        alt: "Student Academic Success Prediction evaluation summary and limitations",
        label: "Model Summary",
        caption: "Model Evaluation Summary & Limitations",
        fit: "contain",
        frameBg: "bg-white p-2",
      },
    ],
  },
  {
    id: 2,
    title: "Museum Management Information System",
    subtitle: "System Analysis & Design Project",
    tag: "System Analysis & Design",
    tagColor: "bg-slate-blue/30",
    year: "2026",
    accent: "#8FAABA",
    bg: "#E6EAE8",
    stackLabel: "Tools",
    stack: ["Google Docs", "draw.io", "Figma"],
    aiAssist: "Gemini, ChatGPT",
    highlights: [
      "Analyzed and designed an end-to-end museum system covering 13 core processes, producing a Level 0 DFD, data dictionary (33 data flows, 25 data stores), and standardized process specifications.",
      "Created role-based UI mockups in Figma for both visitor-facing and staff back-office workflows.",
    ],
    links: [
      {
        label: "Google Drive",
        href: "https://drive.google.com/drive/folders/1HWxb_gSQwGHKq-ZOdr127AISf6rQIbv?usp=drive_link",
        primary: true,
      },
    ],
    images: [
      {
        src: "/Projects/MMIS.png",
        alt: "Level 0 DFD context diagram for Museum Management Information System",
        label: "Level 0 DFD",
        caption: "Level 0 DFD — Museum System Context Diagram",
        fit: "contain",
        frameBg: "bg-white p-2",
      },
    ],
  },
  {
    id: 3,
    title: "Art-List",
    subtitle: "Art Market Booth & Product Management Platform",
    tag: "React + Firebase",
    tagColor: "bg-sage-light/50",
    year: "2026",
    accent: "#7C8B64",
    bg: "#E8E3D5",
    stackLabel: "Tech Stack",
    stack: ["React.js", "Vite", "Tailwind CSS", "Firebase"],
    aiAssist: "Gemini, ChatGPT",
    highlights: [
      "Built a web app featuring an interactive booth map, product catalog, and status tracking to streamline event navigation and inventory management.",
      "Designed a Cloud Firestore NoSQL database schema and explored read/write optimization strategies to reduce database usage and improve scalability.",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://artlist-project.web.app/",
        primary: true,
      },
    ],
    images: [
      {
        src: "/Projects/artlist2.png",
        alt: "Art-List Event Booth page displaying booth banner and product catalog",
        label: "Event Booth",
        caption: "Event Booth & Product Catalog",
        fit: "contain",
        frameBg: "bg-white p-2",
      },
      {
        src: "/Projects/artlist1.png",
        alt: "Art-List welcome screen with User Login, Creator Zone, and Guest View",
        label: "Welcome & Login",
        caption: "Welcome Screen & Role Entry",
        fit: "contain",
        frameBg: "bg-white p-2",
      },
    ],
  },
  {
    id: 4,
    title: "PartySong",
    subtitle: "Real-time Collaborative Music Queue Web Application",
    tag: "Full-Stack Web",
    tagColor: "bg-butter",
    year: "2026",
    accent: "#C96548",
    bg: "#EDE4D3",
    stackLabel: "Tech Stack",
    stack: ["Vue.js", "Pinia", "NestJS", "WebSocket"],
    aiAssist: "Gemini, ChatGPT",
    highlights: [
      "Developed a full-stack music queue application using NestJS REST APIs and WebSockets for collaborative rooms, fair-queue rotation, and real-time synchronization without page refresh.",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://partysong-uni.vercel.app/",
        primary: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/nichapa67/partysong",
        primary: false,
      },
    ],
    images: [
      {
        src: "/Projects/Partysong.png",
        alt: "PartySong dark-mode interface with YouTube player, room QR code, Fair Queue toggle, and live queue",
        label: "Live Room",
        caption: "Collaborative Room, QR Code & Fair Queue UI",
        fit: "cover",
        frameBg: "bg-[#171B2A]",
      },
    ],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveImage(0);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        return;
      }
      if (!selectedProject || selectedProject.images.length <= 1) return;
      if (e.key === "ArrowRight") {
        setActiveImage((prev) => (prev + 1) % selectedProject.images.length);
      } else if (e.key === "ArrowLeft") {
        setActiveImage(
          (prev) =>
            (prev - 1 + selectedProject.images.length) %
            selectedProject.images.length
        );
      }
    };

    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const modalImages = selectedProject?.images || [];
  const hasMultipleImages = modalImages.length > 1;
  const currentImage = modalImages[activeImage] || modalImages[0];

  return (
    <section
      id="projects"
      className="scroll-mt-16 py-20 sm:py-24 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
          02 — Projects
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-olive mt-1">
          Inside My Project Folders
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {PROJECTS.map((p, idx) => {
          const cover = p.images[0];

          return (
            <article
              key={p.id}
              onClick={() => openProject(p)}
              className="group cursor-pointer relative bg-oatmeal/90 rounded-3xl border-2 border-olive/20 hover:border-olive p-5 sm:p-6 transition-all hover:-translate-y-1.5 hover:shadow-[0_10px_0_#2C3528] flex flex-col"
            >
              {/* Folder Tab */}
              <div className="absolute -top-3.5 left-6 px-3.5 py-0.5 rounded-t-xl bg-kraft border-t-2 border-x-2 border-olive/25 text-[11px] font-bold text-olive">
                0{idx + 1} · {p.year}
              </div>

              {/* Project Preview Image */}
              <div
                className={`relative w-full aspect-[16/10] rounded-2xl border border-olive/15 overflow-hidden mb-5 ${cover.frameBg}`}
              >
                <img
                  src={cover.src}
                  alt={cover.alt}
                  loading="lazy"
                  className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                    cover.fit === "cover"
                      ? "object-cover object-center"
                      : "object-contain"
                  }`}
                />
                {p.images.length > 1 && (
                  <span className="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-olive/85 text-cream shadow-xs pointer-events-none">
                    {p.images.length} Photos
                  </span>
                )}
              </div>

              {/* Category Badge & Action Hint */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full border border-olive/20 text-olive ${p.tagColor}`}
                >
                  {p.tag}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-cream border border-olive/20 text-olive/80">
                  AI-Assisted: {p.aiAssist}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-olive leading-snug">
                {p.title}
              </h3>
              <p className="text-xs font-semibold text-terracotta mt-1">
                {p.subtitle}
              </p>

              {/* Highlights */}
              <ul className="space-y-2 mt-3.5 text-sm text-olive/80 leading-relaxed">
                {p.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: p.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Footer: Stack Pills + Links + Details */}
              <div className="mt-auto pt-5 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cream border border-olive/20 text-olive/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-olive/15 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap gap-2">
                    {p.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-3.5 py-1.5 rounded-full border-[1.5px] transition-all ${
                          link.primary
                            ? "bg-sage text-cream border-olive hover:bg-terracotta"
                            : "bg-cream text-olive border-olive/30 hover:bg-olive hover:text-cream hover:border-olive"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openProject(p);
                    }}
                    className="text-xs font-semibold text-olive/70 group-hover:text-terracotta cursor-pointer transition-colors ml-auto"
                  >
                    {p.images.length > 1
                      ? `View Details (${p.images.length} pics) →`
                      : "View Details →"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-olive/65 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-cream w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border-2 border-olive p-4 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-block text-xs font-bold px-3 py-0.5 rounded-full border border-olive/20 text-olive ${selectedProject.tagColor}`}
                  >
                    {selectedProject.tag} · {selectedProject.year}
                  </span>
                  <span className="inline-block text-xs font-semibold px-3 py-0.5 rounded-full bg-oatmeal border border-olive/20 text-olive/80">
                    AI-Assisted: {selectedProject.aiAssist}
                  </span>
                  {hasMultipleImages && (
                    <span className="text-xs font-bold text-terracotta">
                      {activeImage + 1} / {modalImages.length}
                    </span>
                  )}
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-olive leading-tight">
                  {selectedProject.title}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-olive/60">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-oatmeal border border-olive/25 text-olive font-bold hover:bg-olive hover:text-cream transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Enlarged Image Gallery */}
            {currentImage && (
              <div className="mb-4">
                <div
                  className={`relative w-full rounded-2xl border border-olive/20 overflow-hidden flex items-center justify-center min-h-[220px] ${
                    currentImage.fit === "cover"
                      ? "bg-[#171B2A]"
                      : currentImage.frameBg
                  }`}
                >
                  <img
                    src={currentImage.src}
                    alt={currentImage.alt}
                    className="block w-auto max-w-full max-h-[56vh] object-contain"
                  />

                  {hasMultipleImages && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImage(
                            (prev) =>
                              (prev - 1 + modalImages.length) %
                              modalImages.length
                          )
                        }
                        aria-label="Previous image"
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
                          setActiveImage(
                            (prev) => (prev + 1) % modalImages.length
                          )
                        }
                        aria-label="Next image"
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

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-olive/70">
                    {currentImage.caption}
                  </p>
                  {hasMultipleImages && (
                    <div className="flex flex-wrap gap-2">
                      {modalImages.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveImage(idx)}
                          className={`px-3 py-1 rounded-full border-[1.5px] text-xs font-semibold transition cursor-pointer ${
                            activeImage === idx
                              ? "bg-sage text-cream border-olive shadow-[0_2px_0_#2C3528]"
                              : "bg-white text-olive border-olive/25 hover:border-olive"
                          }`}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Highlights & Stack */}
            <div className="bg-oatmeal/75 p-4 sm:p-5 rounded-2xl border border-olive/10 space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta mb-2">
                  Key Highlights
                </p>
                <ul className="space-y-2 text-sm text-olive/85 leading-relaxed">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: selectedProject.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-olive/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-olive/60">
                    {selectedProject.stackLabel} &amp; AI Assistance
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cream border border-olive/20 text-olive"
                      >
                        {tech}
                      </span>
                    ))}
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-butter/70 border border-olive/25 text-olive">
                      AI-Assisted: {selectedProject.aiAssist}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {selectedProject.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border-[1.5px] transition-all ${
                        link.primary
                          ? "bg-sage text-cream border-olive hover:bg-terracotta"
                          : "bg-cream text-olive border-olive/30 hover:bg-olive hover:text-cream hover:border-olive"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}