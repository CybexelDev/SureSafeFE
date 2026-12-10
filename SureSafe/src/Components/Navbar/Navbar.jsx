import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Truck, ShieldCheck, Headphones, User, Search, Heart, ShoppingCart,
  MessageCircle, Menu, X, ChevronDown,
} from "lucide-react";

import { useCart } from "../../Context/CartContext";
import { getAllCategories, getAllProducts } from "../../Api/userApi";

/*
  MOBILE-ONLY CHANGES in this file use `max-md:` / `max-sm:` classes,
  so screens 768px and wider (desktop) look exactly the same as before.
*/

// Convert category name into URL slug
const slugify = (value) =>
  value
    ?.toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Backend uses `label` for the product name
const productName = (p) => p.label || p.name || "";

// Category page URL for a product
const categoryPath = (p) => {
  const cat = p.category;
  const slug = cat?.slug || slugify(cat?.name || "");
  return slug ? `/shop/${slug}` : "/shop";
};

export default function Navbar() {
  const { unseenCount } = useCart();

  const navigate = useNavigate();
  const { pathname, hash, key } = useLocation();

  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [search, setSearch] = useState("");

  // Dynamic categories
  const [shopCategories, setShopCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  // Search results from backend
  const [results, setResults] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);

  // Fetch all categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategories();

        const data = response?.data ?? response;

        const categories = Array.isArray(data)
          ? data
          : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.categories)
          ? data.categories
          : [];

        setShopCategories(categories);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Search products on the backend (waits 300ms after typing stops)
  useEffect(() => {
    const keyword = search.trim();

    if (!keyword) {
      setResults([]);
      setProductsLoading(false);
      return;
    }

    setProductsLoading(true);
    let ignore = false;

    const timer = setTimeout(async () => {
      try {
        const products = await getAllProducts(keyword);

        // Keep only products whose name matches (ignore SKU matches)
        const byName = (Array.isArray(products) ? products : []).filter((p) => {
  const keywordLower = keyword.toLowerCase();

  return (
    p.label?.toLowerCase().includes(keywordLower) ||
    p.sku?.toLowerCase().includes(keywordLower)
  );
});

if (!ignore) setResults(byName.slice(0, 8));

        if (!ignore) setResults(byName.slice(0, 8));
      } catch (error) {
        console.error("Product search failed:", error);
        if (!ignore) setResults([]);
      } finally {
        if (!ignore) setProductsLoading(false);
      }
    }, 300);

    // Cancel the timer and ignore old responses when the keyword changes
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search]);

  // Dynamic navbar menu items
  const menuItems = [
    { name: "Home", path: "/" },
    {
      name: "Shop",
      path: "/shop",
      // dropdown: shopCategories.map((cat) => {
      //   const categoryName = cat.name || cat.label || "Category";

      //   return {
      //     name: categoryName,
      //     path: `/shop/${cat.slug || slugify(categoryName)}`,
      //   };
      // }),
    },
    { name: "Safety Essentials", path: "/#essentials" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
    { name: "Bulk Enquiry", path: "/#bulk", badge: "B2B" },
  ];

  useEffect(() => {
    setOpenMenu(null);
    setOpen(false);
    setSearch("");
  }, [key]);

  // Scroll to the section, or to the top if there's no hash
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    let timer;
    let tries = 0;

    const scrollToSection = () => {
      const el = document.getElementById(hash.slice(1));

      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else if (tries++ < 20) {
        timer = setTimeout(scrollToSection, 100);
      }
    };

    scrollToSection();

    return () => clearTimeout(timer);
  }, [pathname, hash, key]);

  // Matches both the page and the #section
  const isPathActive = (path) => {
    const [itemPath, itemHash] = path.split("#");

    if (itemHash) {
      return pathname === itemPath && hash === `#${itemHash}`;
    }

    if (itemPath === "/") {
      return pathname === "/" && !hash;
    }

    return pathname.startsWith(itemPath);
  };

  /* ---------- Search ---------- */

  // Enter key → open Shop page with search word
  const handleSearchSubmit = (e) => {
    e.preventDefault();

    const keyword = search.trim();
    if (!keyword) return;

    const base = results[0] ? categoryPath(results[0]) : "/shop";
    navigate(`${base}?q=${encodeURIComponent(keyword)}`);
  };

  const searchResults = search.trim() && (
    <ul className="absolute left-0 right-0 top-full z-[60] mt-1 max-h-72 overflow-y-auto rounded-[6px] border border-[#E5E7EB] bg-white py-1 shadow-lg jakarta text-[14px]">
      {productsLoading ? (
        <li className="px-4 py-2 text-[#6B7280]">Loading products...</li>
      ) : results.length ? (
        results.map((p) => (
          <li key={p._id}>
            <Link
              to={`${categoryPath(p)}?q=${encodeURIComponent(productName(p))}`}
              className="block px-4 py-2 text-[#0D1B2A] hover:bg-[#F5EEFF]"
            >
              {productName(p)}
            </Link>
          </li>
        ))
      ) : (
        <li className="px-4 py-2 text-[#6B7280]">No products found</li>
      )}
    </ul>
  );

  // WhatsApp
  const WHATSAPP_NUMBER = "919876543210";

  const WHATSAPP_MESSAGE = `Hello Sure Safe Team,

I would like to place an order for safety equipment. Please share your product catalogue, price list, and delivery details.

Looking forward to your response. Thank you!`;

  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE
  )}`;

  return (
    <header className="relative top-0 z-50 bg-white shadow-sm">

      {/* Top info bar */}
      <div className="bg-[#3b0764] text-[11px] text-white md:text-[11px] lg:text-[12px]">
        <div className="mx-auto flex items-center justify-between max-md:justify-center md:grid md:grid-cols-4 jakarta leading-[18px] font-[600] px-4 py-1.5 lg:px-6">

          <span className="flex items-center gap-1.5 md:pr-3 lg:pr-4">
            <svg className="shrink-0" width="15" height="10" viewBox="0 0 15 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.2 10C2.64444 10 2.17222 9.80556 1.78333 9.41667C1.39444 9.02778 1.2 8.55556 1.2 8H0V1.2C0 0.87 0.1175 0.5875 0.3525 0.3525C0.5875 0.1175 0.87 0 1.2 0H10.4V2.4H12.4L14.4 5.2V8H13.2C13.2 8.55556 13.0056 9.02778 12.6167 9.41667C12.2278 9.80556 11.7556 10 11.2 10C10.6444 10 10.1722 9.80556 9.78333 9.41667C9.39444 9.02778 9.2 8.55556 9.2 8H5.2C5.2 8.55556 5.00556 9.02778 4.61667 9.41667C4.22778 9.80556 3.75556 10 3.2 10V10M3.2 8.8C3.42222 8.8 3.61111 8.72222 3.76667 8.56667C3.92222 8.41111 4 8.22222 4 8C4 7.77778 3.92222 7.58889 3.76667 7.43333C3.61111 7.27778 3.42222 7.2 3.2 7.2C2.97778 7.2 2.78889 7.27778 2.63333 7.43333C2.47778 7.58889 2.4 7.77778 2.4 8C2.4 8.22222 2.47778 8.41111 2.63333 8.56667C2.78889 8.72222 2.97778 8.8 3.2 8.8V8.8M1.2 6.8H1.6C1.78889 6.54444 2.02222 6.34722 2.3 6.20833C2.57778 6.06944 2.87778 6 3.2 6C3.52222 6 3.82222 6.06944 4.1 6.20833C4.37778 6.34722 4.6085 6.54444 4.79216 6.8H9.2V1.2H1.2V1.2V1.2V6.8V6.8M11.2 8.8C11.4222 8.8 11.6111 8.72222 11.7667 8.56667C11.9222 8.41111 12 8.22222 12 8C12 7.77778 11.9222 7.58889 11.7667 7.43333C11.6111 7.27778 11.4222 7.2 11.2 7.2C10.9778 7.2 10.7889 7.27778 10.6333 7.43333C10.4778 7.58889 10.4 7.77778 10.4 8C10.4 8.22222 10.4778 8.41111 10.6333 8.56667C10.7889 8.72222 10.9778 8.8 11.2 8.8V8.8M10.4 5.6L13.2 5.58333L11.7833 3.6H10.4V5.6V5.6M5.23333 4.05V4.05V4.05V4.05V4.05V4.05V4.05V4.05V4.05V4.05V4.05V4.05V4.05" fill="white"/>
            </svg>
            Free Shipping All Over Kerala
          </span>

          <span className="hidden items-center gap-1.5 border-l border-white/25 md:flex md:px-3 lg:px-4">
            <svg className="shrink-0" width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.5 8.75L8.16667 5.06667L7.31667 4.21667L4.5 7.05L3.08333 5.63333L2.23333 6.48333L4.5 8.75V8.75M5.2 12.8C3.7 12.4333 2.45833 11.5842 1.475 10.2526C0.491667 8.92103 0 7.44238 0 5.81667V2L5.2 0L10.4 2V5.81667C10.4 7.44238 9.90833 8.92103 8.925 10.2526C7.94167 11.5842 6.7 12.4333 5.2 12.8V12.8M5.2 11.55C6.35556 11.1917 7.31111 10.475 8.06667 9.4C8.82222 8.325 9.2 7.13056 9.2 5.81667V2.81667L5.2 1.28333L1.2 2.81667V5.81667C1.2 7.13056 1.57778 8.325 2.33333 9.4C3.08889 10.475 4.04444 11.1917 5.2 11.55V11.55M5.2 6.41667V6.41667V6.41667V6.41667V6.41667V6.41667V6.41667V6.41667V6.41667V6.41667" fill="white"/>
            </svg>
            100% Genuine Products
          </span>

          <span className="hidden items-center gap-1.5 border-l border-white/25 md:flex md:px-3 lg:px-4">
            <svg className="shrink-0" width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.6 11.2V10H10.8V10V10V5.54996C10.8 4.32776 10.3735 3.28611 9.52036 2.425C8.66727 1.56389 7.62838 1.13333 6.40369 1.13333C5.17901 1.13333 4.13889 1.56389 3.28333 2.425C2.42778 3.28611 2 4.32778 2 5.55V9.33333H1.2C0.87 9.33333 0.5875 9.21257 0.3525 8.97104C0.1175 8.72951 0 8.43917 0 8.1V6.86667C0 6.61111 0.0722222 6.38333 0.216667 6.18333C0.361111 5.98333 0.555556 5.85556 0.8 5.8L0.85 4.95C0.95 4.25 1.16111 3.59722 1.48333 2.99167C1.80556 2.38611 2.21389 1.86111 2.70833 1.41667C3.20278 0.972222 3.7666 0.625 4.39981 0.375C5.03301 0.125 5.69968 0 6.39981 0C7.09994 0 7.76557 0.125313 8.39671 0.37594C9.02785 0.626567 9.59174 0.973789 10.0884 1.41761C10.585 1.86142 10.9944 2.38333 11.3167 2.98333C11.6389 3.58333 11.85 4.23333 11.95 4.93333L12 5.8C12.2333 5.85556 12.425 5.975 12.575 6.15833C12.725 6.34167 12.8 6.55556 12.8 6.8V8.2C12.8 8.44444 12.725 8.65833 12.575 8.84167C12.425 9.025 12.2333 9.14444 12 9.2V10C12 10.33 11.8825 10.6125 11.6475 10.8475C11.4125 11.0825 11.13 11.2 10.8 11.2H5.6V11.2M4.60351 6.8C4.4345 6.8 4.29167 6.74284 4.175 6.62851C4.05833 6.51418 4 6.37251 4 6.20351C4 6.0345 4.05716 5.89167 4.17149 5.775C4.28582 5.65833 4.42749 5.6 4.59649 5.6C4.7655 5.6 4.90833 5.65716 5.025 5.77149C5.14167 5.88582 5.2 6.02749 5.2 6.19649C5.2 6.3655 5.14284 6.50833 5.02851 6.625C4.91418 6.74167 4.77251 6.8 4.60351 6.8V6.8M8.20351 6.8C8.0345 6.8 7.89167 6.74284 7.775 6.62851C7.65833 6.51418 7.6 6.37251 7.6 6.20351C7.6 6.0345 7.65716 5.89167 7.77149 5.775C7.88582 5.65833 8.02748 5.6 8.19649 5.6C8.3655 5.6 8.50833 5.65716 8.625 5.77149C8.74167 5.88582 8.8 6.02749 8.8 6.19649C8.8 6.3655 8.74284 6.50833 8.62851 6.625C8.51418 6.74167 8.37251 6.8 8.20351 6.8V6.8M2.81667 5.96667C2.71667 4.88889 3.02612 3.95833 3.74503 3.175C4.46393 2.39167 5.36004 2 6.43333 2C7.34444 2 8.13611 2.30556 8.80833 2.91667C9.48056 3.52778 9.86667 4.28889 9.96667 5.2C9.02222 5.2 8.16389 4.94167 7.39167 4.425C6.61944 3.90833 6.02222 3.23333 5.6 2.4C5.44444 3.18889 5.125 3.89722 4.64167 4.525C4.15833 5.15278 3.55 5.63333 2.81667 5.96667V5.96667" fill="white"/>
            </svg>
            24/7 Customer Support
          </span>
        </div>
      </div>

      {/* Main header */}
      <div className="mx-auto bg-[#FFFFFF] flex items-center gap-3 max-md:gap-2 px-4 max-sm:px-3 sm:px-6 py-3 lg:gap-6 lg:px-10">

        <button
          className="grid h-10 w-10 shrink-0 place-items-center md:hidden max-sm:-ml-1 max-sm:h-9 max-sm:w-9"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <Link to="/" className="flex min-w-0 items-center gap-3 max-sm:gap-2">
          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-[8px] bg-[#4a0d7d] sm:h-[44px] sm:w-[44px] max-sm:h-9 max-sm:w-9">

            <svg
              className="-mt-1 block h-[22px] w-[18px] sm:h-6 sm:w-5"
              viewBox="0 0 18 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.66667 21.6667C6.15544 21.0347 4.08319 19.5925 2.44991 17.3401C0.816638 15.0877 0 12.5892 0 9.8448V3.25L8.66667 0L17.3333 3.25V9.8448C17.3333 12.5892 16.5167 15.0877 14.8834 17.3401C13.2501 19.5925 11.1779 21.0347 8.66667 21.6667V21.6667M8.66667 19.4413C10.561 18.838 12.1254 17.6376 13.36 15.8404C14.5945 14.0431 15.2118 12.0446 15.2118 9.8448V4.71025L8.66667 2.2547L2.12154 4.71025V9.8448C2.12154 12.0446 2.73881 14.0431 3.97336 15.8404C5.20791 17.6376 6.77234 18.838 8.66667 19.4413V19.4413"
                fill="white"
              />
            </svg>

            <svg
              className="absolute bottom-1 right-1 block h-3 w-3 sm:h-3.5 sm:w-3.5"
              viewBox="0 0 11 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.8125 10.5L6.42188 7.10938L7.48438 6.04688L10.875 9.4375L9.8125 10.5V10.5M1.4375 10.5L0.375 9.4375L4.5625 5.25L3.5625 4.25L2.96875 4.84375L2.15625 4.03125V5.125L1.75 5.53125L0 3.78125L0.40625 3.375H1.5L0.9375 2.79688L3.1875 0.546875C3.36458 0.369792 3.5651 0.234375 3.78906 0.140625C4.01302 0.046875 4.25 0 4.5 0C4.75 0 4.98698 0.046875 5.21094 0.140625C5.4349 0.234375 5.63542 0.369792 5.8125 0.546875L4.45312 1.89062L5.1875 2.625L4.625 3.1875L5.625 4.1875L6.92188 2.89062C6.86979 2.75521 6.82812 2.61979 6.79688 2.48438C6.76562 2.34896 6.75 2.20833 6.75 2.0625C6.75 1.48958 6.95052 1.0026 7.35156 0.601562C7.7526 0.200521 8.23958 0 8.8125 0C8.95833 0 9.09896 0.015625 9.23438 0.046875C9.36979 0.078125 9.50521 0.119792 9.64062 0.171875L8.28125 1.53125L9.34375 2.59375L10.7031 1.23438C10.7656 1.35938 10.8099 1.49219 10.8359 1.63281C10.862 1.77344 10.875 1.91667 10.875 2.0625C10.875 2.63542 10.6745 3.11979 10.2734 3.51562C9.8724 3.91146 9.38542 4.10938 8.8125 4.10938C8.66667 4.10938 8.52604 4.09635 8.39062 4.07031C8.25521 4.04427 8.11979 4 7.98438 3.9375L1.4375 10.5V10.5"
                fill="#FFD400"
              />
            </svg>
          </span>

          <span className="jakarta">
            <span className="block text-[16px] font-[800] tracking-[-0.6px] leading-[24px] text-[#4B0082] sm:text-[24px] max-sm:text-[15px]">
              SURE SAFE
            </span>
            <span className="hidden text-[9px] leading-[16.5px] tracking-[0.55px] sm:text-[11px] font-[700] uppercase text-[#0D1B2A] sm:block">
              Safety Equipment<br />&amp; Tools
            </span>
          </span>
        </Link>

        {/* Desktop search */}
        <form
          className="relative mx-auto hidden max-w-[592px] flex-1 md:flex"
          onSubmit={handleSearchSubmit}
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for products..."
            className="w-full rounded-l-[6px] border jakarta font-[400] text-[14px] border-[#D1D5DB] px-[14px] py-[11px] text-sm outline-none placeholder:text-[#9CA3AF] focus:border-[#4a0d7d]"
          />

          <button
            type="submit"
            className="rounded-r-[6px] bg-[#4a0d7d] px-4 py-2 text-white"
            aria-label="Search"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.9375 14L7.95833 9.02083C7.54167 9.32639 7.08478 9.56597 6.58766 9.73958C6.09055 9.91319 5.56157 10 5.00072 10C3.61135 10 2.43056 9.51389 1.45833 8.54167C0.486111 7.56944 0 6.38889 0 5C0 3.61111 0.486111 2.43056 1.45833 1.45833C2.43056 0.486111 3.61111 0 5 0C6.38889 0 7.56944 0.486111 8.54167 1.45833C9.51389 2.43056 10 3.61135 10 5.00072C10 5.56157 9.91319 6.09055 9.73958 6.58766C9.56597 7.08478 9.32639 7.54167 9.02083 7.95833L14 12.9375L12.9375 14V14M5 8.5C5.97222 8.5 6.79861 8.15972 7.47917 7.47917C8.15972 6.79861 8.5 5.97222 8.5 5C8.5 4.02778 8.15972 3.20139 7.47917 2.52083C6.79861 1.84028 5.97222 1.5 5 1.5C4.02778 1.5 3.20139 1.84028 2.52083 2.52083C1.84028 3.20139 1.5 4.02778 1.5 5C1.5 5.97222 1.84028 6.79861 2.52083 7.47917C3.20139 8.15972 4.02778 8.5 5 8.5V8.5" fill="white"/>
            </svg>
          </button>

          {searchResults}
        </form>

        <div className="ml-auto flex items-center gap-2 sm:gap-3 max-sm:gap-1.5">

          {/* WhatsApp */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-[6px] bg-[#25D366] px-2.5 py-2 text-white sm:px-4 max-sm:h-9 max-sm:w-9 max-sm:justify-center max-sm:p-0"
            aria-label="Order on WhatsApp"
          >
            <svg className="max-sm:h-[20px] max-sm:w-[20px]" width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.9517 3.92522C21.7141 2.67562 20.24 1.68497 18.6155 1.01106C16.991 0.337158 15.2486 -0.00651514 13.4899 9.35298e-05C6.12056 9.35298e-05 0.11475 6.00422 0.108 13.3752C0.108 15.736 0.725625 18.0327 1.89169 20.0662L0 27.0001L7.09425 25.1405C9.05595 26.2107 11.2552 26.7707 13.4899 26.7689H13.4966C20.8676 26.7689 26.8717 20.7648 26.8785 13.387C26.88 11.6288 26.5337 9.88755 25.8594 8.26368C25.1852 6.63981 24.1981 5.16536 22.9517 3.92522ZM13.4899 24.5043C11.4972 24.5027 9.5415 23.9666 7.82662 22.9518L7.42162 22.7088L3.213 23.8124L4.33687 19.7067L4.07363 19.2832C2.95955 17.5118 2.37034 15.461 2.37431 13.3685C2.37431 7.24959 7.36425 2.25797 13.4966 2.25797C14.9576 2.25535 16.4046 2.54193 17.7542 3.1012C19.1039 3.66046 20.3295 4.48135 21.3604 5.51653C22.3946 6.54784 23.2146 7.77364 23.773 9.12327C24.3314 10.4729 24.6172 11.9197 24.6139 13.3803C24.6071 19.5211 19.6172 24.5043 13.4899 24.5043ZM19.5902 16.1782C19.2577 16.0111 17.6158 15.2028 17.307 15.088C16.9999 14.9783 16.7754 14.921 16.5561 15.2551C16.3316 15.5875 15.6904 16.3452 15.498 16.5629C15.3056 16.7873 15.1065 16.8127 14.7724 16.6473C14.4399 16.4785 13.3616 16.1275 12.0859 14.9851C11.0903 14.0992 10.4237 13.0023 10.2246 12.6698C10.0322 12.3357 10.206 12.1568 10.3731 11.9898C10.5199 11.8413 10.7055 11.5983 10.8726 11.4059C11.0413 11.2135 11.097 11.0718 11.2067 10.849C11.3167 10.6229 11.2641 10.4305 11.1814 10.2635C11.097 10.0964 10.4304 8.44772 10.1486 7.78284C9.87862 7.12641 9.60356 7.21728 9.39769 7.20909C9.20531 7.19728 8.98088 7.19728 8.75644 7.19728C8.58697 7.20159 8.42022 7.24084 8.26661 7.31256C8.11301 7.38428 7.97586 7.48693 7.86375 7.61409C7.55662 7.94822 6.69769 8.75653 6.69769 10.4052C6.69769 12.0539 7.89581 13.6385 8.06456 13.8629C8.22994 14.0873 10.4169 17.4607 13.7734 18.9119C14.5665 19.2578 15.1909 19.462 15.6786 19.6173C16.4801 19.8738 17.2041 19.835 17.7812 19.7523C18.4224 19.6544 19.7572 18.9423 20.0391 18.161C20.3158 17.378 20.3158 16.7097 20.2314 16.5697C20.1488 16.4279 19.9243 16.3452 19.5902 16.1782Z" fill="white"/>
            </svg>

            <span className="hidden text-left jakarta sm:block">
              <span className="block font-[300] text-[10px] uppercase leading-[12.5px]">
                Order Now
              </span>
              <span className="block text-[13px] leading-[16.25px] font-[800]">
                WhatsApp
              </span>
            </span>
          </a>

          {/* Enquiry cart */}
          <Link
            to="/enquiryCart"
            className="relative jakarta flex items-center gap-3 leading-[13px] rounded-[6px] border border-[#E9D5FF] bg-[#F5EEFF] px-3 py-2 text-[13px] font-[800] text-[#4B0082] max-sm:h-9 max-sm:w-9 max-sm:justify-center max-sm:p-0"
            aria-label="Enquiry Cart"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.22257 17.9667C4.74294 17.9667 4.33316 17.7959 3.99323 17.4543C3.6533 17.1128 3.48333 16.7022 3.48333 16.2226C3.48333 15.7429 3.65411 15.3332 3.99566 14.9932C4.33722 14.6533 4.74781 14.4833 5.22743 14.4833C5.70706 14.4833 6.11684 14.6541 6.45677 14.9957C6.7967 15.3372 6.96667 15.7478 6.96667 16.2274C6.96667 16.7071 6.79589 17.1168 6.45434 17.4568C6.11278 17.7967 5.70219 17.9667 5.22257 17.9667V17.9667M14.7559 17.9667C14.2763 17.9667 13.8665 17.7959 13.5266 17.4543C13.1866 17.1128 13.0167 16.7022 13.0167 16.2226C13.0167 15.7429 13.1874 15.3332 13.529 14.9932C13.8705 14.6533 14.2811 14.4833 14.7608 14.4833C15.2404 14.4833 15.6502 14.6541 15.9901 14.9957C16.33 15.3372 16.5 15.7478 16.5 16.2274C16.5 16.7071 16.3292 17.1168 15.9877 17.4568C15.6461 17.7967 15.2355 17.9667 14.7559 17.9667V17.9667M4.70937 3.75833L6.76042 8.25H13.4177V8.25V8.25L15.6177 3.75833V3.75833V3.75833H4.70937V3.75833M3.91875 2.01667H17.2104C17.4931 2.01667 17.705 2.13698 17.8464 2.3776C17.9877 2.61823 17.9972 2.86458 17.875 3.11667L14.9718 9.00459C14.8218 9.31125 14.6094 9.55243 14.3344 9.72812C14.0594 9.90382 13.7538 9.99167 13.4177 9.99167H6.33646L5.35104 11.7333V11.7333V11.7333H16.5V13.475H5.3625C4.69028 13.475 4.18802 13.186 3.85573 12.6081C3.52344 12.0302 3.51771 11.456 3.83854 10.8854L5.05312 8.73125L1.90208 1.74167H0V0H3.01354L3.91875 2.01667V2.01667M6.76042 8.25V8.25H13.4177V8.25V8.25V8.25H6.76042V8.25" fill="#4B0082"/>
            </svg>

            {unseenCount > 0 && (
              <span className="absolute -top-1.5 left-6 max-sm:left-auto max-sm:-right-1.5 grid h-4 w-4 place-items-center rounded-full bg-[#ffd400] text-[10px] font-bold text-black">
                {unseenCount > 9 ? "9+" : unseenCount}
              </span>
            )}

            <span className="hidden lg:inline">Enquiry Cart</span>
          </Link>
        </div>
      </div>

      {/* Mobile search */}
      <form
        className="relative flex px-4 max-sm:px-3 pb-3 md:hidden"
        onSubmit={handleSearchSubmit}
      >
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for products..."
          className="h-10 w-full rounded-l-[6px] border border-[#D1D5DB] jakarta px-3 text-[16px] font-[400] outline-none placeholder:text-[#9CA3AF] focus:border-[#4a0d7d]"
        />

        <button
          type="submit"
          className="grid h-10 w-11 shrink-0 place-items-center rounded-r-[6px] bg-[#4a0d7d] text-white"
          aria-label="Search"
        >
          <Search size={16} />
        </button>

        {searchResults}
      </form>

      {/* Nav links */}
      <nav
        className={`absolute left-0 right-0 top-full z-50 grid bg-[#4a0d7d] jakarta text-[13px] leading-[19.5px] text-white shadow-lg
          transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)]
          md:static md:grid-rows-[1fr] md:opacity-100 max-md:text-[14px]
          ${
            open
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0 max-md:pointer-events-none max-md:shadow-none"
          }`}
      >
        <div className="min-h-0 overflow-hidden md:overflow-visible">
          <div className="mx-auto flex flex-col md:flex-row md:items-center md:justify-between px-0 lg:px-6 xl:px-10">

            <ul className="flex flex-col md:flex-row md:items-center lg:gap-2">
              {menuItems.map((item) => {
                const isActive = item.dropdown
                  ? item.dropdown.some((c) => pathname.startsWith(c.path))
                  : isPathActive(item.path);

                const itemClass = `flex w-full items-center gap-1 px-4 py-3 whitespace-nowrap transition-colors md:my-2 md:w-auto md:rounded-[9999px] md:py-1.5 ${
                  isActive
                    ? "bg-[#6715A8] font-[700]"
                    : "bg-transparent font-[500] hover:bg-white/10"
                }`;

                const closeAll = () => {
                  setOpenMenu(null);
                  setOpen(false);
                };

                /* ----- Item WITH dropdown ----- */
                if (item.dropdown) {
                  const isOpen = openMenu === item.name;

                  const dropdownBtnClass = `flex w-full items-center gap-1 px-4 py-3 whitespace-nowrap transition-colors max-md:border-b max-md:border-white/10 md:my-2 md:w-auto md:rounded-[9999px] md:py-1.5 ${
                    isActive
                      ? "bg-[#6715A8] font-[700]"
                      : isOpen
                      ? "bg-white/10 font-[500]"
                      : "bg-transparent font-[500] hover:bg-white/10 md:group-hover:bg-white/10"
                  }`;

                  return (
                    <li
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => {
                        if (
                          window.matchMedia("(min-width: 768px)").matches
                        ) {
                          setOpenMenu(item.name);
                        }
                      }}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(isOpen ? null : item.name)
                        }
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        className={dropdownBtnClass}
                      >
                        {item.name}

                        <ChevronDown
                          size={13}
                          className={`transition-transform md:group-hover:rotate-180 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        className={`hidden max-md:grid max-md:transition-[grid-template-rows,opacity] max-md:duration-300 max-md:ease-out
                          ${
                            isOpen
                              ? "max-md:grid-rows-[1fr] max-md:opacity-100"
                              : "max-md:grid-rows-[0fr] max-md:opacity-0"
                          }
                          md:absolute md:-left-10 md:top-full md:z-50 md:min-w-[200px] md:pt-1
                          md:group-hover:grid md:group-focus-within:grid ${
                            isOpen ? "md:grid" : ""
                          }`}
                      >
                        <div className="min-h-0 overflow-hidden md:overflow-visible">
                          <ul className="py-1 max-md:bg-black/15 md:rounded-[8px] md:bg-[#4a0d7d] md:p-0 md:shadow-xl md:ring-1 md:ring-white/10">

                            {categoriesLoading ? (
                              <li className="px-4 py-2 text-[13px] text-white/70">
                                Loading categories...
                              </li>
                            ) : item.dropdown.length > 0 ? (
                              item.dropdown.map((sub) => (
                                <li key={sub.name}>
                                  <Link
                                    to={sub.path}
                                    onClick={closeAll}
                                    className={`block px-8 py-2.5 text-[13px] text-white transition-colors md:rounded-[8px] md:px-4 md:py-2 ${
                                      pathname === sub.path
                                        ? "bg-[#6715A8] font-[700]"
                                        : "bg-transparent font-[500] hover:bg-white/10"
                                    }`}
                                  >
                                    {sub.name}
                                  </Link>
                                </li>
                              ))
                            ) : (
                              <li className="px-4 py-2 text-[13px] text-white/70">
                                No categories available
                              </li>
                            )}

                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                }

                /* ----- Normal item ----- */
                const content = (
                  <>
                    {item.name}

                    {item.badge && (
                      <span className="rounded bg-[#ffd400] px-1.5 text-[10px] font-bold text-black">
                        {item.badge}
                      </span>
                    )}
                  </>
                );

                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={closeAll}
                      className={itemClass}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {content}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Mobile tagline */}
            <p className="px-4 py-3 text-center text-[12px] italic tracking-[0.32px] text-[#F3E8FF] md:hidden">
              “Your Safety, Our Priority.”
            </p>

            {/* Desktop tagline */}
            <div className="hidden items-center gap-4 lg:flex">
              <span
                className="h-7 w-px -skew-x-[24deg] bg-white/40"
                aria-hidden="true"
              />

              <p className="text-[13px] text-[#F3E8FF] leading-[19.5px] tracking-[0.32px] jakarta italic">
                “Your Safety, Our Priority.”
              </p>
            </div>

          </div>
        </div>
      </nav>
    </header>
  );
}