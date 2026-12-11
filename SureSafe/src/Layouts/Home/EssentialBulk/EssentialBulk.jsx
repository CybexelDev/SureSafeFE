import { MessageSquareText } from "lucide-react";

/* Images live in src/assets/home. Change the file names to match yours. */
import headSafety from "../../../assets/home/sh10.jpg";
import heightSafety from "../../../assets/home/sh13.jpg";
import footSafety from "../../../assets/home/sh12.jpg";
import handSafety from "../../../assets/home/sh11.jpg";
import bulkbg from "../../../assets/home/bulkbg.jpg";
import { Link } from "react-router-dom";

/* WhatsApp: country code + number, digits only (no +, spaces or dashes) */
const WHATSAPP_NUMBER = "919876543210";

const WHATSAPP_MESSAGE = `Hello Sure Safe Team,

I would like to place an order for safety equipment. Please share your product catalogue, price list, and delivery details.

Looking forward to your response. Thank you!`;


const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const essentials = [
  {
    tag: "IS 2925 : 1984",
    title: "Head & Face Safety",
    text: "Impact-absorbing hard hats, mesh visors, full-shield welding face guards, and acoustic ear muffs.",
    img: headSafety,
  },
  {
    tag: "EN 361 Certified",
    title: "Height Safety & Rescue",
    text: "Full body fall-arrest harnesses, double scaffold lanyards, shock-absorber blocks, and karabiners.",
    img: heightSafety,
  },
  {
    tag: "IS 15298 (Part 2)",
    title: "Foot & Body Protection",
    text: "Steel toe-cap safety shoes, chemical gum boots, reflective high-visibility vests, and boiler suits.",
    img: footSafety,
  },
  {
    tag: "EN 388 (Cut Lvl 5)",
    title: "Hand & Chemical Protection",
    text: "Heavy leather argon gloves, nitriles, PU palm-coated cut-resistant gloves, and chemical splash gauntlets.",
    img: handSafety,
  },
];

