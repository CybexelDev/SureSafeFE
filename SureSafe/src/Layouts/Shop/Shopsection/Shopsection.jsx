// src/pages/Shop.jsx
import { useEffect, useRef, useState } from "react";
import { ChevronRight, LayoutGrid, List, ShieldCheck, SlidersHorizontal, X } from "lucide-react";
// import ProductCard from "../components/ProductCard";
// import FilterSidebar from "../components/FilterSidebar";
// import Pagination from "../components/Pagination";
import { CATEGORIES, EMPTY_FILTERS, FILTER_GROUPS, PRODUCTS } from "../../../data1/Products";
import FilterSidebar from "../../../Components/FilterSidebar/FilterSidebar";
import ProductCard from "../../../Components/ProductCrad/ProductCard";
import Pagination from "../../../Components/Pagination/Pagination";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useCart } from "../../../Context/CartContext";

const PER_PAGE = 12;

const SORTS = {
  popularity: { label: "Popularity", fn: () => 0 },
  "price-asc": { label: "Price: Low to High", fn: (a, b) => a.price - b.price },
  "price-desc": { label: "Price: High to Low", fn: (a, b) => b.price - a.price },
  name: { label: "Name: A to Z", fn: (a, b) => a.name.localeCompare(b.name) },
};

// OR inside a group, AND across groups
function matches(product, filters) {
  return FILTER_GROUPS.every(({ key }) => {
    const selected = filters[key];
    if (!selected.length) return true;
    const value = product[key];
    return Array.isArray(value)
      ? selected.some((s) => value.includes(s))
      : selected.includes(value);
  });
}

export default function ShopSec() {
    
  const { category } = useParams();   // ← add this
  const topRef = useRef(null);

  // search word from the navbar (?q=helmet)
  const [searchParams, setSearchParams] = useSearchParams();
  const q = (searchParams.get("q") || "").trim();

  const [draft, setDraft] = useState(EMPTY_FILTERS); // checkboxes (not applied yet)
  const [applied, setApplied] = useState(EMPTY_FILTERS); // what the grid uses
  const [sort, setSort] = useState("popularity");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [wishlist, setWishlist] = useState(() => new Set());

  // go back to page 1 when a new search comes in
  useEffect(() => {
    setPage(1);
  }, [q]);

  /* ---------- derived ---------- */
  const filtered = PRODUCTS
    .filter((p) => matches(p, applied))
    .filter((p) => !q || p.name.toLowerCase().includes(q.toLowerCase()))
    .sort(SORTS[sort].fn);


//  full form of above code
// let filtered = PRODUCTS.filter((p) => matches(p, applied));
// if (sort === "price-asc") {
//   filtered.sort((a, b) => a.price - b.price);
// } else if (sort === "price-desc") {
//   filtered.sort((a, b) => b.price - a.price);
// } else if (sort === "name") {
//   filtered.sort((a, b) => a.name.localeCompare(b.name));
// }


 
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const start = (page - 1) * PER_PAGE;
  const visible = filtered.slice(start, start + PER_PAGE);
  const from = total ? start + 1 : 0;
  const to = Math.min(start + PER_PAGE, total);

  /* ---------- handlers ---------- */
  const toggleFilter = (key, value) =>
    setDraft((d) => ({
      ...d,
      [key]: d[key].includes(value) ? d[key].filter((v) => v !== value) : [...d[key], value],
    }));

  const applyFilters = () => {
    setApplied(draft);
    setPage(1);
    setDrawerOpen(false);
  };

  // remove only the search word
  const clearSearch = () => setSearchParams({});

  const clearAll = () => {
    setDraft(EMPTY_FILTERS);
    setApplied(EMPTY_FILTERS);
    setPage(1);
    setDrawerOpen(false);
    clearSearch();
  };

  const pickCategory = (name) => {
    const next = { ...EMPTY_FILTERS, category: name ? [name] : [] };
    setDraft(next);
    setApplied(next);
    setPage(1);
  };

  const goToPage = (p) => {
    setPage(Math.min(Math.max(1, p), totalPages));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
const { cart, addToCart, changeQty } = useCart();

  const toggleWish = (p) =>
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(p.id) ? next.delete(p.id) : next.add(p.id);
      return next;
    });

  const activeCategory = applied.category.length === 1 ? applied.category[0] : null;
  const isAll = applied.category.length === 0;


