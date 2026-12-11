import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { getAllCategories } from "../../Api/userApi";

const trust = [
  { icon: <svg width="19" height="24" viewBox="0 0 19 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.09861 15.7694L14.7 9.16805L13.1104 7.58334L8.1132 12.5806L5.58055 10.0479L3.98125 11.6472L8.09861 15.7694V15.7694M9.33333 23.3333C6.62731 22.6528 4.39525 21.0972 2.63715 18.6667C0.879051 16.2361 0 13.5431 0 10.5875V3.5L9.33333 0L18.6667 3.5V10.5875C18.6667 13.5431 17.7876 16.2361 16.0295 18.6667C14.2714 21.0972 12.0394 22.6528 9.33333 23.3333V23.3333M9.33333 20.9903C11.3912 20.3324 13.0885 19.0304 14.4254 17.0844C15.7622 15.1383 16.4306 12.9727 16.4306 10.5875V5.04096L9.33333 2.37707L2.2361 5.04096V10.5875C2.2361 12.9727 2.9045 15.1383 4.24131 17.0844C5.57812 19.0304 7.27546 20.3324 9.33333 20.9903V20.9903M9.33333 11.6715V11.6715V11.6715V11.6715V11.6715V11.6715V11.6715V11.6715V11.6715V11.6715" fill="white"/>
</svg>
, t: "Genuine Products", s: "100% Original" },
  { icon: <svg width="26" height="19" viewBox="0 0 26 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.75612 18.6618C4.78676 18.6618 3.96261 18.3225 3.28367 17.6438C2.60474 16.9651 2.26527 16.1411 2.26527 15.1715H0V2.2361C0 1.6236 0.219559 1.0978 0.658677 0.658678C1.0978 0.219559 1.6236 0 2.2361 0H18.6618V4.7007H22.0889L25.6667 9.46946V15.1715H23.3771C23.3771 16.1411 23.0378 16.9651 22.3593 17.6438C21.6807 18.3225 20.8567 18.6618 19.8874 18.6618C18.918 18.6618 18.0939 18.3225 17.4149 17.6438C16.736 16.9651 16.3965 16.1411 16.3965 15.1715H9.24582C9.24582 16.1405 8.90655 16.9645 8.22799 17.6434C7.54944 18.3223 6.72548 18.6618 5.75612 18.6618V18.6618M5.75555 16.4257C6.10879 16.4257 6.40613 16.305 6.64757 16.0635C6.889 15.8221 7.00972 15.5248 7.00972 15.1715C7.00972 14.8183 6.889 14.5209 6.64757 14.2795C6.40613 14.0381 6.10879 13.9174 5.75555 13.9174C5.4023 13.9174 5.10496 14.0381 4.86352 14.2795C4.62209 14.5209 4.50137 14.8183 4.50137 15.1715C4.50137 15.5248 4.62209 15.8221 4.86352 16.0635C5.10496 16.305 5.4023 16.4257 5.75555 16.4257V16.4257M2.2361 12.9354H3.12082C3.45137 12.5563 3.83709 12.2516 4.27796 12.0215C4.71884 11.7914 5.20981 11.6764 5.75088 11.6764C6.29196 11.6764 6.78367 11.7922 7.22604 12.024C7.6684 12.2557 8.05486 12.5595 8.38542 12.9354H16.4257V2.2361H2.2361V12.9354M19.8868 16.4257C20.2401 16.4257 20.5374 16.305 20.7788 16.0635C21.0203 15.8221 21.141 15.5248 21.141 15.1715C21.141 14.8183 21.0203 14.5209 20.7788 14.2795C20.5374 14.0381 20.2401 13.9174 19.8868 13.9174C19.5336 13.9174 19.2362 14.0381 18.9948 14.2795C18.7534 14.5209 18.6326 14.8183 18.6326 15.1715C18.6326 15.5248 18.7534 15.8221 18.9948 16.0635C19.2362 16.305 19.5336 16.4257 19.8868 16.4257V16.4257M18.6618 10.5729H23.6979L20.9708 6.9368H18.6618V10.5729Z" fill="white"/>
</svg>
, t: "Fast Delivery", s: "Across Kerala" },
  { icon: <svg width="26" height="24" viewBox="0 0 26 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.6953 21.0924C12.7763 21.0924 12.8597 21.0721 12.9456 21.0316C13.0315 20.9911 13.0971 20.9482 13.1425 20.9028L22.7529 11.2875C22.9895 11.0509 23.1629 10.7841 23.2731 10.487C23.3833 10.19 23.4383 9.8929 23.4383 9.59583C23.4383 9.28148 23.3833 8.97928 23.2731 8.68923C23.1629 8.39919 22.9895 8.14398 22.7529 7.92361L17.746 2.91666C17.5256 2.68008 17.2704 2.5067 16.9803 2.39652C16.6903 2.28633 16.3881 2.23124 16.0737 2.23124C15.7767 2.23124 15.4796 2.28633 15.1825 2.39652C14.8855 2.5067 14.6187 2.68008 14.3821 2.91666L14.0272 3.27152L16.2196 5.49305C16.5048 5.76528 16.7203 6.0772 16.8661 6.42882C17.0119 6.78044 17.0849 7.15393 17.0849 7.5493C17.0849 8.35301 16.8062 9.03275 16.2487 9.58854C15.6913 10.1443 15.0108 10.4222 14.2071 10.4222C13.802 10.4222 13.4228 10.3534 13.0696 10.2156C12.7163 10.0779 12.4041 9.87317 12.1329 9.60146L9.95361 7.44722L4.82027 12.5806C4.75546 12.6454 4.70766 12.7151 4.67687 12.7897C4.64608 12.8643 4.63069 12.9443 4.63069 13.0296C4.63069 13.2001 4.69307 13.3519 4.81784 13.4847C4.94261 13.6176 5.09034 13.684 5.26102 13.684C5.34636 13.684 5.43035 13.6638 5.51299 13.6208C5.59563 13.5787 5.65963 13.535 5.705 13.4896L9.68139 9.5132L11.2467 11.0785L7.29944 15.05C7.23462 15.1148 7.18682 15.1851 7.15604 15.2615C7.12525 15.3376 7.10986 15.4178 7.10986 15.5021C7.10986 15.6706 7.17305 15.8181 7.29944 15.9445C7.42583 16.0708 7.57329 16.134 7.74181 16.134C7.82607 16.134 7.90952 16.1138 7.99216 16.0733C8.07479 16.0328 8.1388 15.9898 8.18417 15.9445L12.1606 11.9924L13.7258 13.5576L9.77861 17.5292C9.71703 17.5745 9.67004 17.6399 9.63763 17.7252C9.60523 17.8106 9.58902 17.8959 9.58902 17.9813C9.58902 18.1498 9.65222 18.2972 9.77861 18.4236C9.905 18.55 10.0525 18.6132 10.221 18.6132C10.3052 18.6132 10.3838 18.5978 10.4567 18.567C10.5297 18.5362 10.5985 18.4884 10.6633 18.4236L14.6397 14.4715L16.205 16.0368L12.2286 20.0132C12.1638 20.078 12.116 20.1485 12.0852 20.2247C12.0544 20.3008 12.039 20.3794 12.039 20.4604C12.039 20.6354 12.1046 20.7845 12.2359 20.9076C12.3671 21.0308 12.5203 21.0924 12.6953 21.0924V21.0924M12.6713 23.3285C11.9646 23.3285 11.3382 23.0903 10.7922 22.6139C10.2461 22.1375 9.92445 21.541 9.82723 20.8244C9.16612 20.7276 8.61195 20.4556 8.16473 20.0083C7.71751 19.5611 7.44528 19.0069 7.34806 18.3458C6.68695 18.2486 6.13764 17.9715 5.70014 17.5146C5.26264 17.0576 4.99528 16.5083 4.89806 15.8667C4.16241 15.7694 3.56126 15.4535 3.09459 14.9188C2.62792 14.384 2.39459 13.7521 2.39459 13.0229C2.39459 12.6438 2.46625 12.2767 2.60957 11.9216C2.75289 11.5666 2.95831 11.2548 3.22584 10.9861L9.95361 4.28265L13.6723 8.00139C13.7307 8.07593 13.8074 8.13264 13.9024 8.17153C13.9975 8.21042 14.0926 8.22987 14.1876 8.22987C14.3756 8.22987 14.5368 8.16667 14.6713 8.04028C14.8058 7.91389 14.8731 7.75646 14.8731 7.568C14.8731 7.48424 14.8552 7.3978 14.8196 7.30868C14.7839 7.21955 14.7288 7.14582 14.6543 7.08749L10.4835 2.91666C10.2631 2.68008 10.0079 2.5067 9.71785 2.39652C9.4278 2.28633 9.1256 2.23124 8.81125 2.23124C8.51418 2.23124 8.21711 2.28633 7.92004 2.39652C7.62297 2.5067 7.35625 2.67985 7.11986 2.91596L2.9536 7.10694C2.76239 7.29815 2.60927 7.51609 2.49422 7.76076C2.37918 8.00544 2.30383 8.2566 2.26818 8.51424C2.23253 8.77188 2.24469 9.03196 2.30464 9.29446C2.3646 9.55696 2.46264 9.80164 2.59875 10.0285L0.980008 11.6472C0.639729 11.2033 0.384519 10.7082 0.214378 10.1622C0.0442378 9.6161 -0.0246293 9.06436 0.00777736 8.50695C0.040184 7.95602 0.172244 7.4213 0.403956 6.90278C0.635669 6.38426 0.955692 5.92084 1.36403 5.5125L5.52514 1.35139C5.98533 0.907405 6.49946 0.571179 7.06754 0.342707C7.63562 0.114236 8.21814 0 8.81511 0C9.41207 0 9.99412 0.114236 10.5612 0.342707C11.1284 0.571179 11.6339 0.907405 12.0779 1.35139L12.4328 1.70625L12.7876 1.35139C13.2478 0.907405 13.762 0.571179 14.33 0.342707C14.8981 0.114236 15.4806 0 16.0776 0C16.6746 0 17.2566 0.114236 17.8237 0.342707C18.3909 0.571179 18.8964 0.907405 19.3404 1.35139L24.3182 6.32917C24.7622 6.77315 25.0992 7.28362 25.3293 7.86058C25.5594 8.43754 25.6744 9.02411 25.6744 9.6203C25.6744 10.2165 25.5594 10.7981 25.3293 11.3653C25.0992 11.9324 24.7622 12.438 24.3182 12.8819L14.7078 22.4681C14.4388 22.737 14.1276 22.9477 13.7743 23.1C13.4209 23.2523 13.0533 23.3285 12.6713 23.3285Z" fill="white"/>
</svg>
, t: "Best Price", s: "Guaranteed" },
  { icon: <svg width="21" height="25" viewBox="0 0 21 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.5097 24.5049V22.2688H18.7639V21.034H14.1556V11.8174H18.7639V10.5146C18.7639 8.2331 17.9586 6.28298 16.3479 4.66423C14.7373 3.04548 12.7912 2.2361 10.5097 2.2361C8.22824 2.2361 6.27893 3.04548 4.6618 4.66423C3.04467 6.28298 2.2361 8.2331 2.2361 10.5146V11.8174H6.84443V21.034H2.2361C1.6236 21.034 1.0978 20.8145 0.658677 20.3754C0.219559 19.9362 0 19.4104 0 18.7979V10.5146C0 9.07332 0.277083 7.71483 0.83125 6.43912C1.38542 5.16341 2.13889 4.04838 3.09167 3.09403C4.04444 2.13968 5.15878 1.38542 6.43467 0.83125C7.71057 0.277083 9.06925 0 10.5107 0C11.9522 0 13.3097 0.277083 14.5833 0.83125C15.8569 1.38542 16.9686 2.13968 17.9183 3.09403C18.868 4.04838 19.6191 5.16341 20.1714 6.43912C20.7238 7.71483 21 9.07332 21 10.5146V22.2688C21 22.8813 20.7804 23.4071 20.3413 23.8462C19.9022 24.2853 19.3764 24.5049 18.7639 24.5049H10.5097M2.2361 18.7979H4.60833V14.0535H2.2361V18.7979M16.3917 18.7979H18.7639V14.0535H16.3917V18.7979Z" fill="white"/>
</svg>
, t: "Dedicated Support", s: "Always With You" },
];

