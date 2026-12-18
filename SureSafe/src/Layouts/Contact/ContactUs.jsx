
import React, { useState } from "react";
import {
  Phone, MessageSquareText, Mail, MapPin, ArrowRight, ArrowDown, ExternalLink,
  User, Building2, AtSign, ChevronDown, ShieldCheck, Send, Clock, Map, Navigation, Shield,
} from "lucide-react";
import api from "../../Api/axiosInstance";

// import api from "../../Api/userApi";

const PHONE = "+91 70125 17515";

const MAPS_QUERY =
  "Sure Safe, Companypadi, Chirakkal, Wandoor, Naduvath, Kerala 676542";
const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=11.2384863,76.205786";
const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Sure%20Safe%2C%20Companypadi%2C%20Chirakkal%2C%20Wandoor%2C%20Naduvath%2C%20Kerala%20676542&z=16&output=embed";

  const lavender = "bg-[#E9E6F5]";
const cream = "bg-[#FFDF9480]";

const cards = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.3625 19.5C16.1056 19.5 13.8757 19.008 11.6729 18.024C9.47014 17.0399 7.46597 15.6451 5.66042 13.8396C3.85486 12.034 2.46007 10.0299 1.47604 7.82708C0.492014 5.62431 0 3.39444 0 1.1375C0 0.8125 0.108333 0.541667 0.325 0.325C0.541667 0.108333 0.8125 0 1.1375 0H5.525C5.77778 0 6.00347 0.0857639 6.20208 0.257292C6.40069 0.428819 6.51806 0.631944 6.55417 0.866667L7.25833 4.65833C7.29444 4.94722 7.28542 5.19097 7.23125 5.38958C7.17708 5.58819 7.07778 5.75972 6.93333 5.90417L4.30625 8.55833C4.66736 9.22639 5.09618 9.87188 5.59271 10.4948C6.08924 11.1177 6.63542 11.7181 7.23125 12.2958C7.79097 12.8556 8.37778 13.3747 8.99167 13.8531C9.60556 14.3316 10.2556 14.7694 10.9417 15.1667L13.4875 12.6208C13.65 12.4583 13.8622 12.3365 14.124 12.2552C14.3858 12.174 14.6431 12.1514 14.8958 12.1875L18.6333 12.9458C18.8861 13.0181 19.0938 13.149 19.2563 13.3385C19.4188 13.5281 19.5 13.7403 19.5 13.975V18.3625C19.5 18.6875 19.3917 18.9583 19.175 19.175C18.9583 19.3917 18.6875 19.5 18.3625 19.5V19.5M3.27708 6.5L5.06458 4.7125V4.7125V4.7125L4.60417 2.16667V2.16667V2.16667H2.19375V2.16667V2.16667C2.28403 2.90694 2.41042 3.63819 2.57292 4.36042C2.73542 5.08264 2.97014 5.79583 3.27708 6.5V6.5M12.9729 16.1958C13.6771 16.5028 14.3948 16.7465 15.126 16.9271C15.8573 17.1076 16.5931 17.225 17.3333 17.2792V17.2792V17.2792V14.8958V14.8958V14.8958L14.7875 14.3813V14.3813V14.3813L12.9729 16.1958V16.1958M3.27708 6.5V6.5V6.5V6.5V6.5V6.5V6.5V6.5V6.5V6.5V6.5V6.5V6.5M12.9729 16.1958V16.1958V16.1958V16.1958V16.1958V16.1958V16.1958V16.1958V16.1958V16.1958V16.1958V16.1958V16.1958" fill="#34005F"/>
    </svg>,
    tone: lavender,
    title: "Call Us",
    main: PHONE,
    mainClass: "text-[20px] text-[#34005f]",
    sub: "Mon – Sat: 8:30 AM – 7:30 PM",
    cta: "Call Now",
    CtaIcon: ArrowRight,
    href: "tel:+917012517515",
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.33333 13H13V10.8333H4.33333V13V13M4.33333 9.75H17.3333V7.58333H4.33333V9.75V9.75M4.33333 6.5H17.3333V4.33333H4.33333V6.5V6.5M0 21.6667V2.16667C0 1.57083 0.212153 1.06076 0.636458 0.636458C1.06076 0.212153 1.57083 0 2.16667 0H19.5C20.0958 0 20.6059 0.212153 21.0302 0.636458C21.4545 1.06076 21.6667 1.57083 21.6667 2.16667V15.1667C21.6667 15.7625 21.4545 16.2726 21.0302 16.6969C20.6059 17.1212 20.0958 17.3333 19.5 17.3333H4.33333L0 21.6667V21.6667M3.4125 15.1667H19.5V15.1667V15.1667V2.16667V2.16667V2.16667H2.16667V2.16667V2.16667V16.3854L3.4125 15.1667V15.1667M2.16667 15.1667V15.1667V2.16667V2.16667V2.16667V2.16667V2.16667V2.16667V2.16667V2.16667V2.16667V2.16667V2.16667V2.16667" fill="#6E5400"/>
    </svg>,
    tone: cream,
    title: "WhatsApp",
    main: PHONE,
    mainClass: "text-[16px] text-[#1c1b22]",
    sub: "Instant RFQ catalogs & bulk estimates.",
    cta: "Open Chat",
    CtaIcon: ExternalLink,
    href: "https://wa.me/917012517515",
    ctaClass: "text-[#765B00]",
    external: true,
  },
  {
    icon: <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.16667 17.3333C1.57083 17.3333 1.06076 17.1212 0.636458 16.6969C0.212153 16.2726 0 15.7625 0 15.1667V2.16667C0 1.57083 0.212153 1.06076 0.636458 0.636458C1.06076 0.212153 1.57083 0 2.16667 0H19.5C20.0958 0 20.6059 0.212153 21.0302 0.636458C21.4545 1.06076 21.6667 1.57083 21.6667 2.16667V15.1667C21.6667 15.7625 21.4545 16.2726 21.0302 16.6969C20.6059 17.1212 20.0958 17.3333 19.5 17.3333H2.16667V17.3333M10.8333 9.75L2.16667 4.33333V15.1667V15.1667V15.1667H19.5V15.1667V15.1667V4.33333L10.8333 9.75V9.75M10.8333 7.58333L19.5 2.16667H2.16667L10.8333 7.58333V7.58333M2.16667 4.33333V2.16667V2.16667V4.33333V15.1667V15.1667V15.1667V15.1667V15.1667V15.1667V4.33333V4.33333" fill="#34005F"/>
    </svg>,
    tone: lavender,
    title: "Email Us",
    main: "info@suresafe.com",
    mainClass: "text-[16px] text-[#32005f]",
    sub: "Tender filings & official RFQs.",
    cta: "Write Email",
    CtaIcon: ArrowRight,
    href: "mailto:Suresafe29@gmail.com",
  },
  {
    icon: <svg width="18" height="22" viewBox="0 0 18 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.66667 10.8333C9.2625 10.8333 9.77257 10.6212 10.1969 10.1969C10.6212 9.77257 10.8333 9.2625 10.8333 8.66667C10.8333 8.07083 10.6212 7.56076 10.1969 7.13646C9.77257 6.71215 9.2625 6.5 8.66667 6.5C8.07083 6.5 7.56076 6.71215 7.13646 7.13646C6.71215 7.56076 6.5 8.07083 6.5 8.66667C6.5 9.2625 6.71215 9.77257 7.13646 10.1969C7.56076 10.6212 8.07083 10.8333 8.66667 10.8333V10.8333M8.66667 18.7958C10.8694 16.7736 12.5035 14.9365 13.5688 13.2844C14.634 11.6323 15.1667 10.1653 15.1667 8.88333C15.1667 6.91528 14.5392 5.30382 13.2844 4.04896C12.0295 2.7941 10.4903 2.16667 8.66667 2.16667C6.84306 2.16667 5.30382 2.7941 4.04896 4.04896C2.7941 6.91528 2.16667 6.91528 2.16667 8.88333C2.16667 10.1653 2.69931 11.6323 3.76458 13.2844C4.82986 14.9365 6.46389 16.7736 8.66667 18.7958V18.7958M8.66667 21.6667C5.75972 19.1931 3.58854 16.8955 2.15313 14.774C0.717708 12.6524 0 10.6889 0 8.88333C0 6.175 0.871181 4.01736 2.61354 2.41042C4.35576 0.803472 6.37361 0 8.66667 0C10.9597 0 12.9774 0.803472 14.7198 2.41042C16.4622 4.01736 17.3333 6.175 17.3333 8.88333C17.3333 10.6889 16.6156 12.6524 15.1802 14.774C13.7448 16.8955 11.5739 19.1931 8.66667 21.6667V21.6667" fill="#6E5400"/>
    </svg>,
    tone: cream,
    title: "Visit Us",
    main: "Experience Center",
    mainClass: "text-[16px] text-[#1c1b22]",
   sub: "Companyppadi, Kattumunda, Wandoor, Malappuram, Kerala",
    cta: "View on Map",
    CtaIcon: ArrowDown,
    href: "#location",
  },
];

