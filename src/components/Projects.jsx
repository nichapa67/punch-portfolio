import React, { useState } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "PartySong",
    tag: "Full-Stack Web",
    tagColor: "bg-butter",
    year: "2026",
    summary:
      "Real-time collaborative YouTube music queue web app with room codes, QR sharing, and Fair Queue rotation.",
    overview:
      "Built with Vue.js, Pinia, Tailwind CSS, NestJS, WebSockets, and Neon PostgreSQL deployed on Vercel and Render.",
    accent: "#C96548",
    bg: "#EDE4D3",
  },
  {
    id: 2,
    title: "Art List — Comic Avenue 11",
    tag: "React + Firebase",
    tagColor: "bg-sage-light/40",
    year: "2026",
    summary:
      "Interactive booth map, bilingual TH/EN toggle, buyer wishlist, and seller POS dashboard.",
    overview:
      "Full-stack React, Vite, Tailwind CSS, and Firebase (Firestore, Auth, Hosting) web application for event attendees and artists.",
    accent: "#7C8B64",
    bg: "#E8E3D5",
  },
  {
    id: 3,
    title: "Student Success Prediction",
    tag: "Machine Learning",
    tagColor: "bg-terracotta/20",
    year: "2026",
    summary:
      "Classification project benchmarking KNN and Naive Bayes models with EDA and class-imbalance handling.",
    overview:
      "Developed in Python using Pandas, NumPy, Scikit-learn, and Jupyter Notebook.",
    accent: "#C6A477",
    bg: "#F1E8D8",
  },
  {
    id: 4,
    title: "Museum Management System",
    tag: "System Analysis & UX",
    tagColor: "bg-slate-blue/30",
    year: "2026",
    summary:
      "Level 0 DFD, data dictionaries (33 flows / 25 stores), ER diagrams, and role-based Figma UI mockups.",
    overview:
      "End-to-end system analysis and design combining structured documentation with clean UI workflows.",
    accent: "#8FAABA",
    bg: "#E6EAE8",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((p, idx) => (
          <article
            key={p.id}
            onClick={() => setSelectedProject(p)}
            className="group cursor-pointer relative bg-oatmeal/90 rounded-3xl border-2 border-olive/20 hover:border-olive p-6 transition-all hover:-translate-y-1.5 hover:shadow-[0_10px_0_#2C3528]"
          >
            <div className="absolute -top-3.5 left-6 px-3.5 py-0.5 rounded-t-xl bg-kraft border-t-2 border-x-2 border-olive/25 text-[11px] font-bold text-olive">
              0{idx + 1} · {p.year}
            </div>

            <div
              className="w-full h-44 rounded-2xl border border-olive/15 mb-5 flex items-center justify-center relative"
              style={{ backgroundColor: p.bg }}
            >
              <div className="washi-tape w-16 h-4 absolute top-3 left-1/2 -translate-x-1/2 -rotate-2 rounded-xs" />
              <div className="w-48 bg-cream rounded-xl border border-olive/20 p-4 shadow-md group-hover:scale-105 transition-transform">
                <div className="flex gap-1.5 mb-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: p.accent }}
                  />
                  <span className="w-2.5 h-2.5 rounded-full bg-kraft/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-sage/50" />
                </div>
                <div className="h-3 w-3/4 rounded-full bg-olive/80 mb-2" />
                <div className="h-2 w-1/2 rounded-full bg-olive/25" />
              </div>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border border-olive/20 ${p.tagColor}`}
              >
                {p.tag}
              </span>
              <span className="text-xs font-semibold text-olive/60 group-hover:text-terracotta">
                Read More →
              </span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-olive">
              {p.title}
            </h3>
            <p className="text-sm text-olive/75 mt-1.5">{p.summary}</p>
          </article>
        ))}
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-olive/50 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-cream w-full max-w-xl rounded-3xl border-2 border-olive p-6 sm:p-8 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-oatmeal hover:bg-olive hover:text-cream transition cursor-pointer"
            >
              ✕
            </button>
            <span
              className={`inline-block text-xs font-bold px-3 py-1 rounded-full border border-olive/20 mb-3 ${selectedProject.tagColor}`}
            >
              {selectedProject.tag} · {selectedProject.year}
            </span>
            <h3 className="font-editorial text-3xl font-semibold text-olive mb-3">
              {selectedProject.title}
            </h3>
            <p className="text-sm text-olive/80 leading-relaxed mb-3">
              {selectedProject.summary}
            </p>
            <p className="text-sm text-olive/70 bg-oatmeal/70 p-4 rounded-2xl border border-olive/10">
              {selectedProject.overview}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}