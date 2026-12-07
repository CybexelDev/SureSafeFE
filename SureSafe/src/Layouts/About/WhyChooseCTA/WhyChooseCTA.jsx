// src/Pages/About/WhyChooseCTA.jsx
// "Why Choose Us" + call-to-action banner in one component
import { Link } from "react-router-dom";
import { Archive, Banknote, Headset, Mail, ShieldCheck, ShoppingBag, Zap } from "lucide-react";

// only the repeated cards are kept as data, because they are rendered with .map()
const cards = [
  {
    Icon: <svg width="19" height="24" viewBox="0 0 19 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.10833 15.8083L14.7 9.21667L13.0375 7.55417L8.10833 12.4833L5.65833 10.0333L3.99583 11.6958L8.10833 15.8083V15.8083M9.33333 23.3333C6.63056 22.6528 4.39931 21.1021 2.63958 18.6812C0.879861 16.2604 0 13.5722 0 10.6167V3.5L9.33333 0L18.6667 3.5V10.6167C18.6667 13.5722 17.7868 16.2604 16.0271 18.6812C14.2674 21.1021 12.0361 22.6528 9.33333 23.3333V23.3333M9.33333 20.8833C11.3556 20.2417 13.0278 18.9583 14.35 17.0333C15.6722 15.1083 16.3333 12.9694 16.3333 10.6167V5.10417L9.33333 2.47917L2.33333 5.10417V10.6167C2.33333 12.9694 2.99444 15.1083 4.31667 17.0333C5.63889 18.9583 7.31111 20.2417 9.33333 20.8833V20.8833M9.33333 11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667V11.6667" fill="#34005F"/>
</svg>
,
    title: "Genuine Products",
    text: "100% authentic, certified to ISI, EN 397, CE & ASTM international specifications with zero counterfeit risk.",
    tag: "Certified Safe",
    iconBox: "bg-[#4B1E781A]",
    tagCls: "text-[#34005F]",
  },
  {
    Icon: <svg width="24" height="19" viewBox="0 0 24 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 18.6667V0H23.3333V18.6667H0V18.6667M2.33333 16.3333H21V2.33333H2.33333V16.3333V16.3333M2.33333 16.3333V2.33333V2.33333V16.3333V16.3333V16.3333M7 15.1667H9.33333V14H10.5C10.8306 14 11.1076 13.8882 11.3313 13.6646C11.5549 13.441 11.6667 13.1639 11.6667 12.8333V9.33333C11.6667 9.00278 11.5549 8.72569 11.3313 8.50208C11.1076 8.27847 10.8306 8.16667 10.5 8.16667H7V7H11.6667V4.66667H9.33333V3.5H7V4.66667H5.83333C5.50278 4.66667 5.22569 4.77847 5.00208 5.00208C4.77847 5.22569 4.66667 5.50278 4.66667 5.83333V9.33333C4.66667 9.66389 4.77847 9.94097 5.00208 10.1646C5.22569 10.3882 5.50278 10.5 5.83333 10.5H9.33333V11.6667H4.66667V14H7V15.1667V15.1667M16.3333 14.2917L18.6667 11.9583H14L16.3333 14.2917V14.2917M14 7H18.6667L16.3333 4.66667L14 7V7" fill="#765B00"/>
</svg>
,
    title: "Competitive Pricing",
    text: "Direct tier-1 factory contracts and transparent tiered volume RFQ slabs that respect major enterprise budgets.",
    tag: "Wholesale Slabs",
    iconBox: "bg-[#FFC70333]",
    tagCls: "text-[#765B00]",
  },
  {
    Icon: <svg width="21" height="25" viewBox="0 0 21 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5 24.5V22.1667H18.6667V22.1667V22.1667V21H14V11.6667H18.6667V10.5C18.6667 8.24444 17.8694 6.31944 16.275 4.725C14.6806 3.13056 12.7556 2.33333 10.5 2.33333C8.24444 2.33333 6.31944 3.13056 4.725 4.725C3.13056 6.31944 2.33333 8.24444 2.33333 10.5V11.6667H7V21H2.33333C1.69167 21 1.14236 20.7715 0.685417 20.3146C0.228472 19.8576 0 19.3083 0 18.6667V10.5C0 9.06111 0.277083 7.70486 0.83125 6.43125C1.38542 5.15764 2.13889 4.04444 3.09167 3.09167C4.04444 2.13889 5.15764 1.38542 6.43125 0.83125C7.70486 0.277083 9.06111 0 10.5 0C11.9389 0 13.2951 0.277083 14.5688 0.83125C15.8424 1.38542 16.9556 2.13889 17.9083 3.09167C18.8611 4.04444 19.6146 5.15764 20.1688 6.43125C20.7229 7.70486 21 9.06111 21 10.5V22.1667C21 22.8083 20.7715 23.3576 20.3146 23.8146C19.8576 24.2715 19.3083 24.5 18.6667 24.5H10.5V24.5M2.33333 18.6667H4.66667V14H2.33333V18.6667V18.6667V18.6667V18.6667M16.3333 18.6667H18.6667V14H16.3333V18.6667V18.6667M2.33333 14V14V14V14H4.66667V14H2.33333V14M16.3333 14V14H18.6667V14H16.3333V14" fill="#34005F"/>
</svg>
,
    title: "Reliable Support",
    text: "Dedicated safety consultants, on-site hazard audit guidance, and a rapid 24/7 WhatsApp quote assistance desk.",
    tag: "Direct Access",
    iconBox: "bg-[#4B1E781A]",
    tagCls: "text-[#34005F]",
  },
  {
    Icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.5 23.3333C2.85833 23.3333 2.30903 23.1049 1.85208 22.6479C1.39514 22.191 1.16667 21.6417 1.16667 21V7.84583C0.816667 7.63194 0.534722 7.35486 0.320833 7.01458C0.106944 6.67431 0 6.28056 0 5.83333V2.33333C0 1.69167 0.228472 1.14236 0.685417 0.685417C1.14236 0.228472 1.69167 0 2.33333 0H21C21.6417 0 22.191 0.228472 22.6479 0.685417C23.1049 1.14236 23.3333 1.69167 23.3333 2.33333V5.83333C23.3333 6.28056 23.2264 6.67431 23.0125 7.01458C22.7986 7.35486 22.5167 7.63194 22.1667 7.84583V21C22.1667 21.6417 21.9382 22.191 21.4813 22.6479C21.0243 23.1049 20.475 23.3333 19.8333 23.3333H3.5V23.3333M3.5 8.16667V21V21V21H19.8333V21V21V8.16667H3.5V8.16667M2.33333 5.83333H21V5.83333V5.83333V2.33333V2.33333V2.33333H2.33333V2.33333V2.33333V5.83333V5.83333V5.83333V5.83333M8.16667 14H15.1667V11.6667H8.16667V14V14M11.6667 14.5833V14.5833V14.5833V14.5833V14.5833V14.5833V14.5833V14.5833V14.5833V14.5833" fill="#765B00"/>
</svg>
,
    title: "Wide Product Range",
    text: "Over 2,500+ active industrial safety SKUs held in stock at our Aroor depot, ready for immediate dispatch.",
    tag: "Ready Inventory",
    iconBox: "bg-[#FFC70333]",
    tagCls: "text-[#765B00]",
  },
];

