
// src/components/ProductCard.jsx

import { useState } from "react";
import { HardHat } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Props
 * - product:        { id, sku, name, description, badge, price, image, inStock, moq }
 * - qty:            quantity currently in cart (0 = not in cart)
 * - wished:         boolean
 * - view:           "grid" | "list"
 * - onAdd:          (product) => void
 * - onQtyChange:    (product, delta) => void
 * - onToggleWish:   (product) => void
 */

export default function ProductCard({
  product,
  qty = 0,
  wished = false,
  view = "grid",
  onAdd,
  onQtyChange,
  onToggleWish,
}) {
  const [imgOk, setImgOk] = useState(true);
  const [adding, setAdding] = useState(false);

  const isList = view === "list";
  const inCart = qty > 0;

  const handleAddToCart = async () => {
    if (!product.inStock || adding) return;

    try {
      setAdding(true);
      await onAdd?.(product);
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to add to cart"
      );
    } finally {
      setAdding(false);
    }
  };

  return (
    <article
      className={`flex rounded-[12px] inter bg-white shadow-sm p-4 ${
        isList ? "flex-col gap-3 sm:flex-row sm:gap-4" : "flex-col"
      }`}
    >
      {/* Image */}
      <Link
        to={`/productDetail/${product.id}`}
        className={`relative block overflow-hidden rounded-[8px] bg-[#F1EBFF] ${
          isList
            ? "aspect-square w-full sm:w-[220px] sm:shrink-0"
            : "h-[220px] w-full"
        }`}
      >
        {imgOk ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="absolute inset-0 h-full w-full object-contain p-4"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-[#4B0082]/30">
            <HardHat size={64} strokeWidth={1.25} />
          </div>
        )}

        {product.productTypes?.length > 0 && (
          <span className="absolute left-2 top-2 rounded bg-[#EFDBFF] px-2 py-1 text-[10px] font-bold text-[#2B0052] leading-4 shadow-sm sm:text-[12px]">
            {product.productTypes.join(", ")}
          </span>
        )}

        {/* Wishlist button intentionally kept commented */}
        {/*
        <button
          type="button"
          onClick={() => onToggleWish?.(product)}
          aria-pressed={wished}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-white shadow-sm transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4B0082]"
        >
          <Heart
            size={13}
            className={wished ? "fill-red-500 text-red-500" : "text-gray-500"}
          />
        </button>
        */}
      </Link>

      {/* Details */}
      <div className="mt-2 flex min-w-0 flex-1 flex-col sm:mt-0 sm:py-1">
        <p className="text-[12px] font-[700] uppercase tracking-[0.48px] leading-4 text-[#4B4450]">
          SKU: {product.sku}
        </p>

        <h3 className="mt-2 line-clamp-2 text-[15px] font-[600] leading-[28px] text-[#2A0A4F] sm:text-[20px] sm:leading-7">
          <Link
            to={`/productDetail/${product.id}`}
            className="hover:text-[#4B0082]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 font-[400] text-[14px] leading-5 text-[#4B4450]">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-[24px] font-[700] leading-8 text-[#34005F]">
            ₹{Number(product.price || 0).toLocaleString("en-IN")}
          </span>

          <span
            className={`rounded px-2 py-1 leading-4 text-[12px] font-[700] ${
              product.inStock
                ? "bg-[#EFECFB] text-[#34005F]"
                : "bg-red-50 text-red-600"
            }`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        {/* Cart action */}
        <div className="mt-2">
          {inCart ? (
            <div className="flex h-8 items-center justify-between rounded-[8px] bg-[#00B151] text-white">
              <button
                type="button"
                onClick={() => onQtyChange?.(product, -1)}
                aria-label="Decrease quantity"
                className="grid h-full w-8 place-items-center rounded-l hover:bg-[#FFFFFF33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              >
                <svg width="10" height="2" viewBox="0 0 10 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 1.33333V0H9.33333V1.33333H0V1.33333" fill="white"/>
                </svg>
              </button>

              <span className="flex items-center leading-4 tracking-[-0.32px] gap-1 text-[13px] font-[600]">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.73333 9.73333L10.4333 5.03333L9.5 4.1L5.73333 7.86667L3.83333 5.96667L2.9 6.9L5.73333 9.73333V9.73333M6.66667 13.3333C5.74444 13.3333 4.87778 13.1583 4.06667 12.8083C3.25556 12.4583 2.55 11.9833 1.95 11.3833C1.35 10.7833 0.875 10.0778 0.525 9.26667C0.175 8.45555 0 7.58889 0 6.66667C0 5.74444 0.175 4.87778 0.525 4.06667C0.875 3.25556 1.35 2.55 1.95 1.95C2.55 1.35 3.25556 0.875 4.06667 0.525C4.87778 0.175 5.74444 0 6.66667 0C7.58889 0 8.45555 0.175 9.26667 0.525C10.0778 0.875 10.7833 1.35 11.3833 1.95C11.9833 2.55 12.4583 3.25556 12.8083 4.06667C13.1583 4.87778 13.3333 5.74444 13.3333 6.66667C13.3333 7.58889 13.1583 8.45555 12.8083 9.26667C12.4583 10.0778 11.9833 10.7833 11.3833 11.3833C10.7833 11.9833 10.0778 12.4583 9.26667 12.8083C8.45555 13.1583 7.58889 13.3333 6.66667 13.3333V13.3333M6.66667 12C8.15556 12 9.41667 11.4833 10.45 10.45C11.4833 9.41667 12 8.15556 12 6.66667C12 5.17778 11.4833 3.91667 10.45 2.88333C9.41667 1.85 8.15556 1.33333 6.66667 1.33333C5.17778 1.33333 3.91667 1.85 2.88333 2.88333C1.85 3.91667 1.33333 5.17778 1.33333 6.66667C1.33333 8.15556 1.85 9.41667 2.88333 10.45C3.91667 11.4833 5.17778 12 6.66667 12V12M6.66667 6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667" fill="white"/>
                </svg>
                {qty} In Cart
              </span>

              <button
                type="button"
                onClick={() => onQtyChange?.(product, 1)}
                aria-label="Increase quantity"
                className="grid h-full w-8 place-items-center rounded-r hover:bg-[#FFFFFF33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 5.33333H0V4H4V0H5.33333V4H9.33333V5.33333H5.33333V9.33333H4V5.33333V5.33333" fill="white"/>
                </svg>
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!product.inStock || adding}
              onClick={handleAddToCart}
              className="flex h-8 w-full items-center justify-center gap-1.5 cursor-pointer rounded-[8px] bg-[#FFC703] leading-4 text-[12px] font-[700] text-[#6E5400] transition hover:bg-[#FFB800] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B0082] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.66667 5.33333V3.33333H4.66667V2H6.66667V0H8V2H10V3.33333H8V5.33333H6.66667V5.33333M4 14C3.63333 14 3.31944 13.8694 3.05833 13.6083C2.79722 13.3472 2.66667 13.0333 2.66667 12.6667C2.66667 12.3 2.79722 11.9861 3.05833 11.725C3.31944 11.4639 3.63333 11.3333 4 11.3333C4.36667 11.3333 4.68056 11.4639 4.94167 11.725C5.20278 11.9861 5.33333 12.3 5.33333 12.6667C5.33333 13.0333 5.20278 13.3472 4.94167 13.6083C4.68056 13.8694 4.36667 14 4 14V14M10.6667 14C10.3 14 9.98611 13.8694 9.725 13.6083C9.46389 13.3472 9.33333 13.0333 9.33333 12.6667C9.33333 12.3 9.46389 11.9861 9.725 11.725C9.98611 11.4639 10.3 11.3333 10.6667 11.3333C11.0333 11.3333 11.3472 11.4639 11.6083 11.725C11.8694 11.9861 12 12.3 12 12.6667C12 13.0333 11.8694 13.3472 11.6083 13.6083C11.3472 13.8694 11.0333 14 10.6667 14V14M0 2V0.666667H2.18333L5.01667 6.66667H9.68333V6.66667V6.66667L12.2833 2H13.8L10.8667 7.3C10.7444 7.52222 10.5806 7.69444 10.375 7.81667C10.1694 7.93889 9.94444 8 9.7 8H4.73333L4 9.33333V9.33333V9.33333H12V10.6667H4C3.5 10.6667 3.11944 10.45 2.85833 10.0167C2.59722 9.58333 2.58889 9.14444 2.83333 8.7L3.73333 7.06667L1.33333 2H0V2" fill="#6E5400"/>
              </svg>

              {adding ? "Adding..." : "Add to Cart"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
