// src/Pages/Cart/EnquiryCart.jsx
// Route: <Route path="/cart" element={<EnquiryCart />} />
import { Link } from "react-router-dom";
import {
  ArrowRight, ChevronRight, ClipboardList, Info, Minus,
  Plus, ShieldCheck, Store, Trash2,
} from "lucide-react";

// import Navbar from "../../Components/Navbar/Navbar";
// import Footer from "../../Components/Footer/Footer";
import { PRODUCTS } from "../../data1/Products"; // adjust path
import { minQty, useCart } from "../../Context/CartContext"; // adjust path
import { useEffect } from "react";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;
const DEFAULT_GST = 5; // used only when a product has no gst value

const rateOf = (product) => Number(product.gst ?? product.Gst ?? DEFAULT_GST);
const gstOn = (amount, rate) => Math.round((amount * rate) / 100);

// same column widths for the header and every row (desktop)
const COLS = "md:grid-cols-[80px_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.2fr)_64px]";

export default function EnquiryCart() {
  const { cart, changeQty, removeFromCart, clearCart, markCartSeen } = useCart();
  useEffect(() => {
    markCartSeen();
  }, [cart]);
  // cart is { [productId]: qty }  ->  list of { product, qty }
  const items = PRODUCTS
    .filter((p) => (cart[p.id] || 0) > 0)
    .map((p) => ({ product: p, qty: cart[p.id] }));

  const totalProducts = items.length;
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const totalGst = items.reduce(
    (sum, i) => sum + gstOn(i.product.price * i.qty, rateOf(i.product)),
    0
  );
  const grandTotal = subtotal + totalGst;

  // GST amount grouped by rate, e.g. [["5", 240], ["18", 180]]
  const gstByRate = {};
  items.forEach(({ product, qty }) => {
    const rate = rateOf(product);
    gstByRate[rate] = (gstByRate[rate] || 0) + gstOn(product.price * qty, rate);
  });
  const gstLines = Object.entries(gstByRate).sort((a, b) => a[0] - b[0]);


  return (
    <>
      {/* <Navbar /> */}

      <main className="inter min-h-screen bg-[#F9F9FF] pb-12">
        {/* ---------- page header ---------- */}
        <div className="bg-[#F5F2FF] pb-0">
          <div className="mx-auto p-4 sm:p-6 lg:p-10">
           <nav className="flex inter font-[600] text-[12px] leading-[16px] tracking-[0.24px] items-center gap-[2px] text-[#4B4450]">
  <Link to="/" className="hover:text-[#4B0082]">Home</Link>
  <ChevronRight size={10} />
  <Link to="/shop/safety-products" className="hover:text-[#4B0082]">Shop</Link>
  <ChevronRight size={10} />
  <span className="font-[700] text-[#34005F] inter">Enquiry Cart</span>
</nav>

            <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h1 className="text-[34px] font-[800] leading-[56px] tracking-[-1.2px] text-[#34005F] sm:text-[48px]">
                  Your Enquiry Cart
                </h1>
                <p className="mt-2 text-[16px] leading-7 font-[400] text-[#4B4450] sm:text-[18px]">
                  Review your selected products before sending your enquiry.
                </p>
              </div>

              <div className="flex w-fit items-center gap-3 rounded-[8px] border border-[#FFD400] bg-[#F5F2FF] px-4 py-2 text-[12px] leading-4">
                <span className="flex items-center font-[700] gap-1.5 text-[#1B1B25]">
                  <svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.79167 11.2917L10.5 6.58333L9.3125 5.39583L5.79167 8.91667L4.04167 7.16667L2.85417 8.35417L5.79167 11.2917V11.2917M6.66667 16.6667C4.73611 16.1806 3.14236 15.0729 1.88542 13.3438C0.628472 11.6146 0 9.69444 0 7.58333V2.5L6.66667 0L13.3333 2.5V7.58333C13.3333 9.69444 12.7049 11.6146 11.4479 13.3438C10.191 15.0729 8.59722 16.1806 6.66667 16.6667V16.6667M6.66667 14.9167C8.11111 14.4583 9.30556 13.5417 10.25 12.1667C11.1944 10.7917 11.6667 9.26389 11.6667 7.58333V3.64583L6.66667 1.77083L1.66667 3.64583V7.58333C1.66667 9.26389 2.13889 10.7917 3.08333 12.1667C4.02778 13.5417 5.22222 14.4583 6.66667 14.9167V14.9167M6.66667 8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333" fill="#34005F"/>
</svg>
 B2B Bulk RFQ Basket
                </span>
                <span className="h-6 w-px bg-[#CDC3D2]" />
                <span className="uppercase font-[700] text-[#34005F]">No payment required</span>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- body ---------- */}
        <div className="mx-auto px-4 pt-6 sm:px-6 lg:px-10">
          {items.length === 0 ? (
            <div className="rounded-xl bg-white p-10 text-center shadow-sm">
              <p className="text-[18px] font-[700] text-[#34005F]">Your enquiry cart is empty</p>
              <p className="mt-1 text-[14px] text-[#4B4450]">
                Add products from the shop to request a quote.
              </p>
              <Link
                to="/shop/safety-products"
                className="mt-5 inline-block rounded-lg bg-[#34005F] px-6 py-3 text-[14px] font-[600] text-white"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
              {/* ===== LEFT: items ===== */}
              <section>
                <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                  {/* table header (desktop only) */}
                  <div
                    className={`hidden gap-3 bg-[#F1EBFF] px-6 py-4 text-[10px] font-[700] uppercase tracking-wide text-[#34005F] md:grid ${COLS}`}
                  >
                    <span>Product</span>
                    <span>Product Name</span>
                    <span>Product Code</span>
                    <span className="text-center">Quantity</span>
                    <span className="text-center">Unit Price &amp; Total</span>
                    <span className="text-center">Remove</span>
                  </div>

                  {/* rows */}
                  {items.map(({ product, qty }) => {
                    const moq = minQty(product);
                    const chips = [product.badge, ...(product.type || [])].filter(Boolean);
                    const rate = rateOf(product);
                    const lineBase = product.price * qty;
                    const lineGst = gstOn(lineBase, rate);
                    const lineTotal = lineBase + lineGst; // incl. GST

                    return (
                      <article
                        key={product.id}
                        className={`grid grid-cols-[72px_minmax(0,1fr)] items-center gap-3 border-b border-[#F1EBFF] px-4 py-5 last:border-0 sm:px-6 ${COLS}`}
                      >
                        {/* image */}
                        <Link
                          to={`/productDetail/${product.id}`}
                          className="block h-[72px] w-[72px] shrink-0 rounded-xl bg-[#F1EBFF] p-2 md:h-[64px] md:w-[64px] md:p-1.5"
                        >
                          <div className="h-full w-full overflow-hidden rounded-lg bg-white">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        </Link>

                        {/* name + description + chips */}
                        <div className="min-w-0">
                          <Link
                            to={`/productDetail/${product.id}`}
                            className="line-clamp-2 text-[16px] font-[700] leading-snug text-[#1B1B25] hover:text-[#4B0082] sm:text-[18px]"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 line-clamp-2 text-[12px] leading-4 text-[#4B4450]">
                            {product.description}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {chips.map((c) => (
                              <span
                                key={c}
                                className="rounded bg-[#F1EBFF] px-2 py-1 text-[10px] font-[700] uppercase leading-3 text-[#34005F]"
                              >
                                {c}
                              </span>
                            ))}
                            {/* code shown here on mobile only */}
                            <span className="rounded bg-[#F1EBFF] px-2 py-1 text-[10px] font-[700] text-[#4B4450] md:hidden">
                              {product.sku}
                            </span>
                          </div>
                        </div>

                        {/* product code (desktop) */}
                        <span className="hidden w-fit rounded bg-[#F1EBFF] px-2 py-1 text-[11px] font-[700] text-[#4B4450] md:block">
                          {product.sku}
                        </span>

                        {/* mobile: qty + price + remove on one line. desktop: "contents" = three grid cells */}
                        <div className="col-span-full flex items-center justify-between gap-3 md:contents">
                          {/* quantity */}
                          <div className="flex items-center gap-1 rounded-lg bg-[#F6F3FF] p-1 md:mx-auto">
                            <button
                              type="button"
                              onClick={() => changeQty(product, -1)}
                              disabled={qty <= moq}
                              aria-label="Decrease quantity"
                              className="grid h-8 w-8 place-items-center rounded-md bg-white shadow-sm disabled:opacity-40"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-10 text-center text-[14px] font-[700]">{qty}</span>
                            <button
                              type="button"
                              onClick={() => changeQty(product, 1)}
                              aria-label="Increase quantity"
                              className="grid h-8 w-8 place-items-center rounded-md bg-white shadow-sm"
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          {/* total + unit price + GST amount */}
                          <div className="text-right md:text-center">
                            <p className="text-[18px] font-[800] text-[#34005F]">
                              {inr(lineTotal)}
                            </p>
                            <p className="text-[11px] text-[#4B4450]">{inr(product.price)} / unit</p>
                            <p className="mt-0.5 text-[11px] text-[#4B4450]">
                              {inr(lineBase)} + <b className="text-[#34005F]">{inr(lineGst)}</b> GST ({rate}%)
                            </p>
                          </div>

                          {/* remove */}
                          <button
                            type="button"
                            onClick={() => removeFromCart(product)}
                            aria-label={`Remove ${product.name}`}
                            className="grid h-9 w-9 place-items-center rounded-md text-[#4B4450] hover:bg-red-50 hover:text-red-600 md:mx-auto"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* below the list */}
                <div className="mt-4 flex flex-col gap-3 px-1 text-[14px] leading-5 text-[#4B4450] sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-1">
                    <Info size={14} />
                    Need custom branding or bulk pallet quantities? Mention it in the next step.
                  </p>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="flex w-fit cursor-pointer items-center gap-1.5 text-[12px] leading-4 font-[600] text-[#4B4450] hover:text-red-600"
                  >
                    <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.75 10.125V8.625H12.75V10.125H9.75V10.125M9.75 4.125V2.625H15V4.125H9.75V4.125M9.75 7.125V5.625H14.25V7.125H9.75V7.125M0.75 2.625H0V1.125H3V0H6V1.125H9V2.625H8.25V9.375C8.25 9.7875 8.10312 10.1406 7.80937 10.4344C7.51562 10.7281 7.1625 10.875 6.75 10.875H2.25C1.8375 10.875 1.48438 10.7281 1.19062 10.4344C0.896875 10.1406 0.75 9.7875 0.75 9.375V2.625V2.625M2.25 2.625V9.375V9.375V9.375H6.75V9.375V9.375V2.625H2.25V2.625M2.25 2.625V2.625V9.375V9.375V9.375V9.375V9.375V9.375V2.625V2.625" fill="#4B4450"/>
</svg>
 Clear Enquiry Cart
                  </button>
                </div>
              </section>

              {/* ===== RIGHT: summary ===== */}
              <aside className="overflow-hidden rounded-xl bg-white shadow-sm lg:sticky lg:top-4">
                <div className="flex items-center justify-between bg-[#4B1F7A] px-5 py-4 text-white">
                  <h2 className="text-[18px] font-[700]">Enquiry Summary</h2>
                  <ClipboardList size={20} className="text-[#FECB00]" />
                </div>

                <div className="space-y-2 p-5">
                  <div className="flex items-center justify-between rounded-lg bg-[#F1EBFF] px-4 py-2.5 text-[14px] text-[#4B4450]">
                    <span>Total Products</span>
                    <b className="text-[18px] text-[#34005F]">{totalProducts}</b>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#F1EBFF] px-4 py-2.5 text-[14px] text-[#4B4450]">
                    <span>Total Quantity</span>
                    <b className="text-[18px] text-[#34005F]">{totalQty}</b>
                  </div>

                  {/* price breakdown */}
                  <div className="space-y-1.5 px-1 pt-3 text-[13px] text-[#4B4450]">
                    <div className="flex justify-between">
                      <span>Subtotal (excl. GST)</span>
                      <span className="font-[600] text-[#1B1B25]">{inr(subtotal)}</span>
                    </div>

                    {/* one line per GST rate in the cart */}
                    {gstLines.map(([rate, amount]) => (
                      <div key={rate} className="flex justify-between">
                        <span>GST @ {rate}%</span>
                        <span className="font-[600] text-[#1B1B25]">{inr(amount)}</span>
                      </div>
                    ))}
                    {gstLines.length > 1 && (
                      <div className="flex justify-between">
                        <span className="font-[600]">Total GST</span>
                        <span className="font-[700] text-[#1B1B25]">{inr(totalGst)}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-[#F1EBFF] pt-2">
                      <span className="font-[700] text-[#34005F]">Estimated Total</span>
                      <span className="text-[20px] font-[800] text-[#34005F]">{inr(grandTotal)}</span>
                    </div>
                  </div>

                  <div className="!mt-4 flex gap-2 rounded-lg bg-[#FFEFC7] p-3 text-[12px] leading-4 text-[#4B3A00]">
                    <Info size={14} className="mt-0.5 shrink-0" />
                    <p>
                      Standard Wholesale Pricing • Indicative B2B pricing excluding bulk tier discounts.
                      <b className="mt-1 block text-[11px]">
                        Volume discounts &amp; institutional freight rates applied upon enquiry submission.
                      </b>
                    </p>
                  </div>

                  <Link
                    to="/enquiry"
                    className="!mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#FFD500] py-3.5 text-[14px] font-[700] text-[#2A0A4F] transition hover:bg-[#FFC703]"
                  >
                    Proceed to Enquiry <ArrowRight size={16} />
                  </Link>

                  <Link
                    to="/shop/safety-products"
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#F1EBFF] py-2.5 text-[12px] font-[700] text-[#34005F] hover:bg-[#E9DDFF]"
                  >
                    <Store size={14} /> Continue Shopping
                  </Link>

                  <p className="pt-3 text-center text-[11px] text-[#4B4450]">
                    GST Compliant Invoicing • Bulk &amp; Institutional Quotes
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      {/* <Footer /> */}
    </>
  );
}