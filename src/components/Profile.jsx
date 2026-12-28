import React, { useState } from "react";

const EDUCATION = [
  {
    period: "2024 — Present",
    school: "Kasetsart University\nKamphaeng Saen Campus",
    detail: "Bachelor of Science in Computer Science (3rd Year)",
    meta: "GPAX 3.83 • Faculty of Liberal Arts and Science",
    dot: "bg-terracotta",
  },
  {
    period: "2020 — 2023",
    school: "Suksanari School",
    detail:
      "Enrichment Program of Science, Mathematics, Technology, and Environment (SMTE)",
    meta: "GPAX 3.91",
    dot: "bg-sage",
  },
];

const GALLERY_PHOTOS = [
  {
    src: "/Profile/pic1.jpg",
    alt: "Punch with friends at a university activity",
    caption: "Freshy Moments",
    tag: "Activity",
    rot: "-rotate-2",
    tape: "bg-kraft/65 -rotate-3",
    position: "object-[42%_42%]",
  },
  {
    src: "/Profile/pic2.jpg",
    alt: "Punch wearing the Kasetsart University student uniform",
    caption: "KU Student Life",
    tag: "Uniform",
    rot: "rotate-2",
    tape: "bg-sage-light/70 rotate-2",
    position: "object-[50%_20%]",
  },
  {
    src: "/Profile/pic3.jpg",
    alt: "Punch in a casual outfit with a KU polo shirt and tote bag",
    caption: "Everyday Style",
    tag: "Campus",
    rot: "-rotate-1",
    tape: "bg-terracotta/45 -rotate-2",
    position: "object-[50%_28%]",
  },
  {
    src: "/Profile/pic4.jpg",
    alt: "Punch wearing the Computer Science workshop shirt",
    caption: "ComSci Jacket",
    tag: "CS KU",
    rot: "rotate-1",
    tape: "bg-slate-blue/65 rotate-3",
    position: "object-[50%_32%]",
  },
];

export default function Profile() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section
      id="profile"
      className="scroll-mt-16 py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
              01 — Profile
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-olive mt-1">
              Computer Science Student
            </h2>
          </div>

          <p className="text-olive/80 leading-relaxed">
            I&apos;m Nichapa Dumripattanasakul (Punch), a third-year Computer
            Science student at Kasetsart University with a strong interest in
            technology and software development. I have a solid foundation in
            programming, database management, and web application development,
            which I have applied through hands-on academic and personal
            projects. I am a quick learner with strong analytical thinking,
            problem-solving, and teamwork skills. I am eager to apply my
            technical knowledge, explore new technologies, and gain practical
            experience while contributing to a professional team.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <span className="px-3.5 py-1.5 rounded-full bg-butter border-[1.5px] border-olive text-xs font-semibold text-olive shadow-[0_3px_0_#2C3528]">
              Scholarship Recipient (5 A&apos;s / 4 Semesters)
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-sage border-[1.5px] border-olive text-xs font-semibold text-cream shadow-[0_3px_0_#2C3528]">
              Kamphaeng Saen, Nakhon Pathom
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-oatmeal rounded-3xl p-6 sm:p-7 border-2 border-olive/15 relative">
          <div className="washi-tape w-20 h-5 absolute -top-2.5 right-8 rotate-3 rounded-xs" />
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-olive mb-5">
            Education
          </h3>
          <div className="border-l-2 border-kraft/60 pl-5 space-y-6">
            {EDUCATION.map((edu) => (
              <div key={edu.school} className="relative">
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 border-oatmeal absolute -left-[27px] top-1 ${edu.dot}`}
                />
                <span className="text-xs font-bold text-terracotta block">
                  {edu.period}
                </span>
                <h4 className="font-bold text-olive text-sm sm:text-base mt-0.5 whitespace-pre-line">
                  {edu.school}
                </h4>
                <p className="text-sm text-olive/80 mt-0.5">{edu.detail}</p>
                <p className="text-xs text-olive/65 mt-1">{edu.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SCRAPBOOK PHOTO GALLERY */}
      <div className="mt-16 pt-12 border-t border-dashed border-kraft/60">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sage">
              Snapshots
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-olive mt-0.5">
              A Little Glimpse of Me
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-olive/65">
            Click any photo to view full size
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className={`group relative text-left bg-[#FBF8F1] p-2.5 sm:p-3 pb-4 sm:pb-5 rounded-md border-2 border-olive/20 hover:border-olive shadow-[0_8px_18px_rgba(44,53,40,0.12)] hover:shadow-[0_10px_0_#2C3528] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:rotate-0 hover:z-20 cursor-pointer ${photo.rot}`}
            >
              {/* เทปกาวด้านบนกรอบ */}
              <span
                aria-hidden="true"
                className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-5 rounded-[2px] shadow-xs backdrop-blur-[1px] z-10 pointer-events-none ${photo.tape}`}
              />

              {/* รูปถ่าย */}
              <div className="w-full aspect-square overflow-hidden rounded-[2px] bg-oatmeal border border-olive/10">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${photo.position}`}
                />
              </div>

              {/* ข้อความใต้รูปสไตล์โพลารอยด์ */}
              <div className="mt-3 px-0.5 flex items-center justify-between gap-2">
                <span className="font-hand text-xl sm:text-2xl font-bold text-olive leading-none truncate">
                  {photo.caption}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-oatmeal border border-olive/15 text-olive/70 shrink-0">
                  {photo.tag}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal แสดงรูปขนาดเต็มแบบไม่ครอป */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-olive/60 backdrop-blur-xs"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative bg-[#FBF8F1] p-3 sm:p-4 pb-5 rounded-xl border-2 border-olive shadow-2xl w-fit max-w-[92vw] sm:max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
              className="absolute -top-3.5 -right-3.5 w-9 h-9 rounded-full bg-cream border-2 border-olive text-olive font-bold hover:bg-olive hover:text-cream transition cursor-pointer shadow-sm"
            >
              ✕
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="block max-h-[75vh] w-auto max-w-full object-contain rounded-md bg-oatmeal/40"
            />
            <div className="mt-3 px-1 min-w-[220px] flex items-center justify-between gap-3">
              <p className="font-hand text-2xl sm:text-3xl font-bold text-olive leading-none">
                {selectedPhoto.caption}
              </p>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-butter border border-olive/25 text-olive shrink-0">
                {selectedPhoto.tag}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}