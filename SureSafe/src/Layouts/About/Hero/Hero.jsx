import { Fragment } from "react";
import {
  Home,
  ChevronRight,
  Building2,
  Award,
  ShieldCheck,
  ClipboardCheck,
  Truck,
} from "lucide-react";
import hero from "../../../assets/about/abouthero.jpg";
import hero1 from "../../../assets/about/about11.jpg";

/*
  MOBILE-ONLY CHANGES use `max-sm:` / `max-md:` classes,
  so screens 768px and wider (desktop) look exactly the same as before.
*/

// Icons used by name in the content below
const ICONS = {
  building: Building2,
  award: Award,
  shield: ShieldCheck,
  clipboard: ClipboardCheck,
  truck: Truck,
};

// Page content: edit text and image paths here
const heroData = {
  breadcrumb: [{ label: "Home", href: "/" }, { label: "About Us" }],
  title: "About Sure Safe",
  tagline: "Your Safety, Our Priority.",
  description:
    "SURE SAFE engineers uncompromising workplace protection standards. We supply certified industrial personal protective equipment, extreme hazard shields, and heavy infrastructure gear across Kerala and nationwide industrial corridors.",
badges: [
  {
    icon: (
     <svg width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 15V0H8.33333V3.33333H16.6667V15H0V15M1.66667 13.3333H6.66667V11.6667H1.66667V13.3333V13.3333M1.66667 10H6.66667V8.33333H1.66667V10V10M1.66667 6.66667H6.66667V5H1.66667V6.66667V6.66667M1.66667 3.33333H6.66667V1.66667H1.66667V3.33333V3.33333M8.33333 13.3333H15V5H8.33333V13.3333V13.3333M10 8.33333V6.66667H13.3333V8.33333H10V8.33333M10 11.6667V10H13.3333V11.6667H10V11.6667" fill="#FFC703"/>
</svg>

    ),
    label: "500+ Industrial Partners",
  },
  {
    icon: (
      <svg width="14" height="18" viewBox="0 0 14 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.72917 9.75L5.45833 7.375L3.54167 5.83333H5.91667L6.66667 3.5L7.41667 5.83333H9.79167L7.85417 7.375L8.58333 9.75L6.66667 8.27083L4.72917 9.75V9.75M1.66667 17.5V11.0625C1.13889 10.4792 0.729167 9.8125 0.4375 9.0625C0.145833 8.3125 0 7.51389 0 6.66667C0 4.80556 0.645833 3.22917 1.9375 1.9375C3.22917 0.645833 4.80556 0 6.66667 0C8.52778 0 10.1042 0.645833 11.3958 1.9375C12.6875 3.22917 13.3333 4.80556 13.3333 6.66667C13.3333 7.51389 13.1875 8.3125 12.8958 9.0625C12.6042 9.8125 12.1944 10.4792 11.6667 11.0625V17.5L6.66667 15.8333L1.66667 17.5V17.5M6.66667 11.6667C8.05556 11.6667 9.23611 11.1806 10.2083 10.2083C11.1806 9.23611 11.6667 8.05556 11.6667 6.66667C11.6667 5.27778 11.1806 4.09722 10.2083 3.125C9.23611 2.15278 8.05556 1.66667 6.66667 1.66667C5.27778 1.66667 4.09722 2.15278 3.125 3.125C2.15278 4.09722 1.66667 5.27778 1.66667 6.66667C1.66667 8.05556 2.15278 9.23611 3.125 10.2083C4.09722 11.1806 5.27778 11.6667 6.66667 11.6667V11.6667M3.33333 15.0208L6.66667 14.1667L10 15.0208V12.4375C9.51389 12.7153 8.98958 12.934 8.42708 13.0938C7.86458 13.2535 7.27778 13.3333 6.66667 13.3333C6.05556 13.3333 5.46875 13.2535 4.90625 13.0938C4.34375 12.934 3.81944 12.7153 3.33333 12.4375V15.0208V15.0208M6.66667 13.7292V13.7292V13.7292V13.7292V13.7292V13.7292V13.7292V13.7292V13.7292V13.7292" fill="#FFC703"/>
</svg>

    ),
    label: "ISO 9001:2015 Certified Partner",
  },
],
  image: { src: "/images/about-hero.jpg", alt: "Safety officer at an industrial site" },
  compliance: { title: "Compliance Assured", subtitle: "BIS & EN Tested Inventory", value: "100%" },

  
  trustBar: [
    { icon: <svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 10.5C7.275 9.35 8.09375 8.54062 8.45625 8.07187C8.81875 7.60312 9 7.1375 9 6.675C9 6.225 8.8375 5.8375 8.5125 5.5125C8.1875 5.1875 7.8 5.025 7.35 5.025C7.0875 5.025 6.83437 5.07812 6.59062 5.18437C6.34687 5.29062 6.15 5.4375 6 5.625C5.85 5.4375 5.65625 5.29062 5.41875 5.18437C5.18125 5.07812 4.925 5.025 4.65 5.025C4.2 5.025 3.8125 5.1875 3.4875 5.5125C3.1625 5.8375 3 6.225 3 6.675C3 6.9125 3.03125 7.13125 3.09375 7.33125C3.15625 7.53125 3.29375 7.76562 3.50625 8.03438C3.71875 8.30313 4.02187 8.63125 4.41563 9.01875C4.80938 9.40625 5.3375 9.9 6 10.5V10.5M6 15C4.2625 14.5625 2.82812 13.5656 1.69687 12.0094C0.565625 10.4531 0 8.725 0 6.825V2.25L6 0L12 2.25V6.825C12 8.725 11.4344 10.4531 10.3031 12.0094C9.17188 13.5656 7.7375 14.5625 6 15V15M6 13.425C7.3 13.0125 8.375 12.1875 9.225 10.95C10.075 9.7125 10.5 8.3375 10.5 6.825V3.28125L6 1.59375L1.5 3.28125V6.825C1.5 8.3375 1.925 9.7125 2.775 10.95C3.625 12.1875 4.7 13.0125 6 13.425V13.425M6 7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5" fill="#FFC703"/>
</svg>
, label: "Trusted by 500+ Industrial Clients across Kerala & Pan-India" },
    { icon: <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.5 13.5C1.0875 13.5 0.734375 13.3531 0.440625 13.0594C0.146875 12.7656 0 12.4125 0 12V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0H13.5C13.9125 0 14.2656 0.146875 14.5594 0.440625C14.8531 0.734375 15 1.0875 15 1.5V12C15 12.4125 14.8531 12.7656 14.5594 13.0594C14.2656 13.3531 13.9125 13.5 13.5 13.5H1.5V13.5M1.5 12H13.5V12V12V1.5V1.5V1.5H1.5V1.5V1.5V12V12V12V12M2.25 10.5H6V9H2.25V10.5V10.5M9.4125 9L13.125 5.2875L12.0562 4.21875L9.4125 6.88125L8.34375 5.8125L7.29375 6.88125L9.4125 9V9M2.25 7.5H6V6H2.25V7.5V7.5M2.25 4.5H6V3H2.25V4.5V4.5M1.5 12V12V12V12V1.5V1.5V1.5V1.5V1.5V1.5V12V12V12V12" fill="#FFC703"/>
</svg>
, label: "ISO 9001:2015 Quality Management Certified" },
    { icon: <svg width="17" height="12" viewBox="0 0 17 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.75 12C3.125 12 2.59375 11.7812 2.15625 11.3438C1.71875 10.9062 1.5 10.375 1.5 9.75H0V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0H12V3H14.25L16.5 6V9.75H15C15 10.375 14.7812 10.9062 14.3438 11.3438C13.9062 11.7812 13.375 12 12.75 12C12.125 12 11.5938 11.7812 11.1562 11.3438C10.7188 10.9062 10.5 10.375 10.5 9.75H6C6 10.375 5.78125 10.9062 5.34375 11.3438C4.90625 11.7812 4.375 12 3.75 12V12M3.75 10.5C3.9625 10.5 4.14062 10.4281 4.28438 10.2844C4.42813 10.1406 4.5 9.9625 4.5 9.75C4.5 9.5375 4.42813 9.35938 4.28438 9.21562C4.14062 9.07187 3.9625 9 3.75 9C3.5375 9 3.35938 9.07187 3.21563 9.21562C3.07188 9.35938 3 9.5375 3 9.75C3 9.9625 3.07188 10.1406 3.21563 10.2844C3.35938 10.4281 3.5375 10.5 3.75 10.5V10.5M1.5 8.25H2.1C2.3125 8.025 2.55625 7.84375 2.83125 7.70625C3.10625 7.56875 3.4125 7.5 3.75 7.5C4.0875 7.5 4.39375 7.56875 4.66875 7.70625C4.94375 7.84375 5.1875 8.025 5.4 8.25H10.5V1.5H1.5V1.5V1.5V8.25V8.25M12.75 10.5C12.9625 10.5 13.1406 10.4281 13.2844 10.2844C13.4281 10.1406 13.5 9.9625 13.5 9.75C13.5 9.5375 13.4281 9.35938 13.2844 9.21562C13.1406 9.07187 12.9625 9 12.75 9C12.5375 9 12.3594 9.07187 12.2156 9.21562C12.0719 9.35938 12 9.5375 12 9.75C12 9.9625 12.0719 10.1406 12.2156 10.2844C12.3594 10.4281 12.5375 10.5 12.75 10.5V10.5M12 6.75H15.1875L13.5 4.5H12V6.75V6.75M6 4.875V4.875V4.875V4.875V4.875V4.875V4.875V4.875V4.875V4.875V4.875V4.875V4.875" fill="#FFC703"/>
</svg>
, label: "Rapid Kerala-Wide Depot Dispatch" },
  ],
};