const quickLinks = {
  title: "Quick Links",
  items: [
    { name: "Home", path: "/" },
    { name: "Shop Products", path: "/shop" },
    // { name: "All Categories", path: "/#categories" },
    { name: "Bulk Enquiry", path: "/#bulk" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ],
};

const customerCare = {
  title: "Customer Care",
  items: ["Shipping Across Kerala", "Enquiry & Quotation FAQ", "Institutional RFQ Guide", "Terms & Proforma Policy", "Bulk Order Customization", "Privacy Policy"],
};

export default function Footer() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getAllCategories();
        const body = res?.data ?? res;
        const list = Array.isArray(body) ? body : body?.categories ?? body?.data ?? [];
        setCategories(list.slice(0, 7)); // use 6 if you want only six
      } catch (error) {
        console.error("Failed to load footer categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const columns = [
    quickLinks,
    {
      title: "Core Categories",
      items: categories.map((cat) => ({
        name: cat.name || cat.categoryName,
        path: `/shop?category=${cat._id || cat.id}`,
      })),
    },
    customerCare,
  ];

  return (
    <footer className="bg-[#36005E] jakarta text-white">

      {/* Trust strip */}
      <div className="bg-[#4B0082] text-white">
        <div className="mx-auto grid grid-cols-2 items-center gap-4 px-4 py-3 sm:px-6 md:grid-cols-4 lg:grid-cols-[repeat(5,minmax(0,1fr))_auto] lg:gap-0 lg:px-10">

          {trust.map(({ icon, t, s }) => (
            <div key={t} className="flex min-w-0 items-center gap-[10px]">
              <span className="shrink-0">{icon}</span>
              <div className="min-w-0">
                <p className="text-[11px] leading-[15px] font-bold sm:text-[12px]">{t}</p>
                <p className="text-[9px] leading-[12.5px] text-[#E9D5FF] sm:text-[10px]">{s}</p>
              </div>
            </div>
          ))}

          {/* Slanted divider */}
          <div className="hidden lg:block">
            <span
              className="ml-1 block h-[32px] w-px -skew-x-[24deg] bg-white/40"
              aria-hidden="true"
            />
          </div>

          {/* Logo */}
          <div className="col-span-2 flex items-center gap-3 md:col-span-4 lg:col-span-1">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] border border-white/20 bg-white/10">
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16.4 18.025L10.925 12.55L13.025 10.45L18.5 15.925L16.4 18.025V18.025M2.6 18.025L0.5 15.925L7.4 9.025L5.7 7.325L5 8.025L3.725 6.75V8.8L3.025 9.5L0 6.475L0.7 5.775H2.75L1.5 4.525L5.05 0.975C5.38333 0.641667 5.74167 0.4 6.125 0.25C6.50833 0.1 6.9 0.025 7.3 0.025C7.7 0.025 8.09167 0.1 8.475 0.25C8.85833 0.4 9.21667 0.641667 9.55 0.975L7.25 3.275L8.5 4.525L7.8 5.225L9.5 6.925L11.75 4.675C11.6833 4.49167 11.6292 4.3 11.5875 4.1C11.5458 3.9 11.525 3.7 11.525 3.5C11.525 2.51667 11.8625 1.6875 12.5375 1.0125C13.2125 0.3375 14.0417 0 15.025 0C15.275 0 15.5125 0.025 15.7375 0.075C15.9625 0.125 16.1917 0.2 16.425 0.3L13.95 2.775L15.75 4.575L18.225 2.1C18.3417 2.33333 18.4208 2.5625 18.4625 2.7875C18.5042 3.0125 18.525 3.25 18.525 3.5C18.525 4.48333 18.1875 5.3125 17.5125 5.9875C16.8375 6.6625 16.0083 7 15.025 7C14.825 7 14.625 6.98333 14.425 6.95C14.225 6.91667 14.0333 6.85833 13.85 6.775L2.6 18.025V18.025"
                  fill="#FFD400"
                />
              </svg>
            </span>

            <span>
              <span className="block text-[18px] leading-[18px] tracking-[-0.45px] font-extrabold">
                SURE SAFE
              </span>
              <span className="block mt-1 max-w-[92px] text-[10px] tracking-[0.5px] leading-[10px] text-[#E9D5FF] font-[500] uppercase">
                Safety Equipment &amp;<br />Tools
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto grid grid-cols-1 gap-8 px-4 pt-10 pb-6 sm:grid-cols-2 sm:gap-10 sm:px-6 sm:pt-12 lg:grid-cols-5 lg:px-10">

        {/* Brand */}
        <div className="min-w-0">
          <div className="flex items-center gap-[10px] text-[20px] font-[800] leading-[30px] tracking-[-0.5px]">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] bg-[#4B0082] border border-[#C084FC]">
              <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.24167 17.9667C5.14861 17.4472 3.4184 16.2542 2.05104 14.3877C0.683681 12.5212 0 10.4486 0 8.16979V2.75L7.24167 0L14.4833 2.75V8.16979C14.4833 10.4486 13.7997 12.5212 12.4323 14.3877C11.0649 16.2542 9.33472 17.4472 7.24167 17.9667V17.9667M7.24167 16.1448C8.83056 15.6464 10.1444 14.6495 11.1833 13.1542C12.2222 11.6589 12.7417 9.9974 12.7417 8.16979V3.94167L7.24167 1.85625L1.74167 3.94167V8.16979C1.74167 9.9974 2.26111 11.6589 3.3 13.1542C4.33889 14.6495 5.65278 15.6464 7.24167 16.1448Z" fill="#FFD400" />
              </svg>
            </span>
            SURE SAFE
          </div>

          <p className="mt-3 font-[600] text-[20px] leading-[30px] caveat text-[#FDE047]">Work Safe... Live Safe...</p>

          <p className="mt-2 text-[12px] font-[400] leading-5 text-[#E9D5FF]">
            Kerala's premier institutional supplier of industrial safety gear, personal protective equipment (PPE), workwear, and construction grade tools.
          </p>

          <div className="mt-4 flex flex-wrap leading-[15px] text-[#E9D5FF] font-[500] gap-2 text-[10px]">
            <span className="rounded-[4px] bg-[#581C87CC] border border-[#7E22CE] px-2 py-[2px]">GST Registered</span>
            <span className="rounded-[4px] bg-[#581C87CC] border border-[#7E22CE] px-2 py-[2px]">CE &amp; ISI Compliant</span>
          </div>
        </div>

        {/* Footer links */}
        {columns.map((c) => (
          <div key={c.title} className="min-w-0">
            <h4 className="text-[14px] font-[750] uppercase tracking-[0.7px] leading-[21px] text-[#ffd400]">{c.title}</h4>
            <ul className="mt-4 space-y-2 text-[13px] leading-[19.5px] font-[300] text-[#E9D5FF]">
              {c.items.map((item) => {
                const name = item.name || item;
                return (
                  <li key={item.path || name} className="break-words">
                    {item.path ? (
                      <Link to={item.path} className="hover:text-white">{name}</Link>
                    ) : (
                      <a href="#" className="hover:text-white">{name}</a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div className="min-w-0 max-w-[244px]">
          <h4 className="text-[14px] font-[750] uppercase tracking-[0.7px] leading-[21px] text-[#ffd400]">Contact Info</h4>
          <ul className="mt-4 space-y-3 text-[13px] leading-[19.5px] font-[400] text-[#E9D5FF]">
            <li className="flex min-w-0 gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#ffd400]" />
              <span className="min-w-0 break-words">NH 66 Bypass, Near Metro Pillar 384, Edappally, Kochi, Kerala 682024</span>
            </li>
            <li className="flex min-w-0 gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-[#ffd400]" />
              <span className="min-w-0 break-words">+91 (0484) 280 4499 / 98470 00000</span>
            </li>
            <li className="flex min-w-0 gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-[#ffd400]" />
              <span className="min-w-0 break-all">rfq@suresafekerala.com</span>
            </li>
            <li className="flex min-w-0 gap-3">
              <Clock size={16} className="mt-0.5 shrink-0 text-[#ffd400]" />
              <span>Mon - Sat: 8:30 AM - 7:30 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="text-center py-4 text-xs">
        <p className="mb-3 flex mx-3 sm:mx-6 lg:mx-10 py-4 border-y border-[#581C8766] flex-col items-center justify-center gap-2 font-medium text-[#E9D5FF] sm:flex-row sm:gap-3">
          <span>🛡️ 100% Quality Guaranteed (ISI / EN / CE)</span>
          <span className="hidden sm:inline">|</span>
          <span>⚡ Fast Quotation Response &lt; 2 Hours</span>
          <span className="hidden sm:inline">|</span>
          <span>🚚 Direct Kerala-Wide Dispatch &amp; Logistics</span>
        </p>

        <div className="mx-auto my-3 pt-2 flex flex-col px-4 sm:px-6 lg:px-10 items-center text-[#D8B4FE] justify-between gap-3 sm:flex-row sm:gap-2">
          <p className="max-w-full text-[10px] leading-[17px] sm:text-xs">
            © 2026 SURE SAFE - Safety Equipment & Tools. All Rights Reserved. Pure Enquiry & B2B Catalogue Platform. No online card transactions required.
          </p>
          <p className="shrink-0 text-[10px] sm:text-xs">
            Cochin • Calicut • Trivandrum • Kannur
          </p>
        </div>
      </div>
    </footer>
  );
}