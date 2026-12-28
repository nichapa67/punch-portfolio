import React, { useEffect, useRef, useState } from "react";

const BOOTCAMP_HIGHLIGHTS = [
  {
    label: "Hands-on Project",
    text: "End-to-end data pipeline design and management—from ingesting data with Lakeflow Connect and building pipelines with Lakeflow Declarative Pipelines to deploying with Lakeflow Jobs.",
  },
  {
    label: "Data Management & Governance",
    text: "Data governance principles using Unity Catalog to apply data architecture concepts to real-world Data Science and IT work.",
  },
];

const BOOTCAMP_SCHEDULE = [
  { date: "Jan 8, 2027", label: "Online Orientation (MS Teams)" },
  {
    date: "Jan 16–17 & 23–24, 2027",
    label: "Workshops @ The Tara, Fl. B, Rooms 104–105",
  },
];

const COMSCI_HIGHLIGHTS = [
  "Registration & attendee check-in",
  "Welfare & participant support",
  "On-site event coordination",
];

const HACKATHON_STEPS = [
  {
    step: "01",
    title: "Learn SDGs",
    desc: "Studied Sustainable Development Goals to frame real community challenges.",
  },
  {
    step: "02",
    title: "Community Fieldwork",
    desc: "Visited Ban Yang Phatthana Village to gather insights directly from locals.",
  },
  {
    step: "03",
    title: "Pitch Solutions",
    desc: "Proposed practical, technology- and innovation-driven project ideas.",
  },
];

const HACKATHON_LINKS = [
  {
    label: "Event Overview",
    href: "https://www.instagram.com/p/DUM5CztE5OF/?img_index=1&knvt=YmNrZjM4YmkxanY1",
  },
  {
    label: "Event Intro",
    href: "https://www.instagram.com/p/DS6TCbrE2WV/?img_index=1&gwpx=MTgwMTljM3c5NGZtdQ%3D%3D",
  },
];

const SAB_HIGHLIGHTS = [
  "Coordinated cross-functionally to procure and manage facilities, logistics, and services for large-scale university events and attendees.",
  "Strengthened service-minded communication, systematic troubleshooting, and teamwork within a large multi-department organization.",
];

const SAB_TAGS = [
  "Equipment Prep",
  "Event Logistics",
  "On-Site Support",
  "10th Nontri Games",
];

const HACK_SLIDE_COUNT = 2;