const fieldBox =
  "flex items-center gap-2 rounded-[8px] bg-[#f3f1fd] px-2.5 focus-within:ring-2 focus-within:ring-[#32005f]/40";

const inputBase =
  "w-full min-w-0 bg-transparent text-[16px] lg:text-[14px] text-[#1c1b22] placeholder:text-[#8a8794] outline-none";

function Label({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[12px] leading-4 font-[700] text-[#1c1b22]">
      {children} {required && <span className="text-red-600">*</span>}
    </label>
  );
}

function Field({ id, label, required, icon: Icon, prefix, ...props }) {
  return (
    <div>
      <Label htmlFor={id} required={required}>{label}</Label>

      <div className={`${fieldBox} py-3`}>
        {Icon && <Icon className="h-3.5 w-3.5 shrink-0 text-[#6f6b7a]" />}

        {prefix && <span className="text-[12px] font-[700] leading-4 text-[#1c221b]">{prefix}</span>}

        <input
          id={id}
          name={id}
          required={required}
          className={inputBase}
          {...props}
        />
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, iconClass = "text-[#32005f]", title, children }) {
  return (
    <div className="rounded-md bg-[#f3f1fd] px-1.5 py-1.5">
      <div className="flex items-center gap-2">
        {Icon}
        <span className="text-[12px] leading-4 font-bold text-[#1c1b22]">{title}</span>
      </div>

      <p className="pl-5 pr-1 mt-1 text-[14px] leading-5 text-[#4a4753] break-words">
        {children}
      </p>
    </div>
  );
}

export default function ContactUs() {
  const [status, setStatus] = useState("idle");

  const sending = status === "sending";

  // Submit contact enquiry using Axios API
 const handleSubmit = async (e) => {
  e.preventDefault();

  if (sending) return;

  const form = e.currentTarget;
  const data = new FormData(form);

  const payload = {
    fullName: data.get("fullName"),
    companyName: data.get("company"),
    mobileNumber: `+91${data.get("mobile")}`,
    email: data.get("email"),
    subject: data.get("subject"),
    message: data.get("message"),
  };

  setStatus("sending");

  try {
    await api.post("/contact", payload);

    form.reset();
    setStatus("success");
  } catch (err) {
    console.error("Contact enquiry error:", err);
    setStatus("error");
  }
};

  return (
    <main className="min-h-screen bg-[#faf9ff] font-['Inter',sans-serif] text-[#1c1b22] antialiased">

      {/* Hero */}
      <section className="bg-[#f4f2fe]">
        <div className="mx-auto p-4 p-8 max-sm:px-4 max-sm:py-6 sm:px-8 lg:p-10">
          <h1 className="text-3xl font-[800] leading-14 tracking-[-1.2px] text-[#34005f] max-sm:leading-10 max-sm:tracking-[-0.6px] sm:text-[48px]">
            Contact Sure Safe
          </h1>

          <p className="mt-1.5 max-w-[670px] text-[18px] font-[400] leading-[28px] text-[#4B4450] max-sm:text-[16px] max-sm:leading-6">
            Have a product requirement or need safety equipment in bulk? We're here to help.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="mx-auto grid grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:px-10 lg:grid-cols-4 lg:pb-[60px] lg:pt-[42px]">
        {cards.map(({ icon: Icon, CtaIcon, ...c }) => (
          <article key={c.title} className="flex flex-col rounded-[12px] bg-white p-6 shadow-sm max-sm:p-5">
            <div className={`flex h-12 w-12 items-center justify-center rounded-[12px] ${c.tone}`}>
              {Icon}
            </div>

            <h2 className="mt-3 text-[20px] font-[600] leading-7">{c.title}</h2>

            <p className={`font-bold leading-7 break-words ${c.mainClass}`}>
              {c.main}
            </p>

            <p className="max-w-[220px] max-sm:max-w-none text-[14px] leading-5 font-[400] text-[#4B4450]">
              {c.sub}
            </p>

            <a
              href={c.href}
              {...(c.external && { target: "_blank", rel: "noreferrer" })}
              className={`mt-auto inline-flex items-center gap-1 self-start pt-3 text-[12px] font-[700] leading-4 hover:underline max-lg:min-h-11 max-lg:text-[14px] ${c.ctaClass || "text-[#32005f]"}`}
            >
              {c.cta} <CtaIcon className="h-4 w-4" />
            </a>
          </article>
        ))}
      </section>

      {/* Form */}
      <section className="px-4 pb-12 pt-4 sm:px-6 lg:px-10 lg:pb-[67px]">
        <div className="text-center">
          <h2 className="text-[32px] font-[700] leading-10 leading-[-0.48px] max-lg:leading-9 max-sm:text-[26px]">
            Send Us a Message
          </h2>

          <p className="mx-auto mt-1 max-w-[576px] text-[16px] leading-6 text-[#4B4450]">
            Fill out the form below and our safety specialists will respond promptly with inventory status and pricing.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-6 max-w-[768px] rounded-[12px] bg-white p-5 shadow-[0_2px_10px_rgba(40,20,80,0.09)] sm:p-10"
        >
          <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            <Field
              id="fullName"
              label="Full Name"
              required
              icon={User}
              placeholder="e.g. Ramesh Menon"
            />

            <Field
              id="company"
              label="Company / Organization Name"
              icon={Building2}
              placeholder="e.g. Cochin Shipyard Contractors"
            />

            <Field
              id="mobile"
              label="Mobile Number"
              required
              prefix="+91"
              type="tel"
              inputMode="numeric"
              pattern="[0-9 ]{10,11}"
              placeholder="98765 43210"
            />

            <Field
              id="email"
              label="Email Address"
              required
              icon={AtSign}
              type="email"
              placeholder="ramesh@company.in"
            />
          </div>

          <div className="mt-3">
            <Label htmlFor="subject" required>
              Subject of Inquiry
            </Label>

            <div className="relative">
              <select
                id="subject"
                name="subject"
                required
                className="h-10 w-full appearance-none rounded-md bg-[#f3f1fd] px-2.5 text-base outline-none focus:ring-2 focus:ring-[#32005f]/40 leading-5 lg:text-[14px] max-lg:h-11 max-lg:truncate max-lg:pr-8"
              >
                <option>Bulk Purchase / Tender RFQ (Quantity 50+)</option>
                <option>Product Inquiry</option>
                <option>After-Sales Support</option>
                <option>Other</option>
              </select>

              <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6f6b7a]" />
            </div>
          </div>

          <div className="mt-3">
            <Label htmlFor="message" required>
              Message / Equipment Requirements
            </Label>

            <textarea
              id="message"
              name="message"
              required
              placeholder="Please list items of interest (e.g., 200 Safety Helmets EN 397, 50 pairs Steel Toe Boots)..."
              className="block h-[88px] w-full resize-y leading-5 rounded-[8px] bg-[#F5F2FF] p-3 text-[16px] placeholder:text-[#8a8794] outline-none focus:ring-2 focus:ring-[#32005f]/40 lg:text-[14px] max-sm:h-32"
            />
          </div>

          <p className="pt-3 flex items-start gap-1 text-[14px] leading-5 text-[#4B4450]">
            <svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.2125 10.1625L9.45 5.925L8.38125 4.85625L5.2125 8.025L3.6375 6.45L2.56875 7.51875L5.2125 10.1625V10.1625M6 15C4.2625 14.5625 2.82812 13.5656 1.69687 12.0094C0.565625 10.4531 0 8.725 0 6.825V2.25L6 0L12 2.25V6.825C12 8.725 11.4344 10.4531 10.3031 12.0094C9.17188 13.5656 7.7375 14.5625 6 15V15M6 13.425C7.3 13.0125 8.375 12.1875 9.225 10.95C10.075 9.7125 10.5 8.3375 10.5 6.825V3.28125L6 1.59375L1.5 3.28125V6.825C1.5 8.3375 1.925 9.7125 2.775 10.95C3.625 12.1875 4.7 13.0125 6 13.425V13.425M6 7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5" fill="#765B00"/>
            </svg>

            We respect your privacy. No unsolicited promotional spam guaranteed.
          </p>

          <button
            type="submit"
            disabled={sending}
            className="disabled:cursor-not-allowed disabled:opacity-70 mt-4 flex px-10 py-3 items-center cursor-pointer justify-center gap-1 rounded-[8px] bg-[#34005f] text-[14px] max-sm:w-full font-bold text-white transition hover:bg-[#46107c]"
          >
            {sending ? "Sending..." : "Send Enquiry"}

            <svg width="15" height="12" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 12V0L14.25 6L0 12V12M1.5 9.75L10.3875 6L1.5 2.25V4.875L6 6L1.5 7.125V9.75V9.75M1.5 9.75V6V2.25V4.875V4.875V7.125V7.125V9.75V9.75" fill="white"/>
            </svg>
          </button>

          <p
            role="status"
            className={`text-[14px] leading-5 ${status === "error" ? "text-red-600" : "text-green-700"} ${status === "success" || status === "error" ? "mt-3" : ""}`}
          >
            {status === "success" && "Thank you! Your enquiry has been sent."}
            {status === "error" && "Sorry, your enquiry could not be sent. Please try again."}
          </p>
        </form>
      </section>

      {/* Location */}
      <section id="location" className="mx-auto grid scroll-mt-4 grid-cols-1 gap-5 px-4 pb-16 sm:px-6 lg:px-10 lg:grid-cols-[612fr_430fr]">
        <div className="relative h-[360px] max-sm:h-[420px] overflow-hidden rounded-xl bg-[#a9dbe8] shadow-md lg:h-auto lg:min-h-[344px]">
          <iframe
            title="SURE SAFE location map"
            src={MAP_EMBED_URL}
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#32005f]/90 via-[#32005f]/20 to-transparent" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#32005f] px-3 py-1 text-[10px] font-bold text-white shadow">
              <Shield className="h-3 w-3 text-[#ffc400]" /> SURE SAFE Central Depot
            </span>

            <span className="mt-0.5 h-2.5 w-2.5 rotate-45 bg-[#ffc400]" />
          </div>

          <div className="absolute inset-x-3 bottom-3 flex flex-col items-start gap-2 rounded-lg bg-white/90 p-3 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <svg className="max-lg:shrink-0" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.9 18L7.05 10.95L0 8.1V6.7L18 0L11.3 18H9.9V18M10.55 14.3L14.6 3.4L3.7 7.45L8.6 9.4L10.55 14.3V14.3M8.6 9.4V9.4V9.4V9.4V9.4V9.4" fill="#34005F"/>
              </svg>

              <p className="max-w-[448px] text-[14px] leading-5">
  <strong>Strategically Connected:</strong> Companypadi, Chirakkal,
  Wandoor, Naduvath, Kerala 676542.
</p>
            </div>

            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 leading-4 rounded-[6px] bg-[#32005f] px-3 py-1.5 text-[12px] font-[600] text-white hover:bg-[#46107c] max-sm:w-full max-sm:justify-center max-lg:min-h-11"
            >
              Get Directions <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <aside className="flex flex-col rounded-xl bg-white shadow-[0_2px_10px_rgba(40,20,80,0.09)] p-10 max-sm:p-5">
          <div className="flex items-center gap-2">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] ${lavender}`}>
              <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.33333 9.16667C7.8375 9.16667 8.2691 8.98715 8.62813 8.62813C8.98715 8.2691 9.16667 7.8375 9.16667 7.33333C9.16667 6.82917 8.98715 6.39757 8.62813 6.03854C8.2691 5.67951 7.8375 5.5 7.33333 5.5C6.82917 5.5 6.39757 5.67951 6.03854 6.03854C5.67951 6.39757 5.5 6.82917 5.5 7.33333C5.5 7.8375 5.67951 8.2691 6.03854 8.62813C6.39757 8.98715 6.82917 9.16667 7.33333 9.16667V9.16667M7.33333 15.9042C9.19722 14.1931 10.5799 12.6385 11.4812 11.2406C12.3826 9.84271 12.8333 8.60139 12.8333 7.51667C12.8333 5.85139 12.3024 4.48785 11.2406 3.42604C10.1788 2.36424 8.87639 1.83333 7.33333 1.83333C5.79028 1.83333 4.48785 2.36424 3.42604 3.42604C2.36424 4.48785 1.83333 5.85139 1.83333 7.51667C1.83333 8.60139 2.28403 9.84271 3.18542 11.2406C4.08681 12.6385 5.46944 14.1931 7.33333 15.9042V15.9042M7.33333 18.3333C4.87361 16.2403 3.03646 14.2962 1.82187 12.501C0.607292 10.7059 0 9.04445 0 7.51667C0 5.225 0.737153 3.39931 2.21146 2.03958C3.68576 0.679861 5.39306 0 7.33333 0C9.27361 0 10.9809 0.679861 12.4552 2.03958C13.9295 3.39931 14.6667 5.225 14.6667 7.51667C14.6667 9.04445 14.059 10.7059 12.8448 12.501C11.6302 14.2962 9.79306 16.2403 7.33333 18.3333V18.3333M7.33333 7.33333V7.33333V7.33333V7.33333V7.33333V7.33333V7.33333V7.33333V7.33333V7.33333" fill="#34005F"/>
              </svg>
            </div>

            <div>
              <h3 className="text-[20px] font-bold leading-7 text-[#32005f] max-sm:text-[18px] max-sm:leading-6">
                SURE SAFE Facility
              </h3>

              <p className="text-[14px] leading-5 text-[#4B4450]">
                Central Depot &amp; Experience Center
              </p>
            </div>
          </div>

          <div className="mt-4 mb-8 space-y-2.5 max-sm:mb-0">
            <InfoRow
              icon={<svg width="12" height="17" viewBox="0 0 12 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.83333 12.0625C7.20833 10.9514 8.24653 9.88194 8.94792 8.85417C9.64931 7.82639 10 6.86111 10 5.95833C10 4.70833 9.61111 3.68056 8.83333 2.875C8.05556 2.06944 7.05556 1.66667 5.83333 1.66667C4.61111 1.66667 3.61111 2.06944 2.83333 2.875C2.05556 3.68056 1.66667 4.70833 1.66667 5.95833C1.66667 6.86111 2.01736 7.82639 2.71875 8.85417C3.42014 9.88194 4.45833 10.9514 5.83333 12.0625V12.0625M5.83333 14.1667C3.875 12.7222 2.41319 11.3194 1.44792 9.95833C0.482639 8.59722 0 7.26389 0 5.95833C0 4.22222 0.541667 2.79514 1.625 1.67708C2.70833 0.559028 4.11111 0 5.83333 0C7.55556 0 8.95833 0.559028 10.0417 1.67708C11.125 2.79514 11.6667 4.22222 11.6667 5.95833C11.6667 7.26389 11.184 8.59722 10.2188 9.95833C9.25347 11.3194 7.79167 12.7222 5.83333 14.1667V14.1667M5.83333 7.5C6.29167 7.5 6.68403 7.33681 7.01042 7.01042C7.33681 6.68403 7.5 6.29167 7.5 5.83333C7.5 5.375 7.33681 4.98264 7.01042 4.65625C6.68403 4.32986 6.29167 4.16667 5.83333 4.16667C5.375 4.16667 4.98264 4.32986 4.65625 4.65625C4.32986 4.98264 4.16667 5.375 5.83333 5.83333V7.5M0 16.6667V15H11.6667V16.6667H0V16.6667M5.83333 5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333" fill="#34005F"/>
              </svg>}
              title="Address"
            >
            Companyppadi, Kattumunda, Wandoor, Malappuram, Kerala – 679328
            </InfoRow>

            <InfoRow
              icon={<svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.0833 12.25L12.25 11.0833L9.16667 8V4.16667H7.5V8.66667L11.0833 12.25V12.25M8.33333 16.6667C7.18056 16.6667 6.09722 16.4479 5.08333 16.0104C4.06944 15.5729 3.1875 14.9792 2.4375 14.2292C1.6875 13.4792 1.09375 12.5972 0.65625 11.5833C0.21875 10.5694 0 9.48611 0 8.33333C0 7.18056 0.21875 6.09722 0.65625 5.08333C1.09375 4.06944 1.6875 3.1875 2.4375 2.4375C3.1875 1.6875 4.06944 1.09375 5.08333 0.65625C6.09722 0.21875 7.18056 0 8.33333 0C9.48611 0 10.5694 0.21875 11.5833 0.65625C12.5972 1.09375 13.4792 1.6875 14.2292 2.4375C14.9792 3.1875 15.5729 4.06944 16.0104 5.08333C16.4479 6.09722 16.6667 7.18056 16.6667 8.33333C16.6667 9.48611 16.4479 10.5694 16.0104 11.5833C15.5729 12.5972 14.9792 13.4792 14.2292 14.2292C13.4792 14.9792 12.5972 15.5729 11.5833 16.0104C10.5694 16.4479 9.48611 16.6667 8.33333 16.6667V16.6667M8.33333 8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333M8.33333 15C10.1806 15 11.7535 14.3507 13.0521 13.0521C14.3507 11.7535 15 10.1806 15 8.33333C15 6.48611 14.3507 4.91319 13.0521 3.61458C11.7535 2.31597 10.1806 1.66667 8.33333 1.66667C6.48611 1.66667 4.91319 2.31597 3.61458 3.61458C2.31597 4.91319 1.66667 6.48611 1.66667 8.33333C1.66667 10.1806 2.31597 11.7535 3.61458 13.0521C4.91319 14.3507 6.48611 15 8.33333 15V15" fill="#765B00"/>
              </svg>}
              iconClass="text-[#7a5a00]"
              title="Operating Hours"
            >
              Monday to Saturday: 8:30 AM – 7:30 PM (Sunday Closed)
            </InfoRow>

            <InfoRow
              icon={<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.125 15C12.3889 15 10.6736 14.6215 8.97917 13.8646C7.28472 13.1076 5.74306 12.0347 4.35417 10.6458C2.96528 9.25694 1.89236 7.71528 1.13542 6.02083C0.378472 4.32639 0 2.61111 0 0.875C0 0.625 0.0833333 0.416667 0.25 0.25C0.416667 0.0833333 0.625 0 0.875 0H4.25C4.44444 0 4.61806 0.0659722 4.77083 0.197917C4.92361 0.329861 5.01389 0.486111 5.04167 0.666667L5.58333 3.58333C5.61111 3.80556 5.60417 3.99306 5.5625 4.14583C5.52083 4.29861 5.44444 4.43056 5.33333 4.54167L3.3125 6.58333C3.59028 7.09722 3.92014 7.59375 4.30208 8.07292C4.68403 8.55208 5.10417 9.01389 5.5625 9.45833C5.99306 9.88889 6.44444 10.2882 6.91667 10.6562C7.38889 11.0243 7.88889 11.3611 8.41667 11.6667L10.375 9.70833C10.5 9.58333 10.6632 9.48958 10.8646 9.42708C11.066 9.36458 11.2639 9.34722 11.4583 9.375L14.3333 9.95833C14.5278 10.0139 14.6875 10.1146 14.8125 10.2604C14.9375 10.4062 15 10.5694 15 10.75V14.125C15 14.375 14.9167 14.5833 14.75 14.75C14.5833 14.9167 14.375 15 14.125 15V15M2.52083 5L3.89583 3.625V3.625V3.625L3.54167 1.66667V1.66667V1.66667H1.6875V1.66667V1.66667C1.75694 2.23611 1.85417 2.79861 1.97917 3.35417C2.10417 3.90972 2.28472 4.45833 2.52083 5V5M9.97917 12.4583C10.5208 12.6944 11.0729 12.8819 11.6354 13.0208C12.1979 13.1597 12.7639 13.25 13.3333 13.2917V13.2917V13.2917V11.4583V11.4583V11.4583L11.375 11.0625V11.0625V11.0625L9.97917 12.4583V12.4583M2.52083 5V5V5V5V5V5V5V5V5V5V5V5V5M9.97917 12.4583V12.4583V12.4583V12.4583V12.4583V12.4583V12.4583V12.4583V12.4583V12.4583V12.4583" fill="#34005F"/>
              </svg>}
              title="Contact"
            >
              {PHONE} / Suresafe29@gmail.com
            </InfoRow>
          </div>

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex min-h-[28px] items-center justify-center gap-1.5 rounded-md bg-[#32005f] px-3 py-2 text-[11px] font-bold text-white hover:bg-[#46107c] max-lg:min-h-11 max-lg:text-[13px] lg:mt-auto"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 13.5L4.5 11.925L1.0125 13.275C0.7625 13.375 0.53125 13.3469 0.31875 13.1906C0.10625 13.0344 0 12.825 0 12.5625V2.0625C0 1.9 0.046875 1.75625 0.140625 1.63125C0.234375 1.50625 0.3625 1.4125 0.525 1.35L4.5 0L9 1.575L12.4875 0.225C12.7375 0.125 12.9688 0.153125 13.1812 0.309375C13.3937 0.465625 13.5 0.675 13.5 0.9375V11.4375C13.5 11.6 13.4531 11.7437 13.3594 11.8687C13.2656 11.9937 13.1375 12.0875 12.975 12.15L9 13.5V13.5M8.25 11.6625V2.8875L5.25 1.8375V10.6125L8.25 11.6625V11.6625M9.75 11.6625L12 10.9125V2.025L9.75 2.8875V11.6625V11.6625M1.5 11.475L3.75 10.6125V1.8375L1.5 2.5875V11.475V11.475M9.75 2.8875V2.8875V11.6625V11.6625V2.8875V2.8875M3.75 1.8375V1.8375V10.6125V10.6125V1.8375V1.8375" fill="white"/>
            </svg>

            Get Directions on Google Maps
          </a>
        </aside>
      </section>

      {status === "success" && (
  <div className="fixed jakarta inset-0 z-[99999] flex items-center justify-center bg-[#160D20]/40 px-4 backdrop-blur-[3px]">

    <div className="relative w-full max-w-[320px] animate-[fadeIn_0.25s_ease-out] rounded-2xl border border-[#F0EAF5] bg-white px-6 py-7 text-center shadow-[0_20px_60px_rgba(52,0,95,0.18)]">

      {/* Close */}
      <button
        type="button"
        onClick={() => setStatus("idle")}
        className="absolute cursor-pointer right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-[#34005F]"
      >
        ✕
      </button>

      {/* Success Icon */}
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F4ECFA]">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#34005F]">
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5L10 17L19 7" />
          </svg>
        </div>
      </div>

      <p className="mb-1 text-[10px] font-bold uppercase tracking-[2px] text-[#8B65AA]">
        SureSafe
      </p>

      <h2 className="mb-2 text-[18px] jakarta font-bold text-[#34005F]">
        Message Sent!
      </h2>

      <p className="mb-6 text-[12px] jakarta leading-5 text-gray-500">
        Thank you for reaching out. Our team will connect with you shortly.
      </p>

      <button
        type="button"
        onClick={() => setStatus("idle")}
        className="w-full rounded-lg bg-[#34005F] py-2.5 text-[13px] font-semibold text-white transition duration-200 hover:bg-[#4B0082] hover:shadow-lg"
      >
        Done
      </button>

    </div>
  </div>
)}
    </main>
  );
}
