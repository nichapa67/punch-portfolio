import React from "react";

const EMAIL = "nichapa.du@ku.th";
const GITHUB_NAME = "nichapa67";
const GITHUB_URL = "https://github.com/nichapa67";

const PHONES = [
  {
    label: "Primary",
    display: "086-775-3888",
    raw: "0867753888",
    toastLabel: "เบอร์โทร",
  },
  {
    label: "Backup",
    display: "089-147-6660",
    raw: "0891476660",
    toastLabel: "เบอร์สำรอง",
  },
];

export default function Contact({ onShowToast }) {
  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast?.(`คัดลอก${label}เรียบร้อยแล้ว!`);
    } catch {
      onShowToast?.(`ไม่สามารถคัดลอก${label}ได้ กรุณาคัดลอกเอง`);
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-16 py-20 px-5 sm:px-8 cork-surface border-t-2 border-olive/20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            06 — Contact
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-olive">
            Get in Touch
          </h2>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {/* Gmail Card */}
          <div className="bg-cream rounded-3xl border-2 border-olive shadow-[0_6px_0_#2C3528] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-terracotta/20 border-[1.5px] border-olive/25 text-olive flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                  Gmail
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="block font-semibold text-base text-olive hover:text-terracotta transition break-all mt-0.5"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(EMAIL, "อีเมล")}
              className="w-full bg-olive text-cream text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-terracotta transition cursor-pointer"
            >
              Copy Email
            </button>
          </div>

          {/* GitHub Card */}
          <div className="bg-cream rounded-3xl border-2 border-olive shadow-[0_6px_0_#2C3528] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-sage-light/50 border-[1.5px] border-olive/25 text-olive flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sage">
                  GitHub
                </p>
                <p className="font-semibold text-base text-olive mt-0.5 truncate">
                  {GITHUB_NAME}
                </p>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs text-olive/70 hover:text-terracotta underline decoration-dotted break-all mt-0.5 transition"
                >
                  github.com/{GITHUB_NAME}
                </a>
              </div>
            </div>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center bg-sage text-cream text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-terracotta transition"
            >
              Open GitHub ↗
            </a>
          </div>

          {/* Phone Card */}
          <div className="sm:col-span-2 lg:col-span-1 bg-cream rounded-3xl border-2 border-olive shadow-[0_6px_0_#2C3528] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-butter/80 border-[1.5px] border-olive/25 text-olive flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-olive/70">
                  Phone
                </p>
                {PHONES.map((phone) => (
                  <div
                    key={phone.raw}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wide text-olive/55 leading-none">
                        {phone.label}
                      </span>
                      <a
                        href={`tel:${phone.raw}`}
                        className="block font-semibold text-sm text-olive hover:text-terracotta transition mt-0.5 whitespace-nowrap"
                      >
                        {phone.display}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(phone.raw, phone.toastLabel)}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-oatmeal border border-olive/25 text-olive hover:bg-olive hover:text-cream transition cursor-pointer shrink-0"
                    >
                      Copy
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-olive/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-olive/65">
          <p>
            2026 Nichapa Dumripattanasakul — Built with React &amp; Tailwind CSS.
          </p>
          <a href="#home" className="hover:text-olive underline decoration-dotted">
            Back to Home ↑
          </a>
        </div>
      </div>
    </footer>
  );
}