export default function Activities() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [hackSlide, setHackSlide] = useState(0);
  const hackSliderRef = useRef(null);

  const scrollToHackSlide = (index) => {
    const container = hackSliderRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(index, HACK_SLIDE_COUNT - 1));
    const target = container.children[clamped];
    if (!target) return;
    container.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    setHackSlide(clamped);
  };

  const handleHackScroll = () => {
    const container = hackSliderRef.current;
    if (!container) return;
    const first = container.children[0];
    const second = container.children[1];
    if (!first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    if (step <= 0) return;
    const next = Math.round(container.scrollLeft / step);
    setHackSlide(Math.max(0, Math.min(next, HACK_SLIDE_COUNT - 1)));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPhoto(null);
    };
    if (selectedPhoto) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <section
      id="activities"
      className="scroll-mt-16 py-20 px-5 sm:px-8 bg-oatmeal/60 border-y border-olive/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-sage">
            03 — Activities
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-olive mt-1">
            Campus &amp; Community Moments
          </h2>
        </div>

        <div className="space-y-10">
          {/* ACTIVITY 01: Gosoft Academy
              Layout: Ticket Card + Staggered Dual Phone Frames (Right) */}
          <article className="bg-cream rounded-[2rem] border-2 border-olive shadow-[0_8px_0_#2C3528] overflow-hidden">
            {/* Ticket-style top bar */}
            <div className="px-5 sm:px-8 py-2.5 bg-butter/80 border-b-2 border-dashed border-olive/25 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest text-olive">
              <span>01 · Selected Bootcamp</span>
              <span>4-Day Onsite Program</span>
            </div>

            <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Story, Highlights & Schedule */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-butter border-[1.5px] border-olive text-olive">
                    Incoming Participant
                  </span>
                  <span className="text-xs font-bold text-terracotta tracking-wide">
                    JAN 2027
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-olive leading-tight">
                    <span className="block">Gosoft Academy</span>
                    <span className="block">AI Data Engineer Bootcamp</span>
                  </h3>
                  <p className="text-sm sm:text-base text-olive/80 leading-relaxed mt-3">
                    Selected to attend a 4-day onsite bootcamp focused on modern
                    data engineering workflows and enterprise data architecture.
                  </p>
                </div>

                {/* Program Highlights */}
                <div className="space-y-3 border-l-2 border-terracotta/60 pl-4">
                  {BOOTCAMP_HIGHLIGHTS.map((item) => (
                    <div key={item.label} className="space-y-0.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-terracotta">
                        {item.label}
                      </p>
                      <p className="text-xs sm:text-sm text-olive/80 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Compact Schedule Strip */}
                <div className="bg-oatmeal/75 rounded-2xl border border-olive/15 p-4 space-y-2.5">
                  {BOOTCAMP_SCHEDULE.map((slot) => (
                    <div
                      key={slot.date}
                      className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 text-xs sm:text-sm"
                    >
                      <span className="font-bold text-terracotta shrink-0">
                        {slot.date}
                      </span>
                      <span className="text-olive/80">{slot.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Staggered Vertical Screenshot Frames */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-5 items-center px-1 sm:px-2 pb-4 lg:pb-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: "/Activities/data1.jpg",
                      alt: "Gosoft Academy AI Data Engineer Bootcamp selection email",
                      caption: "Selection Email",
                      activity: "Gosoft Academy Bootcamp",
                    })
                  }
                  className="group relative text-left bg-olive p-1.5 sm:p-2 rounded-[1.4rem] sm:rounded-[1.6rem] shadow-[0_10px_22px_rgba(44,53,40,0.2)] -rotate-2 hover:rotate-0 hover:-translate-y-1.5 hover:z-20 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="block w-10 h-1 rounded-full bg-cream/35 mx-auto mb-1.5"
                  />
                  <div className="w-full aspect-[9/16] rounded-[0.95rem] sm:rounded-[1.1rem] overflow-hidden bg-white">
                    <img
                      src="/Activities/data1.jpg"
                      alt="Gosoft Academy AI Data Engineer Bootcamp selection email"
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-2 mb-0.5 text-center text-[10px] sm:text-xs font-semibold text-cream truncate px-1">
                    Selection Email
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: "/Activities/data2.jpg",
                      alt: "Microsoft Forms confirmation screenshot for bootcamp attendance",
                      caption: "RSVP Confirmed",
                      activity: "Gosoft Academy Bootcamp",
                    })
                  }
                  className="group relative text-left mt-8 sm:mt-12 bg-olive p-1.5 sm:p-2 rounded-[1.4rem] sm:rounded-[1.6rem] shadow-[0_10px_22px_rgba(44,53,40,0.2)] rotate-2 hover:rotate-0 hover:-translate-y-1.5 hover:z-20 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="block w-10 h-1 rounded-full bg-cream/35 mx-auto mb-1.5"
                  />
                  <div className="w-full aspect-[4/5] rounded-[0.95rem] sm:rounded-[1.1rem] overflow-hidden bg-white">
                    <img
                      src="/Activities/data2.jpg"
                      alt="Microsoft Forms confirmation screenshot for bootcamp attendance"
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-2 mb-0.5 text-center text-[10px] sm:text-xs font-semibold text-cream truncate px-1">
                    RSVP Confirmed
                  </p>
                </button>
              </div>
            </div>
          </article>

          {/* ACTIVITY 02: Big Family ComSci
              Layout: Scrapbook Collage (Left) + Editorial Checklist (Right) */}
          <article className="bg-cream/90 rounded-[2rem] border-2 border-olive/20 hover:border-olive transition-colors p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Landscape Photo + Overlapping Taped Polaroid */}
              <div className="lg:col-span-7 relative pb-14 sm:pb-20 lg:pb-16 pr-2 sm:pr-5">
                {/* Main Landscape Photo (cs1.JPG) */}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: "/Activities/cs1.JPG",
                      alt: "Punch working at the registration desk during Big Family ComSci",
                      caption: "Registration Desk",
                      activity: "Big Family ComSci",
                    })
                  }
                  className="group relative block w-full bg-[#FBF8F1] p-2.5 sm:p-3 rounded-xl border-2 border-olive/25 hover:border-olive shadow-[0_10px_22px_rgba(44,53,40,0.12)] -rotate-1 hover:rotate-0 transition-all duration-300 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="washi-tape absolute -top-3 left-6 sm:left-10 w-20 sm:w-24 h-5 -rotate-3 rounded-[2px] z-10 pointer-events-none"
                  />
                  <div className="w-full aspect-[3/2] overflow-hidden rounded-md bg-oatmeal">
                    <img
                      src="/Activities/cs1.JPG"
                      alt="Punch working at the registration desk during Big Family ComSci"
                      loading="lazy"
                      className="w-full h-full object-cover object-[18%_25%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </button>

                {/* Overlapping Polaroid Inset (cs2.jpg) */}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: "/Activities/cs2.jpg",
                      alt: "Hand-drawn red staff name tag from Big Family ComSci",
                      caption: "Staff Punch!",
                      activity: "Big Family ComSci",
                    })
                  }
                  className="group absolute bottom-0 right-1 sm:right-2 w-28 sm:w-40 md:w-44 bg-[#FBF8F1] p-2 pb-3 sm:p-2.5 sm:pb-4 rounded-md border-2 border-olive shadow-[0_8px_18px_rgba(44,53,40,0.2)] rotate-6 hover:rotate-0 hover:-translate-y-1.5 hover:z-30 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer z-20"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-14 h-4 bg-terracotta/55 -rotate-2 rounded-[2px] pointer-events-none"
                  />
                  <div className="w-full aspect-[4/5] overflow-hidden rounded-[2px] bg-oatmeal">
                    <img
                      src="/Activities/cs2.jpg"
                      alt="Hand-drawn red staff name tag from Big Family ComSci"
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-1.5 sm:mt-2 font-hand text-base sm:text-xl font-bold text-olive leading-none text-center truncate">
                    Staff Punch!
                  </p>
                </button>
              </div>

              {/* Right: Editorial Details & Role Checklist */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-terracotta/20 border-[1.5px] border-olive/30 text-olive">
                    Welfare Staff
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-olive/60">
                    2026
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-olive leading-tight">
                    Big Family ComSci
                  </h3>
                  <p className="text-sm sm:text-base text-olive/80 leading-relaxed mt-3">
                    Served as Welfare Staff for the Computer Science student
                    bonding event, supporting smooth operations and taking care
                    of fellow students throughout the day.
                  </p>
                </div>

                <ul className="space-y-2.5 pt-1">
                  {COMSCI_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-medium text-olive/90"
                    >
                      <span className="w-5 h-5 rounded-full bg-sage text-cream flex items-center justify-center text-[11px] shrink-0">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-olive/55 pt-1">
                  Click either photo to inspect full size
                </p>
              </div>
            </div>
          </article>

          {/* ACTIVITY 03: Hackathon Smo Artsci Club 2025
              Layout: Field Journal Spread (Top Header + Links + 3-Step Strip, Bottom Photo Pair) */}
          <article className="relative bg-sage-light/60 rounded-2xl border-2 border-olive/30 hover:border-olive transition-colors p-5 sm:p-8 lg:p-10">
            {/* Folder-style corner tab */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-dashed border-olive/30">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-sage border-[1.5px] border-olive/40 text-cream">
                  Participant
                </span>
                <span className="text-xs font-semibold text-olive/80">
                  Ban Yang Phatthana Village
                </span>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-olive/75">
                2026
              </span>
            </div>

            {/* Top Editorial Title + Description & Links Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-7">
              <div className="lg:col-span-6">
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-olive leading-tight">
                  Hackathon Smo Artsci Club{" "}
                  <span className="font-playful text-[0.82em] font-thin">
                    2025
                  </span>
                </h3>
              </div>
              <div className="lg:col-span-6 space-y-3.5">
                <div className="flex flex-wrap gap-2.5">
                  {HACKATHON_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-cream border-[1.5px] border-olive/25 text-olive hover:bg-sage hover:text-cream hover:border-olive transition-all shadow-xs"
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle 3-Step Horizontal Journey Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
              {HACKATHON_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-cream/95 rounded-2xl border border-olive/20 p-4 flex sm:flex-col items-start gap-3 sm:gap-1.5"
                >
                  <span className="w-8 h-8 rounded-xl bg-sage-light/60 border border-olive/25 text-xs font-bold text-olive flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-olive leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-olive/75 leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Archival Photo Pair (Swipeable with arrows on mobile, side-by-side on landscape) */}
            <div className="relative bg-cream/75 rounded-2xl border border-dashed border-olive/30 p-3.5 sm:p-5">
              {/* Previous Arrow (mobile only) */}
              <button
                type="button"
                onClick={() => scrollToHackSlide(hackSlide - 1)}
                disabled={hackSlide === 0}
                aria-label="Previous photo"
                className="sm:hidden absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-cream border-[1.5px] border-olive/45 text-olive shadow-md flex items-center justify-center transition active:scale-95 disabled:opacity-35 disabled:cursor-default cursor-pointer"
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
                onClick={() => scrollToHackSlide(hackSlide + 1)}
                disabled={hackSlide === HACK_SLIDE_COUNT - 1}
                aria-label="Next photo"
                className="sm:hidden absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-cream border-[1.5px] border-olive/45 text-olive shadow-md flex items-center justify-center transition active:scale-95 disabled:opacity-35 disabled:cursor-default cursor-pointer"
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
                ref={hackSliderRef}
                onScroll={handleHackScroll}
                className="relative flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain gap-4 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:gap-5 sm:py-0 sm:overflow-visible"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: "/Activities/Hack1.jpg",
                      alt: "Group photo with the Ban Yang Phatthana Village community from @smo.artsci.ku Instagram",
                      caption: "Fieldwork at Ban Yang Phatthana",
                      activity: "Hackathon Smo Artsci Club 2025",
                    })
                  }
                  className="group shrink-0 w-full snap-center sm:w-auto sm:shrink text-left bg-[#FBF8F1] p-2.5 sm:p-3 rounded-xl border-[1.5px] border-olive/20 sm:hover:border-olive shadow-xs sm:hover:shadow-[0_6px_0_#2C3528] sm:hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-olive/60 mb-2 px-0.5">
                    <span className="uppercase tracking-wider">Pic. 01</span>
                    <span>@smo.artsci.ku</span>
                  </div>
                  <div className="w-full aspect-[5/4] overflow-hidden rounded-lg bg-oatmeal border border-olive/10">
                    <img
                      src="/Activities/Hack1.jpg"
                      alt="Group photo with the Ban Yang Phatthana Village community from @smo.artsci.ku Instagram"
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm font-semibold text-olive px-0.5">
                    Village Community Group Photo
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: "/Activities/Hack2.jpg",
                      alt: "Indoor group photo of Hackathon participants from @smo.artsci.ku Instagram",
                      caption: "Hackathon Cohort & Pitch Day",
                      activity: "Hackathon Smo Artsci Club 2025",
                    })
                  }
                  className="group shrink-0 w-full snap-center sm:w-auto sm:shrink text-left bg-[#FBF8F1] p-2.5 sm:p-3 rounded-xl border-[1.5px] border-olive/20 sm:hover:border-olive shadow-xs sm:hover:shadow-[0_6px_0_#2C3528] sm:hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-olive/60 mb-2 px-0.5">
                    <span className="uppercase tracking-wider">Pic. 02</span>
                    <span>@smo.artsci.ku</span>
                  </div>
                  <div className="w-full aspect-[5/4] overflow-hidden rounded-lg bg-oatmeal border border-olive/10">
                    <img
                      src="/Activities/Hack2.jpg"
                      alt="Indoor group photo of Hackathon participants from @smo.artsci.ku Instagram"
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm font-semibold text-olive px-0.5">
                    Workshop &amp; Closing Session
                  </p>
                </button>
              </div>
            </div>

            {/* Mobile pagination dots + hint */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex sm:hidden items-center gap-1.5" aria-label="Slide indicator">
                {[0, 1].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToHackSlide(idx)}
                    aria-label={`Go to photo ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      hackSlide === idx
                        ? "w-5 bg-olive"
                        : "w-2 bg-olive/30 hover:bg-olive/50"
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] text-olive/75 ml-auto text-right">
                <span className="sm:hidden">Swipe or tap arrows · Tap photo to zoom</span>
                <span className="hidden sm:inline">
                  Click either photo to view full post screenshot
                </span>
              </p>
            </div>
          </article>

          {/* ACTIVITY 04: Student Administrative Board (SAB)
              Layout: Deep Olive Feature Board + Asymmetric 4-Photo Bento Mosaic */}
          <article className="bg-olive text-cream rounded-[2rem] border-2 border-olive shadow-[0_8px_0_#7C8B64] p-5 sm:p-8 lg:p-10">
            {/* Header Row */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 pb-6 border-b border-cream/15">
              <div className="space-y-3.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-sage-light text-olive">
                    Welfare Staff
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-butter">
                    2024
                  </span>
                </div>
                <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-cream leading-tight">
                  Student Administrative Board (SAB)
                </h3>
                <ul className="space-y-2 text-sm sm:text-base text-cream/85 leading-relaxed">
                  {SAB_HIGHLIGHTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-butter shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 lg:justify-end lg:max-w-xs shrink-0">
                {SAB_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-semibold px-3 py-1 rounded-full bg-cream/10 border border-cream/25 text-cream/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Asymmetric 4-Photo Bento Mosaic */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
              {/* Left 7 cols: Wide top photo + 2 side-by-side bottom photos */}
              <div className="lg:col-span-7 flex flex-col gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: "/Activities/SAB1.jpg",
                      alt: "SAB staff group photo at The First SAB orientation event",
                      caption: "The First SAB! Staff Event",
                      activity: "Student Administrative Board",
                    })
                  }
                  className="group relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-cream/20 hover:border-butter transition-colors cursor-pointer"
                >
                  <img
                    src="/Activities/SAB1.jpg"
                    alt="SAB staff group photo at The First SAB orientation event"
                    loading="lazy"
                    className="w-full h-full object-cover object-[50%_55%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive/90 via-olive/40 to-transparent p-3.5 sm:p-4 text-left">
                    <p className="text-xs sm:text-sm font-semibold text-cream">
                      The First SAB! Staff Orientation
                    </p>
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedPhoto({
                        src: "/Activities/SAB2.jpg",
                        alt: "Candles arranged to spell WELCOME TO SAB on the hall floor",
                        caption: "Welcome to SAB Night",
                        activity: "Student Administrative Board",
                      })
                    }
                    className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-cream/20 hover:border-butter transition-colors cursor-pointer"
                  >
                    <img
                      src="/Activities/SAB2.jpg"
                      alt="Candles arranged to spell WELCOME TO SAB on the hall floor"
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive/90 via-olive/35 to-transparent p-3 text-left">
                      <p className="text-[11px] sm:text-xs font-semibold text-cream truncate">
                        Welcome to SAB
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedPhoto({
                        src: "/Activities/SAB4.png",
                        alt: "Group photo at the 10th Nontri Games at Kasetsart University Kamphaeng Saen Campus",
                        caption: "10th Nontri Games",
                        activity: "Student Administrative Board",
                      })
                    }
                    className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-cream/20 hover:border-butter transition-colors cursor-pointer"
                  >
                    <img
                      src="/Activities/SAB4.png"
                      alt="Group photo at the 10th Nontri Games at Kasetsart University Kamphaeng Saen Campus"
                      loading="lazy"
                      className="w-full h-full object-cover object-[48%_50%] transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive/90 via-olive/35 to-transparent p-3 text-left">
                      <p className="text-[11px] sm:text-xs font-semibold text-cream truncate">
                        10th Nontri Games
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Right 5 cols: Full-height Staff ID Badge portrait */}
              <div className="lg:col-span-5 flex">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhoto({
                      src: "/Activities/SAB3.jpg",
                      alt: "SAB KPS Student Administrative Board staff ID badge",
                      caption: "SAB KPS Staff Badge",
                      activity: "Student Administrative Board",
                    })
                  }
                  className="group relative w-full max-w-[300px] mx-auto aspect-[4/5] lg:max-w-none lg:mx-0 lg:aspect-auto lg:h-full min-h-[260px] rounded-2xl overflow-hidden border border-cream/20 hover:border-butter transition-colors cursor-pointer"
                >
                  <img
                    src="/Activities/SAB3.jpg"
                    alt="SAB KPS Student Administrative Board staff ID badge"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-olive/90 via-olive/40 to-transparent p-3.5 sm:p-4 text-left">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-butter text-olive mb-1">
                      Aug 2024
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-cream">
                      SAB KPS Staff Badge
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <p className="text-[11px] text-cream/55 text-right mt-3.5">
              Click any photo to view full size
            </p>
          </article>
        </div>
      </div>

      {/* Full-Size Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-olive/65 backdrop-blur-xs"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative bg-[#FBF8F1] p-3 sm:p-4 pb-5 rounded-2xl border-2 border-olive shadow-2xl w-fit max-w-[92vw] sm:max-w-3xl"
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
              className="block max-h-[76vh] w-auto max-w-full object-contain rounded-lg bg-oatmeal/40"
            />
            <div className="mt-3 px-1 min-w-[220px] flex flex-wrap items-center justify-between gap-2">
              <p className="font-hand text-2xl sm:text-3xl font-bold text-olive leading-none">
                {selectedPhoto.caption}
              </p>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-butter border border-olive/25 text-olive">
                {selectedPhoto.activity}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}