const overviewData = {
  eyebrow: "Company Overview",
  title: "Who We Are",
  quote:
    "Sure Safe is a trusted supplier of safety equipment, protective products and industrial tools, providing reliable solutions for workplaces, businesses and project requirements.",
  paragraphs: [
    "Established at our strategic supply hub in Aroor, Kochi, SURE SAFE equips high-risk manufacturing plants, heavy infrastructure corridors, offshore marine works, and construction leaders with personal protective equipment (PPE) directly sourced from tier-1 global manufacturers.",
    "We bridge critical worksite hazards with rigorously tested safeguards. From high-voltage electrical environments to petrochemical operations, our inventory undergoes stringent physical and chemical barrier assessments to ensure zero-defect safety performance in the field.",
  ],
  image: { src: "/images/who-we-are.jpg", alt: "Safety helmets, vest, gloves and boots on a workshop rack" },
  stats: [
    { value: "2,500+", label: "Ready SKUs" },
    { value: "14 Districts", label: "Kerala Coverage" },
    { value: "< 24 Hrs", label: "RFQ Response" },
  ],
};

export default function About() {
  const { breadcrumb, title, tagline, description, badges, image, compliance, trustBar } = heroData;
  const { eyebrow, title: aboutTitle, quote, paragraphs, image: aboutImage, stats } = overviewData;

  return (
    <>
      {/* ===== Section 1: Hero ===== */}
      <section className="w-full inter border-t-4 border-[#4B0082] ">
        {/* Hero */}
        <div className="relative overflow-hidden bg-[#4B1F78] text-white">
          {/* Decorative shapes */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-10 h-[480px] w-[480px] rounded-full border border-dashed border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute left-[40%] top-0 h-px w-[420px] origin-left rotate-45 bg-white/10" />

<div className="relative mx-auto grid w-full grid-cols-1 gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-10 max-sm:gap-8 max-sm:py-8"> 
                   {/* Left content */}
            <div className="lg:self-start">
              <nav aria-label="Breadcrumb" className="mb-10 max-sm:mb-6">
                <ol className="flex items-center gap-0 text-[12px] font-[600] leading-4 tracking-[0.24px] ">
                  {breadcrumb.map((item, i) => (
                    <li key={item.label} className="flex items-center gap-0">
                      {i > 0 && <ChevronRight className="h-3 w-3 text-purple-300" />}
                      {item.href ? (
                        <a href={item.href} className="flex items-center gap-1 text-[#BA8BEB] hover:text-white">
                          {i === 0 && <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.33333 10.6667H3.33333V6.66667H7.33333V10.6667H9.33333V4.66667L5.33333 1.66667L1.33333 4.66667V10.6667V10.6667M0 12V4L5.33333 0L10.6667 4V12H6V8H4.66667V12H0V12M5.33333 6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667" fill="#BA8BEB"/>
</svg>
}
                          {item.label}
                        </a>
                      ) : (
                        <span aria-current="page" className="text-[#FFDF94] font-[600]">{item.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>

              <h1 className="text-3xl font-[800] leading-[56px] tracking-[-1.2px] sm:text-[48px] max-sm:text-[28px] max-sm:leading-[38px] max-sm:tracking-[-0.8px]">{title}</h1>

              <div className="mt-3 flex items-center gap-2 max-sm:mt-2">
                <span className="h-[4px] w-12 shrink-0 rounded bg-[#FFC703]" />
                <p className="text-base font-[600] leading-8 text-[#FFC703] sm:text-[24px]">{tagline}</p>
              </div>

              <p className="mt-4 max-w-[672px] text-[16px] leading-[28px] text-[#F2EFFDE5] sm:text-[18px] max-sm:text-[15px] max-sm:leading-6">
                {description}
              </p>

              <ul className="mt-[34px] flex flex-wrap gap-4 max-sm:mt-6 max-sm:gap-2">
  {badges.map(({ icon, label }) => (
    <li key={label} className="flex items-center gap-2 rounded-[8px] bg-white/10 px-4 py-2 text-[12px] font-[600] leading-4 max-sm:px-3">
      {icon}
      {label}
    </li>
  ))}
</ul>
            </div>

            {/* Right image + floating card */}
<div className="relative bg w-full max-w-[552px] lg:justify-self-end">
                     <img
                src={hero}
                alt={image.alt}
                className="aspect-[434/322] w-full rounded-xl object-cover shadow-2xl"
              />
              <div className="absolute inset-x-3 bottom-[13px] flex  items-center gap-2 rounded-[12px] bg-white/95 p-4 max-sm:inset-x-2 max-sm:bottom-2 max-sm:p-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-yellow-400 max-sm:h-9 max-sm:w-9">
                  <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 20C5.68333 19.4167 3.77083 18.0875 2.2625 16.0125C0.754167 13.9375 0 11.6333 0 9.1V3L8 0L16 3V9.1C16 11.6333 15.2458 13.9375 13.7375 16.0125C12.2292 18.0875 10.3167 19.4167 8 20V20M8 17.9C9.61667 17.4 10.9667 16.4125 12.05 14.9375C13.1333 13.4625 13.7667 11.8167 13.95 10H8V2.125L2 4.375V9.1C2 9.28333 2 9.43333 2 9.55C2 9.66667 2.01667 9.81667 2.05 10H8V17.9V17.9" fill="#1B1B25"/>
</svg>

                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-[700] text-[#32005F] leading-4">{compliance.title}</p>
                  <p className="text-[12px] font-[700] leading-4 text-[#4B4450]">{compliance.subtitle}</p>
                </div>
                <span className="ml-auto text-[20px] leading-7 font-[800] text-[#765B00] max-sm:text-[18px]">{compliance.value}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust bar */}
        <div className="bg-[#32005F] text-white">
  <ul className="mx-auto flex flex-col gap-2 px-4 py-[5px] text-[12px] font-[500] leading-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10 max-md:gap-3 max-md:py-3">
    {trustBar.map(({ icon, label }, i) => (
      <Fragment key={label}>
        {i > 0 && (
          <li aria-hidden="true" className="hidden h-[3px] w-[3px] rounded-full bg-white/50 md:block" />
        )}
        <li className="flex items-center gap-2 max-md:items-start">
          <span className="shrink-0 max-md:mt-0.5">{icon}</span>
          {label}
        </li>
      </Fragment>
    ))}
  </ul>
</div>
      </section>

      {/* ===== Section 2: Who We Are ===== */}
      <section className="w-full bg-[#FAF9FF] py-12 text-left inter lg:py-20 max-sm:py-10">
        <div className="mb-8 text-center max-sm:mb-6 max-sm:px-4">
          <p className="flex items-center justify-center gap-0.5 text-[12px] font-[700] uppercase tracking-[0.6px] text-[#32005F]">
            <span className="h-3 w-3 rounded-full bg-[#FFC703]" />
            {eyebrow}
          </p>

          <h2 className="mt-1 text-2xl font-[700] tracking-[-0.8px] text-[#1B1B25] sm:text-[32px]">
            {aboutTitle}
          </h2>
        </div>

        <div className="mx-auto grid items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-[550px_minmax(0,1fr)] lg:gap-8 lg:px-8 max-sm:gap-6">
          <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full">
            <img
              src={hero1}
              alt={aboutImage.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full rounded-xl object-cover shadow-lg"
            />
          </div>

          <div>
            <blockquote className="rounded-[12px] bg-[#F5F2FF] p-4 text-[17px] font-[600] text-[#34005F] sm:p-6 shadow-sm sm:text-[20px] leading-[32px] max-sm:text-[16px] max-sm:leading-[26px]">
              “{quote}”
            </blockquote>

            <div className="mt-4 space-y-4 text-[16px] leading-6 text-[#4B4450] max-sm:text-[15px]">
              {paragraphs.map((text) => (
                <p key={text} className="max-w-[735px]">{text}</p>
              ))}
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse gap-1 rounded-[8px] bg-[#EFECFB] px-3 py-2.5">
                  <dt className="text-[12px] font-[700] uppercase leading-4 text-gray-600">{label}</dt>
                  <dd className="text-[20px] font-[700] leading-7 text-[#32005F]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}