import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck } from "lucide-react";
import hero1 from "../../../assets/home/hero.jpg";
import hero2 from "../../../assets/home/hero.jpg";
import hero3 from "../../../assets/home/hero.jpg";


/* Put these images in /public/images (or change the paths / import them from src/assets).
   Keep 1 to 5 entries. The dots follow this list automatically. */
const slides = [hero1,hero2,hero3
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Auto-play every 5 seconds
  useEffect(() => {
    const id = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-gray-100">
      {/* Background slides (cross-fade) */}
      {slides.map((src, i) => (
  <img
    key={src}
    src={src}
    alt=""
    aria-hidden="true"
    className={`absolute inset-0 -z-20 h-full w-full object-cover object-[center_35%] transition-opacity duration-1000 ease-in-out ${
  i === current ? "opacity-100" : "opacity-0"
}`}
  />
))}
      {/* White wash: stronger on the left (and on mobile) so the text stays readable */}
     
<div className="absolute inset-0 -z-10 bg-[#F0F4F8]/50" />

<div className="absolute inset-0 -z-10 bg-linear-to-r from-[#F0F4F8]/80 via-[#F0F4F8]/50 to-transparent" />

{/* Content */}
<div className="mx-auto flex min-h-auto flex-col justify-center px-3 py-8 sm:min-h-auto sm:px-8 sm:py-14 lg:min-h-auto lg:px-[51px]">

  {/* Badge */}
  <span className="inline-flex w-fit max-w-full items-center leading-[14px] jakarta gap-1 rounded-[6px] bg-[#FECB00] px-2.5 py-1 text-[9px] font-[700] uppercase tracking-[0.3px] text-[#6E5700] sm:px-4 sm:text-[12px] sm:leading-[16px] sm:tracking-[0.6px]">
    <svg className="shrink-0" width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.06667 14L3.8 11.8667L1.4 11.3333L1.63333 8.86667L0 7L1.63333 5.13333L1.4 2.66667L3.8 2.13333L5.06667 0L7.33333 0.966667L9.6 0L10.8667 2.13333L13.2667 2.66667L13.0333 5.13333L14.6667 7L13.0333 8.86667L13.2667 11.3333L10.8667 11.8667L9.6 14L7.33333 13.0333L5.06667 14V14M5.63333 12.3L7.33333 11.5667L9.06667 12.3L10 10.7L11.8333 10.2667L11.6667 8.4L12.9 7L11.6667 5.56667L11.8333 3.7L10 3.3L9.03333 1.7L7.33333 2.43333L5.6 1.7L4.66667 3.3L2.83333 3.7L3 5.56667L1.76667 7L3 8.4L2.83333 10.3L4.66667 10.7L5.63333 12.3V12.3M7.33333 7V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7V7M6.63333 9.36667L10.4 5.6L9.46667 4.63333L6.63333 7.46667L5.2 6.06667L4.26667 7L6.63333 9.36667V9.36667" fill="#6E5700"/>
    </svg>
    Quality Products • Best Prices • Reliable Service
  </span>

  {/* Heading */}
  <h1 className="mt-3 text-[28px] font-[800] jakarta leading-[1.25] tracking-[-0.8px] text-[#4B0082] sm:mt-5 sm:text-5xl sm:leading-[62px] sm:tracking-[-1.35px] lg:text-[54px]">
    SURE SAFE
    <span className="block">Safety Equipment &amp; Tools</span>
  </h1>

  {/* Tagline with gold underline */}
  <p className="relative mt-3 caveat inline-block w-fit pb-2 text-[23px] font-[700] leading-[1.4] italic text-[#4B0082] sm:mt-6 sm:text-[38px] sm:leading-[57px]">
    Work Safe... Live Safe...
    <span className="absolute bottom-0 left-0 h-[5px] w-full rounded-full bg-[#FFD400] sm:h-[7.37px]" />
  </p>

  {/* Buttons */}
  <div className="mt-5 flex flex-wrap items-center gap-2.5 jakarta sm:mt-10 sm:gap-3">
    <a
      href="#featured"
      className="flex items-center gap-2 rounded-full bg-[#4B0082] px-4 py-2.5 text-[12px] font-[700] leading-[21px] text-white transition hover:bg-[#3b0764] sm:px-6 sm:py-2.5 sm:text-[14px]"
    >
      Shop Now
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.2125 6.075H0V4.725H8.2125L4.44375 0.95625L5.4 0L10.8 5.4L5.4 10.8L4.44375 9.84375L8.2125 6.075V6.075" fill="white"/>
      </svg>
    </a>

    <a
      href="#categories"
      className="rounded-full border-2 border-[#4B0082] bg-white px-4 py-2 text-[12px] font-[700] leading-[21px] text-[#4B0082] transition hover:bg-[#f3edfb] sm:px-6 sm:py-2 sm:text-[14px]"
    >
      Explore Categories
    </a>
  </div>
</div>

{/* Dots */}
<div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 sm:bottom-4">
  {slides.map((_, i) => (
    <button
      key={i}
      onClick={() => setCurrent(i)}
      aria-label={`Go to slide ${i + 1}`}
      className={`h-2 rounded-full transition-all duration-300 ${
        i === current
          ? "w-2 ring-2 ring-[#4B0082]"
          : "w-2 bg-[#797C81]"
      }`}
    />
  ))}
</div>

    </section>
  );
}