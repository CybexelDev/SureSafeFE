// src/Components/SuccessModal/SuccessModal.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

/*
  MOBILE-ONLY CHANGES use `max-sm:` / `max-md:` classes,
  so screens 768px and wider (desktop) look exactly the same as before.

  All enquiry details come from the API response (`data.confirmation`):
    enquiryId      -> confirmation.enquiryId
    lines          -> confirmation.itemsRequested
    units          -> confirmation.totalVolume
    submissionTime -> confirmation.submissionTime
    status         -> confirmation.status
*/

// "2026-12-10T10:24:31.744Z" -> "10 Dec 2026, 3:54 pm" (India time)
const formatTime = (iso) => {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
};

export default function SuccessModal({
  enquiryId = "",
  lines = 0,                         // number of products (confirmation.itemsRequested)
  units = 0,                         // total quantity (confirmation.totalVolume)
  submissionTime = "",               // ISO date (confirmation.submissionTime)
  status = "",                       // e.g. "Pending" (confirmation.status)
  onClose,                           // called when the background is clicked
  phoneDisplay = "+91 94470 00000",  // shown at the bottom
  shopTo = "/shop/safety-products",
}) {
  const [copied, setCopied] = useState(false);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(enquiryId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: ignore */
    }
  };

  return (
    <div
      className="inter min-h-screen bg-[#F9F9FF] px-4 py-14 max-sm:px-3 max-sm:py-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-[774px] rounded-[16px] bg-white p-6 text-center shadow-[0_8px_10px_-6px_rgba(0,0,0,0.1),0_20px_25px_-5px_rgba(0,0,0,0.1)] sm:p-8 max-sm:p-4"
      >
        {/* reference pill */}
        <span className="inline-flex items-center gap-1 rounded-full bg-[#E9E6F5] px-4 py-1 text-[12px] font-[700] uppercase leading-4 tracking-[0.6px] text-[#1B1B25] max-sm:max-w-full max-sm:flex-wrap max-sm:justify-center max-sm:rounded-[16px] max-sm:px-3 max-sm:text-[10px] max-sm:tracking-[0.3px]">
          <span className="h-2 w-2 rounded-full bg-[#FFC703]" />
          RFQ REF: {enquiryId}
          <svg width="4" height="4" viewBox="0 0 4 4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="1.875" cy="1.875" r="1.875" fill="#CDC3D2" />
          </svg>
          <span className="text-[#34005F]">{status || "Processed & Recorded"}</span>
        </span>

        {/* icon */}
        <div className="mx-auto mt-6 grid h-24 w-24 place-items-center shadow-sm rounded-full bg-[#F5F2FF] max-sm:mt-5 max-sm:h-20 max-sm:w-20">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-[#34005F] max-sm:h-16 max-sm:w-16">
            <svg className="max-sm:h-7 max-sm:w-7" width="37" height="37" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.3333 36.6667C15.7972 36.6667 13.4139 36.1854 11.1833 35.2229C8.95278 34.2604 7.0125 32.9542 5.3625 31.3042C3.7125 29.6542 2.40625 27.7139 1.44375 25.4833C0.48125 23.2528 0 20.8694 0 18.3333C0 15.7972 0.48125 13.4139 1.44375 11.1833C2.40625 8.95278 3.7125 7.0125 5.3625 5.3625C7.0125 3.7125 8.95278 2.40625 11.1833 1.44375C13.4139 0.48125 15.7972 0 18.3333 0C20.3194 0 22.1986 0.290278 23.9708 0.870833C25.7431 1.45139 27.3778 2.26111 28.875 3.3L26.2167 6.00417C25.0556 5.27083 23.8181 4.69792 22.5042 4.28542C21.1903 3.87292 19.8 3.66667 18.3333 3.66667C14.2694 3.66667 10.809 5.09514 7.95208 7.95208C5.09514 10.809 3.66667 14.2694 3.66667 18.3333C3.66667 22.3972 5.09514 25.8576 7.95208 28.7146C10.809 31.5715 14.2694 33 18.3333 33C22.3972 33 25.8576 31.5715 28.7146 28.7146C31.5715 25.8576 33 22.3972 33 18.3333C33 17.7833 32.9694 17.2333 32.9083 16.6833C32.8472 16.1333 32.7556 15.5986 32.6333 15.0792L35.6125 12.1C35.9486 13.0778 36.2083 14.0861 36.3917 15.125C36.575 16.1639 36.6667 17.2333 36.6667 18.3333C36.6667 20.8694 36.1854 23.2528 35.2229 25.4833C34.2604 27.7139 32.9542 29.6542 31.3042 31.3042C29.6542 32.9542 27.7139 34.2604 25.4833 35.2229C23.2528 36.1854 20.8694 36.6667 18.3333 36.6667V36.6667M15.7667 26.7667L7.975 18.975L10.5417 16.4083L15.7667 21.6333L34.1 3.25417L36.6667 5.82083L15.7667 26.7667V26.7667" fill="#FFC703" />
            </svg>
          </div>
        </div>

        {/* title + text */}
        <h2 className="mt-4 text-[26px] font-[800] leading-10 tracking-[-0.8px] text-[#34005F] sm:text-[32px] max-sm:text-[22px] max-sm:leading-8">
          Enquiry Sent Successfully!
        </h2>
        <p className="mx-auto mt-1 max-w-[560px] text-[18px] leading-7 font-[400] text-[#4B4450] max-sm:text-[15px] max-sm:leading-6">
          Thank you for contacting <b className="font-[700] text-[#1B1B25]">SURE SAFE</b>. Your
          procurement request has been cataloged and routed directly to our industrial quotation
          engineers.
        </p>

        {/* summary strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 rounded-[12px] bg-[#F5F2FF] px-4 py-4 md:grid-cols-4 sm:px-4 max-sm:gap-3 max-sm:px-2">
          <Stat label="Enquiry ID">
            <button
              type="button"
              onClick={copyId}
              className="inline-flex cursor-pointer items-center gap-1 text-[#34005F]"
              aria-label="Copy enquiry ID"
            >
              {enquiryId}
              {copied ? (
                <span className="text-[10px] text-[#25A244]">Copied</span>
              ) : (
                <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 10.6667C3.63333 10.6667 3.31944 10.5361 3.05833 10.275C2.79722 10.0139 2.66667 9.7 2.66667 9.33333V1.33333C2.66667 0.966667 2.79722 0.652778 3.05833 0.391667C3.31944 0.130556 3.63333 0 4 0H10C10.3667 0 10.6806 0.130556 10.9417 0.391667C11.2028 0.652778 11.3333 0.966667 11.3333 1.33333V9.33333C11.3333 9.7 11.2028 10.0139 10.9417 10.275C10.6806 10.5361 10.3667 10.6667 10 10.6667H4V10.6667M4 9.33333H10V1.33333H4V9.33333M1.33333 13.3333C0.966667 13.3333 0.652778 13.2028 0.391667 12.9417C0.130556 12.6806 0 12.3667 0 12V2.66667H1.33333V12H8.66667V13.3333H1.33333V13.3333" fill="#4B4450" />
                </svg>
              )}
            </button>
          </Stat>

          <Stat label="Submission Time">{formatTime(submissionTime)}</Stat>

          <Stat label="Items Requested">
            <span className="inline-flex items-center gap-1">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.625 6.75L6.75 0L10.875 6.75H2.625V6.75M10.875 15C9.9375 15 9.14062 14.6719 8.48438 14.0156C7.82812 13.3594 7.5 12.5625 7.5 11.625C7.5 10.6875 7.82812 9.89062 8.48438 9.23438C9.14062 8.57812 9.9375 8.25 10.875 8.25C11.8125 8.25 12.6094 8.57812 13.2656 9.23438C13.9219 9.89062 14.25 10.6875 14.25 11.625C14.25 12.5625 13.9219 13.3594 13.2656 14.0156C12.6094 14.6719 11.8125 15 10.875 15V15M0 14.625V8.625H6V14.625H0V14.625M10.875 13.5C11.4 13.5 11.8438 13.3188 12.2063 12.9563C12.5688 12.5938 12.75 12.15 12.75 11.625C12.75 11.1 12.5688 10.6562 12.2063 10.2937C11.8438 9.93125 11.4 9.75 10.875 9.75C10.35 9.75 9.90625 9.93125 9.54375 10.2937C9.18125 10.6562 9 11.1 9 11.625C9 12.15 9.18125 12.5938 9.54375 12.9563C9.90625 13.3188 10.35 13.5 10.875 13.5V13.5M1.5 13.125H4.5V10.125H1.5V13.125V13.125M5.2875 5.25H8.2125L6.75 2.8875L5.2875 5.25V5.25" fill="#34005F" />
              </svg>
              {lines} {lines === 1 ? "Product" : "Products"}
            </span>
          </Stat>

          <Stat label="Total Volume">
            <span className="inline-flex items-center gap-1">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.25 15C1.8375 15 1.48438 14.8531 1.19062 14.5594C0.896875 14.2656 0.75 13.9125 0.75 13.5V5.04375C0.525 4.90625 0.34375 4.72813 0.20625 4.50938C0.06875 4.29063 0 4.0375 0 3.75V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0H13.5C13.9125 0 14.2656 0.146875 14.5594 0.440625C14.8531 0.734375 15 1.0875 15 1.5V3.75C15 4.0375 14.9312 4.29063 14.7937 4.50938C14.6562 4.72813 14.475 4.90625 14.25 5.04375V13.5C14.25 13.9125 14.1031 14.2656 13.8094 14.5594C13.5156 14.8531 13.1625 15 12.75 15H2.25V15M2.25 5.25V13.5H12.75V5.25H2.25V5.25M1.5 3.75H13.5V1.5H1.5V3.75M5.25 9H9.75V7.5H5.25V9V9" fill="#765B00" />
              </svg>
              {units} {units === 1 ? "Unit" : "Units"}
            </span>
          </Stat>
        </div>

        {/* what happens next */}
        <div className="relative mt-5 overflow-hidden rounded-[12px] bg-[linear-gradient(135deg,#34005F_0%,#4B1F7A_100%)] p-6 text-left shadow-md max-sm:p-4">
          <svg
            className="pointer-events-none absolute -right-5 top-20 h-[120px] w-auto -translate-y-1/2 text-white/10 max-sm:top-16 max-sm:h-[90px]"
            viewBox="0 0 107 134"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M46.3333 90.3333L84 52.6667L74.5 43.1667L46.3333 71.3333L32.3333 57.3333L22.8333 66.8333L46.3333 90.3333V90.3333M53.3333 133.333C37.8889 129.444 25.1389 120.583 15.0833 106.75C5.02778 92.9167 0 77.5556 0 60.6667V20L53.3333 0L106.667 20V60.6667C106.667 77.5556 101.639 92.9167 91.5833 106.75C81.5278 120.583 68.7778 129.444 53.3333 133.333V133.333M53.3333 119.333C64.8889 115.667 74.4444 108.333 82 97.3333C89.5556 86.3333 93.3333 74.1111 93.3333 60.6667V29.1667L53.3333 14.1667L13.3333 29.1667V60.6667C13.3333 74.1111 17.1111 86.3333 24.6667 97.3333C32.2222 108.333 41.7778 115.667 53.3333 119.333V119.333"
              fill="currentColor"
            />
          </svg>
          <h3 className="relative flex items-center gap-2 text-[20px] font-[700] leading-7 text-white max-sm:text-[17px] max-sm:leading-6">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.3 14.7L14.7 13.3L11 9.6V5H9V10.4L13.3 14.7V14.7M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 18.6875 13.9 19.2125C12.6833 19.7375 11.3833 20 10 20V20M10 18C12.2167 18 14.1042 17.2208 15.6625 15.6625C17.2208 14.1042 18 12.2167 18 10C18 7.78333 17.2208 5.89583 15.6625 4.3375C14.1042 2.77917 12.2167 2 10 2C7.78333 2 5.89583 2.77917 4.3375 4.3375C2.77917 5.89583 2 7.78333 2 10C2 12.2167 2.77917 14.1042 4.3375 15.6625C5.89583 17.2208 7.78333 18 10 18V18" fill="#FFC703" />
            </svg>
            What happens next?
          </h3>
          <p className="relative mt-2 text-[16px] leading-6 text-[#C9A8E8] max-sm:text-[14px] max-sm:leading-5">
            Our sales team will review your requirements and contact you shortly with pricing,
            availability and further details.
          </p>
        </div>

        {/* buttons */}
        <div className="mt-5 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center max-md:flex-wrap">
          <Link
            to={shopTo}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-white px-6 text-[13px] font-[700] text-[#34005F] shadow-sm ring-1 ring-[#F1EBFF] hover:bg-[#F5F2FF] max-sm:h-11"
          >
            <svg width="17" height="15" viewBox="0 0 17 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.8724 6.70833V13.3333C15.8724 13.7917 15.7093 14.184 15.3829 14.5104C15.0565 14.8368 14.6641 15 14.2058 15H2.53912C2.08078 15 1.68842 14.8368 1.36203 14.5104C1.03564 14.184 0.872449 13.7917 0.872449 13.3333V6.70833C0.553005 6.41667 0.306477 6.04167 0.132866 5.58333C-0.0407455 5.125 -0.0442177 4.625 0.122449 4.08333L0.997449 1.25C1.10856 0.888889 1.30648 0.590278 1.5912 0.354167C1.87592 0.118056 2.20578 0 2.58078 0H14.1641C14.5391 0 14.8655 0.114583 15.1433 0.34375C15.4211 0.572917 15.6224 0.875 15.7474 1.25L16.6224 4.08333C16.7891 4.625 16.7856 5.11806 16.612 5.5625C16.4384 6.00694 16.1919 6.38889 15.8724 6.70833V6.70833M10.2058 5.83333C10.5808 5.83333 10.8655 5.70486 11.0599 5.44792C11.2544 5.19097 11.3308 4.90278 11.2891 4.58333L10.8308 1.66667H9.20578V4.75C9.20578 5.04167 9.303 5.29514 9.49745 5.51042C9.69189 5.72569 9.928 5.83333 10.2058 5.83333V5.83333M6.45578 5.83333C6.77523 5.83333 7.03564 5.72569 7.23703 5.51042C7.43842 5.29514 7.53912 5.04167 7.53912 4.75V1.66667H5.91412L5.45578 4.58333C5.40023 4.91667 5.47314 5.20833 5.67453 5.45833C5.87592 5.70833 6.13634 5.83333 6.45578 5.83333V5.83333M2.74745 5.83333C2.99745 5.83333 3.2162 5.74306 3.4037 5.5625C3.5912 5.38194 3.70578 5.15278 3.74745 4.875L4.20578 1.66667H2.58078L1.74745 4.45833C1.66412 4.73611 1.70925 5.03472 1.88287 5.35417C2.05648 5.67361 2.34467 5.83333 2.74745 5.83333V5.83333M13.9974 5.83333C14.4002 5.83333 14.6919 5.67361 14.8724 5.35417C15.053 5.03472 15.0947 4.73611 14.9974 4.45833L14.1224 1.66667H12.5391L12.9974 4.875C13.0391 5.15278 13.1537 5.38194 13.3412 5.5625C13.5287 5.74306 13.7474 5.83333 13.9974 5.83333V5.83333M2.53912 13.3333H14.2058V7.45833C14.1363 7.48611 14.0912 7.5 14.0704 7.5C14.0495 7.5 14.0252 7.5 13.9974 7.5C13.6224 7.5 13.2926 7.4375 13.0079 7.3125C12.7231 7.1875 12.4419 6.98611 12.1641 6.70833C11.9141 6.95833 11.6294 7.15278 11.3099 7.29167C10.9905 7.43056 10.6502 7.5 10.2891 7.5C9.91412 7.5 9.56342 7.43056 9.23703 7.29167C8.91064 7.15278 8.62245 6.95833 8.37245 6.70833C8.13634 6.95833 7.86203 7.15278 7.54953 7.29167C7.23703 7.43056 6.90023 7.5 6.53912 7.5C6.13634 7.5 5.77175 7.43056 5.44537 7.29167C5.11898 7.15278 4.83078 6.95833 4.58078 6.70833C4.28912 7 4.00092 7.20486 3.7162 7.32292C3.43148 7.44097 3.10856 7.5 2.74745 7.5C2.71967 7.5 2.68842 7.5 2.6537 7.5C2.61898 7.5 2.58078 7.48611 2.53912 7.45833V13.3333" fill="#34005F" />
            </svg>
            Continue Shopping
          </Link>
        </div>

        <p className="mt-6 text-[14px] leading-5 text-[#4B4450] max-sm:mt-5 max-sm:text-[13px]">
          Need immediate assistance? Contact our sales team directly:{" "}
          <b className="font-[700] text-[#34005F]">{phoneDisplay}</b>
        </p>
      </div>
    </div>
  );
}

function Stat({ label, children }) {
  return (
    <div className="px-2">
      <p className="text-[12px] font-[600] uppercase leading-4 tracking-[0.3px] text-[#4B4450] max-sm:text-[11px]">{label}</p>
      <div className="mt-1 text-[14px] font-[700] leading-5 text-[#1B1B25] max-sm:text-[13px]">{children}</div>
    </div>
  );
}