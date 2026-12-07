// src/Pages/About/GuidingIdeals.jsx
import { BadgeCheck, Eye, Target } from "lucide-react";

// only the repeated cards are kept as data, because they are rendered with .map()
const cards = [
  {
    Icon: <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.3333 26.6667C11.4889 26.6667 9.75556 26.3167 8.13333 25.6167C6.51111 24.9167 5.1 23.9667 3.9 22.7667C2.7 21.5667 1.75 20.1556 1.05 18.5333C0.35 16.9111 0 15.1778 0 13.3333C0 11.4889 0.35 9.75556 1.05 8.13333C1.75 6.51111 2.7 5.1 3.9 3.9C5.1 2.7 6.51111 1.75 8.13333 1.05C9.75556 0.35 11.4889 0 13.3333 0H14.6667V11.0333C15.0667 11.2778 15.3889 11.5944 15.6333 11.9833C15.8778 12.3722 16 12.8222 16 13.3333C16 14.0667 15.7389 14.6944 15.2167 15.2167C14.6944 15.7389 14.0667 16 13.3333 16C12.6 16 11.9722 15.7389 11.45 15.2167C10.9278 14.6944 10.6667 14.0667 10.6667 13.3333C10.6667 12.8222 10.7889 12.3667 11.0333 11.9667C11.2778 11.5667 11.6 11.2556 12 11.0333V8.16667C10.8444 8.47778 9.88889 9.10556 9.13333 10.05C8.37778 10.9944 8 12.0889 8 13.3333C8 14.8 8.52222 16.0556 9.56667 17.1C10.6111 18.1444 11.8667 18.6667 13.3333 18.6667C14.8 18.6667 16.0556 18.1444 17.1 17.1C18.1444 16.0556 18.6667 14.8 18.6667 13.3333C18.6667 12.5333 18.5056 11.7944 18.1833 11.1167C17.8611 10.4389 17.4222 9.84444 16.8667 9.33333L18.7667 7.43333C19.5444 8.16667 20.1667 9.03889 20.6333 10.05C21.1 11.0611 21.3333 12.1556 21.3333 13.3333C21.3333 15.5556 20.5556 17.4444 19 19C17.4444 20.5556 15.5556 21.3333 13.3333 21.3333C11.1111 21.3333 9.22222 20.5556 7.66667 19C6.11111 17.4444 5.33333 15.5556 5.33333 13.3333C5.33333 11.3333 5.96667 9.59444 7.23333 8.11667C8.5 6.63889 10.0889 5.74444 12 5.43333V2.73333C9.35556 3.06667 7.13889 4.23333 5.35 6.23333C3.56111 8.23333 2.66667 10.6 2.66667 13.3333C2.66667 16.3111 3.7 18.8333 5.76667 20.9C7.83333 22.9667 10.3556 24 13.3333 24C16.3111 24 18.8333 22.9667 20.9 20.9C22.9667 18.8333 24 16.3111 24 13.3333C24 11.8 23.7 10.3667 23.1 9.03333C22.5 7.7 21.6778 6.54444 20.6333 5.56667L22.5333 3.66667C23.8 4.88889 24.8056 6.32778 25.55 7.98333C26.2944 9.63889 26.6667 11.4222 26.6667 13.3333C26.6667 15.1778 26.3167 16.9111 25.6167 18.5333C24.9167 20.1556 23.9667 21.5667 22.7667 22.7667C21.5667 23.9667 20.1556 24.9167 18.5333 25.6167C16.9111 26.3167 15.1778 26.6667 13.3333 26.6667V26.6667" fill="#765B00"/>
</svg>
,
    badge: "Mission",
    title: "Our Mission",
    quote:
      "“To make quality safety equipment easily accessible while helping businesses and workers create safer workplaces.”",
    text: "We work tirelessly to dismantle supply chain bottlenecks that leave workers under-equipped. By combining deep stock availability with fast logistics, certified protection is always within arm’s reach.",
    listTitle: "Operational Priorities:",
    items: [
      { label: "Direct OEM sourcing:", text: "Eliminating counterfeit and sub-par protective gear." },
      { label: "Rapid Kerala-wide dispatch:", text: "Ready depot inventory delivered to field sites." },
      { label: "Zero compromise:", text: "Comprehensive standard adherence across all price points." },
    ],
    iconBox: "bg-[#FFC70333]",
    badgeCls: "bg-[#FFDF9480] text-[#765B00]",
    checkCls: "text-[#765B00]",
  },
  {
    Icon: <svg width="30" height="20" viewBox="0 0 30 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.6667 16C16.3333 16 17.75 15.4167 18.9167 14.25C20.0833 13.0833 20.6667 11.6667 20.6667 10C20.6667 8.33333 20.0833 6.91667 18.9167 5.75C17.75 4.58333 16.3333 4 14.6667 4C13 4 11.5833 4.58333 10.4167 5.75C9.25 6.91667 8.66667 8.33333 8.66667 10C8.66667 11.6667 9.25 13.0833 10.4167 14.25C11.5833 15.4167 13 16 14.6667 16V16M14.6667 13.6C13.6667 13.6 12.8167 13.25 12.1167 12.55C11.4167 11.85 11.0667 11 11.0667 10C11.0667 9 11.4167 8.15 12.1167 7.45C12.8167 6.75 13.6667 6.4 14.6667 6.4C15.6667 6.4 16.5167 6.75 17.2167 7.45C17.9167 8.15 18.2667 9 18.2667 10C18.2667 11 17.9167 11.85 17.2167 12.55C16.5167 13.25 15.6667 13.6 14.6667 13.6V13.6M14.6667 20C11.4222 20 8.46667 19.0944 5.8 17.2833C3.13333 15.4722 1.2 13.0444 0 10C1.2 6.95556 3.13333 4.52778 5.8 2.71667C8.46667 0.905556 11.4222 0 14.6667 0C17.9111 0 20.8667 0.905556 23.5333 2.71667C26.2 4.52778 28.1333 6.95556 29.3333 10C28.1333 13.0444 26.2 15.4722 23.5333 17.2833C20.8667 19.0944 17.9111 20 14.6667 20V20M14.6667 10V10V10V10V10V10V10V10V10V10M14.6667 17.3333C17.1778 17.3333 19.4833 16.6722 21.5833 15.35C23.6833 14.0278 25.2889 12.2444 26.4 10C25.2889 7.75556 23.6833 5.97222 21.5833 4.65C19.4833 3.32778 17.1778 2.66667 14.6667 2.66667C12.1556 2.66667 9.85 3.32778 7.75 4.65C5.65 5.97222 4.04444 7.75556 2.93333 10C4.04444 12.2444 5.65 14.0278 7.75 15.35C9.85 16.6722 12.1556 17.3333 14.6667 17.3333V17.3333" fill="#34005F"/>
</svg>
,
    badge: "Vision",
    title: "Our Vision",
    quote:
      "“To become a trusted safety equipment partner for businesses, industries and professionals.”",
    text: "We envision an Indian industrial ecosystem where zero preventable worksite injuries occur due to PPE failures, driven by effortless B2B digital procurement and validated protective solutions.",
    listTitle: "Strategic Milestones:",
    items: [
      { label: "Pan-India B2B benchmark:", text: "Setting gold standards for industrial procurement." },
      { label: "Automated RFQ quoting:", text: "Real-time volume pricing and instant tax invoicing." },
      { label: "Compliance validation:", text: "Direct digital access to OEM testing certificates." },
    ],
    iconBox: "bg-[#E9E6F5]",
    badgeCls: "bg-[#EFDBFF] text-[#34005F]",
    checkCls: "text-[#34005F]",
  },
];

