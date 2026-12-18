
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Info,
  Minus,
  Plus,
  Store,
  Trash2,
} from "lucide-react";
import { useEffect, useState, useCallback } from "react";

import { getCart } from "../../Api/userApi";
import {
  useCart,
  minQty,
} from "../../Context/CartContext";

const inr = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN")}`;

const DEFAULT_GST = 5;

const rateOf = (product) =>
  Number(product.gst ?? product.Gst ?? DEFAULT_GST);

const gstOn = (amount, rate) =>
  Math.round((amount * rate) / 100);

// Compact LG layout, original XL layout
const COLS =
  "md:grid-cols-[72px_minmax(0,1.5fr)_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)_48px] xl:grid-cols-[80px_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.2fr)_64px]";

export default function EnquiryCart() {
  const {
    cart,
    changeQty: changeCartQty,
    removeFromCart: removeCartItemFromContext,
    clearCart: clearContextCart,
    markCartSeen,
  } = useCart();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Backend cart item -> frontend product structure
  const mapCart = (cartData) =>
    (cartData?.items || [])
      .filter((item) => item.product)
      .map((item) => {
        const p = item.product;

        return {
          product: {
            id: String(p._id),
            sku: p.sku || p.label,
            name: p.label,
            description: p.description || "",
            price: Number(
              p.priceWithoutGst ?? p.priceWithGst ?? 0
            ),
            gst: Number(
              p.gstPercentage ?? DEFAULT_GST
            ),
            image: p.images?.[0] || "",
            images: p.images || [],
            inStock: p.inStock,
            badge: p.availability || "",
            type: p.productTypes || [],
            moq: 1,
          },
          qty: Number(item.quantity || 0),
        };
      });

  // Load cart from backend
  const loadCart = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const cartData = await getCart();

      setItems(mapCart(cartData));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load enquiry cart"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Mark products as seen when Enquiry Cart is open
  useEffect(() => {
    markCartSeen();
  }, [cart, markCartSeen]);

  // Update quantity using CartContext
  const changeQty = async (product, delta) => {
    const current = items.find(
      (item) =>
        String(item.product.id) === String(product.id)
    );

    if (!current) return;

    const newQty = current.qty + delta;
    const minimum = minQty(product);

    try {
      setUpdatingId(product.id);
      setError("");

      await changeCartQty(product, delta);

      if (newQty < minimum) {
        setItems((prev) =>
          prev.filter(
            (item) =>
              String(item.product.id) !== String(product.id)
          )
        );
      } else {
        setItems((prev) =>
          prev.map((item) =>
            String(item.product.id) === String(product.id)
              ? { ...item, qty: newQty }
              : item
          )
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update quantity"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Remove product using CartContext
  const removeFromCart = async (product) => {
    try {
      setUpdatingId(product.id);
      setError("");

      await removeCartItemFromContext(product.id);

      setItems((prev) =>
        prev.filter(
          (item) =>
            String(item.product.id) !== String(product.id)
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to remove product"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Clear complete cart using CartContext
  const clearCart = async () => {
    try {
      setError("");

      await clearContextCart();

      setItems([]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to clear cart"
      );
    }
  };

  // Cart calculations
  const totalProducts = items.length;

  const totalQty = items.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const subtotal = items.reduce(
    (sum, item) =>
      sum + item.product.price * item.qty,
    0
  );

  const totalGst = items.reduce(
    (sum, item) =>
      sum +
      gstOn(
        item.product.price * item.qty,
        rateOf(item.product)
      ),
    0
  );

  const grandTotal = subtotal + totalGst;

  const gstByRate = {};

  items.forEach(({ product, qty }) => {
    const rate = rateOf(product);

    gstByRate[rate] =
      (gstByRate[rate] || 0) +
      gstOn(product.price * qty, rate);
  });

  const gstLines = Object.entries(gstByRate).sort(
    (a, b) => Number(a[0]) - Number(b[0])
  );

  return (
    <>
      <main className="inter min-h-screen bg-[#F9F9FF] pb-12">
        <div className="bg-[#F5F2FF] pb-0">
          <div className="mx-auto p-4 sm:p-6 lg:p-10 ">
            <nav className="flex inter font-[600] text-[12px] leading-[16px] tracking-[0.24px] items-center gap-[2px] text-[#4B4450]">
              <Link to="/" className="hover:text-[#4B0082]">
                Home
              </Link>

              <ChevronRight size={10} />

              <Link
                to="/shop/safety-products"
                className="hover:text-[#4B0082]"
              >
                Shop
              </Link>

              <ChevronRight size={10} />

              <span className="font-[700] text-[#34005F] inter">
                Enquiry Cart
              </span>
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
                  <Info size={14} />
                  B2B Bulk RFQ Basket
                </span>

                <span className="h-6 w-px bg-[#CDC3D2]" />

                <span className="uppercase font-[700] text-[#34005F]">
                  No payment required
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto px-4 pt-6 sm:px-6 lg:px-8 xl:px-10">
          {error && (
            <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}

              <button
                onClick={loadCart}
                className="ml-3 font-bold underline"
              >
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="rounded-xl bg-white p-10 text-center shadow-sm">
              Loading your enquiry cart...
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-xl bg-white p-10 text-center shadow-sm">
              <p className="text-[18px] font-[700] text-[#34005F]">
                Your enquiry cart is empty
              </p>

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
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px]">
              <section>
                <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                  {/* Table Header */}
                  <div
                    className={`hidden gap-2 bg-[#F1EBFF] px-3 py-4 text-[10px] font-[700] uppercase tracking-wide text-[#34005F] md:grid xl:gap-3 xl:px-6 xl:text-[12px] ${COLS}`}
                  >
                    <span>Product</span>
                    <span>Product Name</span>
                    <span>Product Code</span>
                    <span className="text-center">Quantity</span>
                    <span className="text-center">
                      Unit Price &amp; Total
                    </span>
                    <span className="text-center">Remove</span>
                  </div>

                  {items.map(({ product, qty }) => {
                    const rate = rateOf(product);
                    const lineBase = product.price * qty;
                    const lineGst = gstOn(lineBase, rate);
                    const lineTotal = lineBase + lineGst;
                    const busy = updatingId === product.id;
                    const minimum = minQty(product);

                    return (
                      <article
                        key={product.id}
                        className={`grid grid-cols-[72px_minmax(0,1fr)] items-center gap-2 lg:gap-2 xl:gap-3 border-b border-[#F1EBFF] px-3 py-5 last:border-0 sm:px-4 xl:px-6 ${COLS}`}
                      >
                        {/* Product Image */}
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

                        {/* Product Details */}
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
                            {product.badge && (
                              <span className="rounded bg-[#F1EBFF] px-2 py-1 text-[10px] font-[700] uppercase leading-3 text-[#34005F]">
                                {product.badge}
                              </span>
                            )}

                            {product.type.map((c) => (
                              <span
                                key={c}
                                className="rounded bg-[#F1EBFF] px-2 py-1 text-[10px] font-[700] uppercase leading-3 text-[#34005F]"
                              >
                                {c}
                              </span>
                            ))}

                            <span className="rounded bg-[#F1EBFF] px-2 py-1 text-[10px] font-[700] text-[#4B4450] md:hidden">
                              {product.sku}
                            </span>
                          </div>
                        </div>

                        {/* Product Code */}
                        <span className="hidden w-fit rounded bg-[#F1EBFF] px-2 py-1 text-[11px] font-[700] text-[#4B4450] md:block">
                          {product.sku}
                        </span>

                        {/* Quantity, Price and Remove */}
                        <div className="col-span-full flex items-center justify-between gap-3 md:contents">
                          {/* Quantity */}
                          <div className="flex items-center gap-1 rounded-lg bg-[#F6F3FF] p-1 md:mx-auto">
                            <button
                              type="button"
                              onClick={() => changeQty(product, -1)}
                              disabled={qty <= minimum || busy}
                              className="grid h-6 w-6 place-items-center rounded-md bg-white shadow-sm disabled:opacity-40"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>

                            <span className="w-10 text-center text-[13px] font-[700]">
                              {qty}
                            </span>

                            <button
                              type="button"
                              onClick={() => changeQty(product, 1)}
                              disabled={busy}
                              className="grid h-6 w-6 place-items-center rounded-md bg-white shadow-sm disabled:opacity-40"
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right md:text-center">
                            <p className="text-[18px] font-[800] text-[#34005F]">
                              {inr(lineTotal)}
                            </p>

                            <p className="text-[11px] text-[#4B4450]">
                              {inr(product.price)} / unit
                            </p>

                            <p className="mt-0.5 text-[11px] text-[#4B4450]">
                              {inr(lineBase)} +{" "}
                              <b className="text-[#34005F]">
                                {inr(lineGst)}
                              </b>{" "}
                              GST ({rate}%)
                            </p>
                          </div>

                          {/* Remove */}
                          <button
                            type="button"
                            onClick={() => removeFromCart(product)}
                            disabled={busy}
                            aria-label={`Remove ${product.name}`}
                            className="grid h-9 w-9 place-items-center rounded-md text-[#4B4450] hover:bg-red-50 hover:text-red-600 disabled:opacity-40 md:mx-auto"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Cart Actions */}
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
                    <Trash2 size={14} />
                    Clear Enquiry Cart
                  </button>
                </div>
              </section>

              {/* Enquiry Summary */}
              <aside className="overflow-hidden rounded-xl bg-white shadow-sm lg:sticky lg:top-4">
                <div className="flex items-center justify-between bg-[#4B1F7A] px-5 py-4 text-white">
                  <h2 className="text-[18px] font-[700]">
                    Enquiry Summary
                  </h2>

                  <ClipboardList
                    size={20}
                    className="text-[#FECB00]"
                  />
                </div>

                <div className="space-y-2 p-5">
                  <div className="flex items-center justify-between rounded-lg bg-[#F1EBFF] px-4 py-2.5 text-[14px] text-[#4B4450]">
                    <span>Total Products</span>

                    <b className="text-[18px] text-[#34005F]">
                      {totalProducts}
                    </b>
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-[#F1EBFF] px-4 py-2.5 text-[14px] text-[#4B4450]">
                    <span>Total Quantity</span>

                    <b className="text-[18px] text-[#34005F]">
                      {totalQty}
                    </b>
                  </div>

                  <div className="space-y-1.5 px-1 pt-3 text-[13px] text-[#4B4450]">
                    <div className="flex justify-between">
                      <span>Subtotal (excl. GST)</span>

                      <span className="font-[600] text-[#1B1B25]">
                        {inr(subtotal)}
                      </span>
                    </div>

                    {gstLines.map(([rate, amount]) => (
                      <div
                        key={rate}
                        className="flex justify-between"
                      >
                        <span>GST @ {rate}%</span>

                        <span className="font-[600] text-[#1B1B25]">
                          {inr(amount)}
                        </span>
                      </div>
                    ))}

                    {gstLines.length > 1 && (
                      <div className="flex justify-between">
                        <span className="font-[600]">
                          Total GST
                        </span>

                        <span className="font-[700] text-[#1B1B25]">
                          {inr(totalGst)}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-[#F1EBFF] pt-2">
                      <span className="font-[700] text-[#34005F]">
                        Estimated Total
                      </span>

                      <span className="text-[20px] font-[800] text-[#34005F]">
                        {inr(grandTotal)}
                      </span>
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
    </>
  );
}