export default function EssentialsBulk() {
  return (
    <>
      {/* ───────── SAFETY ESSENTIALS ───────── */}
      <section
        id="essentials"
        className="mx-auto px-4 py-8 sm:px-6 sm:py-10 jakarta lg:px-10 lg:py-10"
      >
        <div className="flex items-start gap-3 sm:gap-6">
          <div className="min-w-0">
            <h2 className="text-[23px] leading-[32px] font-extrabold tracking-tight text-[#4B0082] sm:text-[26px] sm:leading-[39px]">
              Explore Our Safety Essentials
            </h2>
            <p className="mt-1 text-[11px] font-[500] text-[#4B5563] leading-[19px] sm:text-[13px]">
              Statutory certified equipment configured for complex engineering worksites.
            </p>
          </div>

          <span className="ml-auto mt-4 hidden h-[2px] w-full max-w-[200px] shrink-0 bg-[#4B0082] sm:block" />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {essentials.map((e) => (
            <article
              key={e.title}
              className="min-w-0 overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Image area */}
              <div className="relative bg-[#f3edfb] px-4 pb-3 pt-3.5 sm:px-6">
                <span className="absolute left-2 top-2 z-10 rounded-[4px] bg-[#4B0082] px-2 py-0.5 text-[11px] font-[600] leading-[16.5px] text-white">
                  {e.tag}
                </span>
                <img
                  src={e.img}
                  alt={e.title}
                  loading="lazy"
                  className="mx-auto aspect-[16/9] w-full max-w-[282px] max-h-[144px] object-cover"
                />
              </div>

              {/* Text */}
              <div className="px-4 pb-4 pt-4">
                <h3 className="font-[700] text-[16px] leading-6 text-[#111827]">
                  {e.title}
                </h3>
                <p className="mt-1 font-[400] text-[12px] leading-[18px] text-[#4B5563]">
                  {e.text}
                </p>
                <Link
  to="/shop"
  className="mt-4 inline-flex items-center gap-1 text-[13px] font-[700] leading-[19.5px] text-[#4B0082]"
>
  Enquire Category
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.3 5.4H0V4.2H7.3L3.95 0.85L4.8 0L9.6 4.8L4.8 9.6L3.95 8.75L7.3 5.4V5.4" fill="#4B0082"/>
  </svg>
</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── BULK ENQUIRY BANNER ───────── */}
      <section
        id="bulk"
        className="mx-auto px-4 pt-8 sm:px-6 sm:pt-14 jakarta lg:px-10"
      >
        <div className="relative isolate overflow-hidden rounded-[16px] px-5 py-7 text-white shadow-xl shadow-[#4B0082]/20 sm:px-8 sm:py-10 lg:px-10 lg:py-10">
          <img src={bulkbg} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#4B0082] to-[#10001C]/50" />

          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full leading-[16.5px] bg-[#ffd400] px-3 py-1 text-[9px] font-[800] uppercase tracking-[0.55px] text-[#3b0764] sm:text-[11px]">
<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2 12.8C1.67 12.8 1.3875 12.6825 1.1525 12.4475C0.9175 12.2125 0.8 11.93 0.8 11.6V4.73333C0.566667 4.64444 0.375 4.49722 0.225 4.29167C0.075 4.08611 0 3.85556 0 3.6V1.2C0 0.87 0.1175 0.5875 0.3525 0.3525C0.5875 0.1175 0.87 0 1.2 0H11.6C11.93 0 12.2125 0.1175 12.4475 0.3525C12.6825 0.5875 12.8 0.87 12.8 1.2V3.6C12.8 3.85556 12.725 4.08611 12.575 4.29167C12.425 4.49722 12.2333 4.64444 12 4.73333V11.5977C12 11.9326 11.8825 12.2167 11.6475 12.45C11.4125 12.6833 11.13 12.8 10.8 12.8H2V12.8M2 4.8V11.6V11.6V11.6H10.8V11.6V11.6V4.8H2V4.8M1.2 3.6H11.6V3.6V3.6V1.2V1.2V1.2H1.2V1.2V1.2V3.6V3.6V3.6V3.6M4.8 7.6H8V6.4H4.8V7.6V7.6M6.4 8.2V8.2V8.2V8.2V8.2V8.2V8.2V8.2V8.2V8.2" fill="#36005E"/>
</svg>
            B2B Procurement &amp; Institutional Supply
          </span>

          <h2 className="mt-2 text-[24px] font-extrabold leading-[34px] sm:text-2xl sm:leading-[45px] sm:text-3xl lg:text-[36px]">
            Need Safety Equipment in Bulk?
          </h2>

          <p className="mt-2 max-w-[768px] font-[300] text-[12px] leading-[22px] text-[#F3E8FF] sm:text-[15px] sm:leading-[26px]">
            Furnish your entire construction workforce, factory floor, or contracting project. Enjoy
            slab-based wholesale discounts, custom corporate helmet &amp; jacket branding, and instant
            GST proforma invoices.
          </p>

          <div className="mt-6 flex flex-col items-stretch gap-3 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center">
            {/* <a
              href="#"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#ffd400] px-5 py-3 text-center text-[13px] font-[800] text-[#36005E] transition hover:brightness-95 sm:px-6 sm:text-[14px]"
            >
              Send Bulk Enquiry <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 10.8V0L13.5 5.4L0 10.8V10.8M1.35 8.79375L9.8625 5.4L1.35 2.00625V4.05L5.4 5.4L1.35 6.75V8.79375V8.79375M1.35 8.79375V5.4V2.00625V4.05V4.05V6.75V6.75V8.79375V8.79375" fill="#36005E"/>
</svg>

            </a> */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-center text-[13px] font-[800] text-white transition hover:brightness-95 sm:px-6 sm:text-[14px]"
            >
              <MessageSquareText size={14} /> WhatsApp B2B Desk
            </a>
          </div>
        </div>
      </section>
    </>
  );
}