export default function GuidingIdeals() {
  return (
    <section className="inter w-full bg-[#F5F2FF] py-10">
      <div className="mx-auto px-4 sm:px-6 lg:px-10">
        {/* heading */}
        <div className="text-center">
          <p className="text-[12px] font-[700] uppercase leading-4 tracking-[0.6px] text-[#34005F]">
            Guiding Ideals
          </p>
          <h2 className="mt-1 text-[24px] font-[700] leading-8 tracking-[-0.8px] text-[#1B1B25] sm:text-[32px] sm:leading-10">
            Purpose-Driven Industrial Protection
          </h2>
          <p className="mx-auto mt-1 text-[14px] leading-5 text-[#4B4450] sm:text-[16px] sm:leading-6">
            Standardized safety equipment is not an optional protocol—it is the lifeline of human capital across heavy enterprise.
          </p>
        </div>

        {/* cards */}
        <div className="mt-10 grid gap-4 sm:mt-10 lg:grid-cols-2 lg:gap-7">
          {cards.map(({ Icon, badge, title, quote, text, listTitle, items, iconBox, badgeCls, checkCls }) => (
            <article key={badge} className="flex h-full flex-col rounded-[16px] bg-white p-5 shadow-md sm:p-10">
              <div className="flex items-center justify-between">
                <span className={`grid h-14 w-14 place-items-center rounded-[12px] ${iconBox}`}>
                  {Icon}
                </span>
                <span className={`rounded px-2 py-1 text-[11px] font-[700] uppercase leading-4 tracking-[1.2px] ${badgeCls}`}>
                  {badge}
                </span>
              </div>

              <h3 className="mt-5 text-[22px] font-[700] leading-8 text-[#34005F] sm:mt-4 sm:text-[24px]">{title}</h3>
              <p className="mt-2 text-[18px] font-[600] leading-7 text-[#1B1B25] sm:text-[20px]">{quote}</p>
              <p className="mt-3 max-w-[540px] text-[14px] leading-6 text-[#4B4450] sm:text-[16px]">{text}</p>

              <div className="mt-auto pt-6">
                <div className="rounded-[12px] bg-[#F5F2FF] p-4">
                  <p className="text-[12px] font-[700] leading-4 text-[#1B1B25]">{listTitle}</p>
                  <ul className="mt-3 space-y-2">
                    {items.map((it) => (
                      <li key={it.label} className="flex gap-2 text-[14px] leading-5 text-[#4B4450]">
                        <BadgeCheck size={16} className={`mt-0.5 shrink-0 ${checkCls}`} />
                        <span>
                          <b className="font-[700] text-[#4B4450F]">{it.label}</b> {it.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}