import React, { useRef, useState } from "react";

const TECH_GROUPS = [
  {
    category: "Programming Languages",
    bg: "bg-butter/70",
    span: "md:col-span-1 lg:col-span-4",
    items: ["Python", "JavaScript", "TypeScript", "Java", "C", "SQL"],
  },
  {
    category: "Web Development",
    bg: "bg-white",
    span: "md:col-span-1 lg:col-span-8",
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "NestJS",
      "Three.js (WebGL)",
      "WebSockets",
    ],
  },
  {
    category: "Databases & Cloud",
    bg: "bg-slate-blue/30",
    span: "md:col-span-1 lg:col-span-4",
    items: ["PostgreSQL", "MySQL", "Supabase", "Firebase"],
  },
  {
    category: "Data Science & Engineering",
    bg: "bg-sage-light/40",
    span: "md:col-span-1 lg:col-span-4",
    items: [
      "PySpark",
      "Databricks",
      "Pandas",
      "Scikit-Learn",
      "Machine Learning",
    ],
  },
  {
    category: "Tools & Testing",
    bg: "bg-terracotta/15",
    span: "md:col-span-2 lg:col-span-4",
    items: [
      "GitHub",
      "VS Code",
      "Figma",
      "Blender",
      "Cisco Packet Tracer",
      "Postman",
      "Bruno",
      "k6",
    ],
  },
];

const SOFT_SKILLS = [
  "Analytical Thinking",
  "Problem Solving",
  "Teamwork & Collaboration",
  "Communication",
  "Adaptability",
];

const LANGUAGES = [
  { name: "Thai", level: "Native", badge: "bg-butter text-olive" },
  { name: "English", level: "Basic", badge: "bg-sage-light text-olive" },
];

export default function Skills() {
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null);

  const scrollToSlide = (index) => {
    const container = sliderRef.current;
    if (!container) return;
    const total = TECH_GROUPS.length;
    const wrapped = ((index % total) + total) % total;
    const target = container.children[wrapped];
    if (!target) return;
    container.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    setActiveSlide(wrapped);
  };

  const handleScroll = () => {
    const container = sliderRef.current;
    if (!container) return;
    const first = container.children[0];
    const second = container.children[1];
    if (!first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    if (step <= 0) return;
    const next = Math.round(container.scrollLeft / step);
    setActiveSlide(Math.max(0, Math.min(next, TECH_GROUPS.length - 1)));
  };

  return (
    <section
      id="skills"
      className="scroll-mt-16 py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
          04 — Skills
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-olive mt-1">
          Technical &amp; Soft Skills
        </h2>
      </div>

      {/* Technical Skills Toolkit (5 Groups — swipeable on mobile, grid on md+) */}
      <div className="mb-5">
        <div className="relative">
          {/* Previous Arrow (mobile only) */}
          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide - 1)}
            aria-label="Previous skill category"
            className="md:hidden absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-cream border-[1.5px] border-olive/45 text-olive shadow-md flex items-center justify-center transition active:scale-95 cursor-pointer"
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

          {/* Next Arrow (mobile only) */}
          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide + 1)}
            aria-label="Next skill category"
            className="md:hidden absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-cream border-[1.5px] border-olive/45 text-olive shadow-md flex items-center justify-center transition active:scale-95 cursor-pointer"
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

          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="relative flex items-stretch overflow-x-auto snap-x snap-mandatory overscroll-x-contain gap-4 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 lg:grid-cols-12 md:gap-5 md:py-0 md:overflow-visible"
          >
            {TECH_GROUPS.map((group) => (
              <div
                key={group.category}
                className={`shrink-0 w-full snap-center md:w-auto md:shrink bg-oatmeal rounded-3xl p-5 sm:p-6 border-2 border-olive/15 hover:border-olive/40 transition-colors ${group.span}`}
              >
                <h3 className="font-editorial text-2xl font-semibold text-olive mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((tool) => (
                    <span
                      key={tool}
                      className={`px-3.5 py-1.5 rounded-full border-[1.5px] border-olive text-xs font-semibold text-olive shadow-[0_3px_0_#2C3528] ${group.bg}`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile pagination dots & slide counter */}
        <div className="mt-3 flex md:hidden items-center justify-between gap-2 px-1">
          <div
            className="flex items-center gap-1.5"
            aria-label="Skill category slide indicator"
          >
            {TECH_GROUPS.map((group, idx) => (
              <button
                key={group.category}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to ${group.category}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === idx
                    ? "w-5 bg-olive"
                    : "w-2 bg-olive/30 hover:bg-olive/50"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold text-olive/65">
            {activeSlide + 1} / {TECH_GROUPS.length}
          </span>
        </div>
      </div>

      {/* Soft Skills & Languages Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
        <div className="relative bg-cream rounded-3xl p-5 sm:p-6 border-2 border-olive/20 hover:border-olive/45 transition-colors md:col-span-1 lg:col-span-8">
          <h3 className="font-editorial text-2xl font-semibold text-olive mb-4">
            Soft Skills
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {SOFT_SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-1.5 rounded-full bg-sage border-[1.5px] border-olive text-xs font-semibold text-cream shadow-[0_3px_0_#2C3528]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-olive text-cream rounded-3xl p-5 sm:p-6 border-2 border-olive shadow-[0_6px_0_#7C8B64] md:col-span-1 lg:col-span-4 flex flex-col justify-center">
          <h3 className="font-editorial text-2xl font-semibold text-cream mb-4">
            Languages
          </h3>
          <div className="space-y-2.5">
            {LANGUAGES.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between gap-3 px-4 py-2 rounded-2xl bg-cream/10 border border-cream/20"
              >
                <span className="text-sm font-semibold text-cream">
                  {lang.name}
                </span>
                <span
                  className={`text-[11px] font-bold px-3 py-0.5 rounded-full border border-olive/40 ${lang.badge}`}
                >
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}