const titles = {
  "safety-products": "Safety Products",
  "industrial-tools": "Industrial Tools",
};
const title = titles[category] || "Shop";

  return (
  <main className="min-h-screen bg-[#F9F9FF] pb-10">
      <div className="w-full bg-[#F5F2FF] pb-4">
      <div className="mx-auto  px-4 sm:px-6 lg:px-10">
        <header className="pt-4 sm:pt-6">
          <nav className="flex inter text-[12px] font-[600] leading-[16px] tracking-[0.24px] items-center gap-[2px] text-[#4B4450]">
  <Link to="/" className="hover:text-[#4B0082]">Home</Link>
  <ChevronRight size={10} />
  <Link to="/shop/safety-products" className="hover:text-[#4B0082]">Shop</Link>
  <ChevronRight size={10} />
  <span className="font-[700] text-[#34005F] inter">{title}</span>
</nav>

          <div className="mt-1 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="max-w-[660px] inter">
              <h1 className="text-[36px] font-extrabold leading-[56px] tracking-[-1.2px] text-[#34005F] sm:text-[48px]">
                Safety Products
              </h1>
              <p className="mt-1 text-[14px] font-[400] leading-7 text-[#4B4450] sm:text-[18px]">
                Explore our complete range of reliable safety equipment, protective gear and
                industrial tools.
              </p>
            </div>

            <div className="flex w-full items-center gap-3 rounded-lg bg-white px-4 py-2 shadow-sm md:w-auto md:max-w-[320px]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-[#FECB00]">
                <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.95 13.55L12.6 7.9L11.175 6.475L6.95 10.7L4.85 8.6L3.425 10.025L6.95 13.55V13.55M8 20C5.68333 19.4167 3.77083 18.0875 2.2625 16.0125C0.754167 13.9375 0 11.6333 0 9.1V3L8 0L16 3V9.1C16 11.6333 15.2458 13.9375 13.7375 16.0125C12.2292 18.0875 10.3167 19.4167 8 20V20M8 17.9C9.73333 17.35 11.1667 16.25 12.3 14.6C13.4333 12.95 14 11.1167 14 9.1V4.375L8 2.125L2 4.375V9.1C2 11.1167 2.56667 12.95 3.7 14.6C4.83333 16.25 6.26667 17.35 8 17.9V17.9M8 10V10V10V10V10V10V10V10V10V10" fill="#6E5700"/>
</svg>

              </span>
              <div>
                <p className="text-[14px] jakarta font-[700] leading-[17.5px] text-[#2F0052]">Instant GST Proforma</p>
                <p className="text-[11px] font-[600] leading-[14px] text-[#4C4451]">
                  Bulk RFQ Dispatch Across All 14 Kerala Districts
                </p>
              </div>
            </div>
          </div>

          {/* Category chips (scroll sideways on small screens) */}
          
        </header>
      </div>
    </div>


        {/* ---------- Body ---------- */}
 <div className="mx-auto px-4 sm:px-6 lg:px-10">
    <div className="-mx-4 mt-5 overflow-x-auto px-4 sm:mx-0 sm:px-0 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {[null, ...CATEGORIES].map((name) => {
                const active = name === null ? isAll : activeCategory === name;
                return (
                  <li key={name ?? "all"}>
                    <button
                      type="button"
                      onClick={() => pickCategory(name)}
                      aria-pressed={active}
                      className={`whitespace-nowrap rounded-[8px] cursor-pointer inter font-[600] leading-5 px-4 py-2 text-[14px] shadow-sm transition ${
                        active
                          ? "bg-[#34005F] text-white"
                          : "bg-white text-[#1B1B25] hover:bg-[#F1EBFF]"
                      }`}
                    >
                      {name ?? "All Products"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
      <div className="mt-5 flex items-start gap-4 lg:gap-5">
                  <FilterSidebar
            filters={draft}
            open={drawerOpen}
            onClose={() => {
              setDraft(applied);
              setDrawerOpen(false);
            }}
            onToggle={toggleFilter}
            onApply={applyFilters}
            onClear={clearAll}
            onReset={() => setDraft(applied)}
          />

          <section ref={topRef} className="min-w-0 flex-1 scroll-mt-4">
            {/* Search tag (only when searching from navbar) */}
            {q && (
              <div className="mb-3 flex items-center gap-2 inter text-[14px] text-[#4B4450]">
                Search results for
                <span className="flex items-center gap-1 rounded-full bg-[#F1EBFF] px-3 py-1 font-[700] text-[#34005F]">
                  “{q}”
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className="grid h-4 w-4 place-items-center rounded-full hover:bg-[#34005F] hover:text-white"
                  >
                    <X size={11} />
                  </button>
                </span>
              </div>
            )}

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-6 py-4 shadow-sm">
              <p className="text-[16px] leading-6 inter font-[400] text-gray-600">
                Showing <b className="text-[#000000] font-[700] ">{from}–{to}</b> of{" "}
                <b className="text-[#2A0A4F] font-[700] ">{total}</b> Products
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="flex items-center inter gap-1.5 rounded-md bg-[#F1EBFF] px-3 py-1.5 text-[11px] font-bold text-[#4B0082] lg:hidden"
                >
                  <SlidersHorizontal size={13} />
                  Filters
                </button>

                <label className="flex items-center font-[600] inter gap-2 text-[12px] text-[#4B4450]">
                  <span className="hidden sm:inline">Sort By:</span>
                  <select
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setPage(1);
                    }}
                    className="rounded-md border border-gray-200 bg-[#F6F3FF] px-2 py-1.5 text-[11px] font-semibold text-[#2A0A4F] focus:outline focus:outline-2 focus:outline-[#4B0082]"
                  >
                    {Object.entries(SORTS).map(([value, { label }]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </label>

                <div className="flex overflow-hidden rounded-md ring-1 ring-gray-200" role="group" aria-label="View">
                  {[
                    ["grid", LayoutGrid, "Grid view"],
                    ["list", List, "List view"],
                  ].map(([key, Icon, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setView(key)}
                      aria-label={label}
                      aria-pressed={view === key}
                      className={`grid h-7 w-7 place-items-center ${
                        view === key ? "bg-[#2A0A4F] text-white" : "bg-white text-gray-500"
                      }`}
                    >
                      <Icon size={13} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid */}
            {visible.length ? (
              <div
                className={`mt-4 grid gap-3 sm:gap-4 ${
                  view === "grid"
                    ? "grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
                    : "grid-cols-1"
                }`}
              >
                {visible.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    view={view}
                    qty={cart[p.id] ?? 0}
                    wished={wishlist.has(p.id)}
                    onAdd={addToCart}
                    onQtyChange={changeQty}
                    onToggleWish={toggleWish}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-xl inter bg-white p-10 text-center shadow-sm">
                <p className="text-[16px] font-bold text-[#2A0A4F]">
                  {q ? `No products found for “${q}”` : "No products match these filters"}
                </p>
                <p className="mt-1 text-[14px] text-gray-500">
                  {q ? "Try a different word, or clear the search." : "Try removing a filter to see more products."}
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-4 rounded-md bg-[#34005F] px-4 py-2 text-[14px] font-[600] text-white"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Footer */}
            {total > 0 && (
              <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-[12px] bg-white p-4 shadow-sm sm:flex-row">
                <p className="text-[14px] inter font-[400] leading-5 text-gray-600">
                  Showing <b className="text-[#2F0052] font-[700]">{from}–{to}</b> of{" "}
                  <b className="text-[#111C2D] font-[700]">{total}</b> Products
                </p>
                <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
              </div>
            )}
          </section>
        </div>
        </div>
    </main>
  );
}