export default function WhyChooseCTA() {
  return (
    <>
      {/* ===== Why Choose Us ===== */}
      <section className="inter w-full bg-[#FAF9FF] pt-10 sm:pt-14 lg:pt-16">
        <div className="mx-auto px-4 sm:px-6 lg:px-10">
          <p className="flex items-center gap-1 text-[12px] font-[700] uppercase leading-4 tracking-[0.6px] text-[#34005F]">
            <span className="h-3 w-3 rounded-full bg-[#FFC703]" />
            Core Advantages
          </p>
          <h2 className="mt-1 text-[26px] font-[700] leading-9 tracking-[-0.8px] text-[#1B1B25] sm:text-[32px] sm:leading-10">
            Why Choose Us
          </h2>
          <p className="mt-1 text-[14px] leading-5 text-[#4B4450] sm:text-[16px] sm:leading-6">
            The cornerstones of our commitment to workplace safety across India.
          </p>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ Icon, title, text, tag, iconBox, tagCls }) => (
              <article key={title} className="flex h-full flex-col overflow-hidden rounded-[16px] bg-white shadow-md">
                <div className="flex-1 p-6">
                  <span className={`grid h-12 w-12 place-items-center rounded-[12px] ${iconBox}`}>
                    {Icon}
                  </span>
                  <h3 className="mt-3 text-[20px] font-[600] leading-7 text-[#1B1B25]">{title}</h3>
                  <p className="mt-1 text-[14px] leading-5 max-w-[250px] text-[#4B4450]">{text}</p>
                </div>
                <div className="bg-[#F5F2FF] px-4 py-4">
                  <p className={`text-[12px] font-[700] uppercase leading-4 ${tagCls}`}>{tag}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Call to action banner ===== */}
      <section className="inter w-full bg-[#FAF9FF] px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-10 lg:pt-20">
        <div className="relative overflow-hidden rounded-[16px] bg-[linear-gradient(135deg,#4B1F78_0%,#52207F_100%)] px-5 py-8 text-white shadow-xl sm:px-8 sm:py-10 lg:px-[30px]">
          {/* soft decorative blobs */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-12 right-24 h-48 w-48 rounded-full bg-[#3A0F66] opacity-70 blur-2xl max-sm:right-4" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[#8A4A92] opacity-40 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFC703] px-3 py-1 text-[11px] font-[700] uppercase leading-4 tracking-wide text-[#1B1B25]">
              <Zap size={11} /> Equip your team today
            </span>

            <h2 className="mt-3 text-[28px] font-[800] leading-[34px] tracking-[-1px] sm:text-[38px] sm:leading-[46px] lg:text-[44px] lg:leading-[52px]">
              Let’s Build a Safer Workplace
            </h2>

            <p className="mt-3 max-w-[560px] text-[15px] leading-6 text-[#E9DDFF] sm:text-[16px]">
              Equip your workforce with verified industrial PPE and heavy-duty safety tools today. Partner with
              Kerala’s proven industrial supply house for bulk pricing, audit checklists, and on-schedule site
              deliveries.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/shop/safety-products"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#FFC703] px-6 text-[13px] font-[700] text-[#1B1B25] transition hover:bg-[#F2BC00]"
              >
                <ShoppingBag size={15} /> Explore Products
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-white/15 px-6 text-[13px] font-[700] text-white transition hover:bg-white/25"
              >
                <Mail size={15} /> Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}