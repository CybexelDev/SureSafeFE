
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Palette,
  ZoomIn,
  MessageCircle,
  Copy,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../../../Context/CartContext";
import { getAllProducts } from "../../../Api/userApi";
// import { getAllProducts } from "../../../Api/userApi";

const WHATSAPP_NUMBER = "919999999999";

export default function ProductDetail() {
  const { id } = useParams();
  const { cart, addToCart, changeQty } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(10);
  const [zoom, setZoom] = useState(false);

  // Fetch products from backend
  useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllProducts();
        const data = response?.data ?? response;

        const products = Array.isArray(data)
          ? data
          : data?.products || data?.data?.products || [];

        const foundProduct = products.find(
          (item) => String(item._id || item.id) === String(id)
        );

        if (!foundProduct) {
          if (active) setProduct(null);
          return;
        }

        const mappedProduct = {
          ...foundProduct,
          id: foundProduct._id || foundProduct.id,
          name: foundProduct.label || foundProduct.name || "",
          sku: foundProduct.sku || "",
          description: foundProduct.description || "",
          price: Number(
            foundProduct.priceWithoutGst ??
            foundProduct.price ??
            0
          ),
          gst: Number(
            foundProduct.gstPercentage ??
            foundProduct.gst ??
            0
          ),
          inclPrice: Number(
            foundProduct.priceWithGst ??
            foundProduct.inclPrice ??
            0
          ),
          images: foundProduct.images || [],
          image:
            foundProduct.images?.[0] ||
            foundProduct.image ||
            "",
          category:
            foundProduct.category?.name ||
            foundProduct.category ||
            "",
          inStock:
            foundProduct.inStock ??
            Number(foundProduct.stock ?? 0) > 0,
          stock: Number(foundProduct.stock ?? 0),
          moq: Math.max(10, Number(foundProduct.moq) || 0),
          productTypes: foundProduct.productTypes || [],
          specs: foundProduct.specs || {},
        };

        if (active) {
          setProduct(mappedProduct);
          setQty(mappedProduct.moq);
        }
      } catch (err) {
        console.error("Product fetch error:", err);

        if (active) {
          setError(
            err.response?.data?.message ||
            "Failed to load product"
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProduct();

    return () => {
      active = false;
    };
  }, [id]);

  const moq = product?.moq || 10;

  useEffect(() => {
    setActiveImg(0);
    setZoom(false);
    window.scrollTo(0, 0);
  }, [id]);

  const GST_RATE = (item) => Number(item?.gst || 0);

  const inclPrice = product
    ? Number(
        product.inclPrice ||
        Math.round(
          product.price * (1 + GST_RATE(product) / 100)
        )
      )
    : 0;

  if (loading) {
    return (
      <main className="inter grid min-h-[60vh] place-items-center bg-[#F9F9FF]">
        <p className="text-[15px] font-semibold text-[#34005F]">
          Loading product...
        </p>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="inter grid min-h-[60vh] place-items-center bg-[#F9F9FF] px-4 text-center">
        <div>
          <h1 className="text-[24px] font-[800] text-[#34005F]">
            {error || "Product not found"}
          </h1>

          <Link
            to="/shop/safety-products"
            className="mt-4 inline-block rounded-md bg-[#34005F] px-5 py-2 text-white"
          >
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  const images = product.images?.length
    ? product.images
    : [product.image || ""];

  const inStock = product.inStock !== false;
const specs = Array.isArray(product.specifications)
  ? product.specifications.map((spec) => [
      spec.key,
      spec.value,
    ])
  : Object.entries(product.specs || {});  const inCart = cart[product.id] || 0;

  // Add/update cart
 const handleAdd = async () => {
  if (!inStock) return;

  try {
    if (inCart > 0) {
      // Add selected quantity to existing cart quantity
      await changeQty(product, qty);
    } else {
      // First time adding product
      await addToCart(product);

      // Add extra quantity above MOQ
      const extra = qty - moq;

      if (extra > 0) {
        await changeQty(product, extra);
      }
    }
  } catch (error) {
    console.error("Cart update error:", error);

    alert(
      error.response?.data?.message ||
      "Failed to update enquiry cart"
    );
  }
};



  const whatsappLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=` +
    encodeURIComponent(
      `Hi, I want to enquire about ${product.name} (Qty: ${qty})\n${window.location.href}`
    );

  const trust = [
    {
      icon: (
        <svg width="15" height="19" viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.37083 12.4208L11.55 7.24167L10.2437 5.93542L6.37083 9.80833L4.44583 7.88333L3.13958 9.18958L6.37083 12.4208V12.4208M7.33333 18.3333C5.20972 17.7986 3.4566 16.5802 2.07396 14.6781C0.691319 12.776 0 10.6639 0 8.34167V2.75L7.33333 0L14.6667 2.75V8.34167C14.6667 10.6639 13.9753 12.776 12.5927 14.6781C11.2101 16.5801 9.45694 17.7986 7.33333 18.3333V18.3333M7.33333 16.4083C8.92222 15.9042 10.2361 14.8958 11.275 13.3833C12.3139 11.8708 12.8333 10.1903 12.8333 8.34167V4.01042L7.33333 1.94792L1.83333 4.01042V8.34167C1.83333 10.1903 2.35278 11.8708 3.39167 13.3833C4.43056 14.8958 5.74444 15.9042 7.33333 16.4083V16.4083M7.33333 9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667V9.16667" fill="#34005F"/>
        </svg>
      ),
      title: "Batch Tested",
      sub: "Lab Certificate",
    },
    {
      icon: (
        <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.58333 14.6667C3.81944 14.6667 3.17014 14.3993 2.63542 13.8646C2.10069 13.3299 1.83333 12.6806 1.83333 11.9167H0V1.83333C0 1.32917 0.179514 0.897569 0.538542 0.538542C0.897569 0.179514 1.32917 0 1.83333 0H14.6667V3.66667H17.4167L20.1667 7.33333V11.9167H18.3333C18.3333 12.6806 18.066 13.3299 17.5312 13.8646C16.9965 14.3993 16.3472 14.6667 15.5833 14.6667C14.8194 14.6667 14.1701 14.3993 13.6354 13.8646C13.1007 13.3299 12.8333 12.6806 12.8333 11.9167H7.33333C7.33333 12.6806 7.06597 13.3299 6.53125 13.8646C5.99653 14.3993 5.34722 14.6667 4.58333 14.6667V14.6667M4.58333 12.8333C4.84306 12.8333 5.06076 12.7455 5.23646 12.5698C5.41215 12.3941 5.5 12.1764 5.5 11.9167C5.5 11.6569 5.41215 11.4392 5.23646 11.2635C5.06076 11.0878 4.84306 11 4.58333 11C4.32361 11 4.1059 11.0878 3.93021 11.2635C3.75451 11.0878 3.66667 11.9167 3.66667 11.9167V12.8333M1.83333 10.0833H2.56667C2.82639 9.80833 3.12431 9.58681 3.46042 9.41875C3.79653 9.25069 4.17083 9.16667 4.58333 9.16667C4.99583 9.16667 5.37014 9.25069 5.70625 9.41875C6.04236 9.58681 6.34028 9.80833 6.6 10.0833H12.8333V1.83333H1.83333V1.83333V1.83333V10.0833V10.0833M15.5833 12.8333C15.8431 12.8333 16.0608 12.7455 16.2365 12.5698C16.4122 12.3941 16.5 12.1764 16.5 11.9167C16.5 11.6569 16.4122 11.4392 16.2365 11.2635C16.0608 11.0878 14.6667 11.9167 14.6667 11.9167V12.8333M14.6667 8.25H18.5625L16.5 5.5H14.6667V8.25V8.25M7.33333 5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833V5.95833" fill="#34005F"/>
        </svg>
      ),
      title: "Direct Logistics",
      sub: "All Kerala Available",
    },
  ];

  return (
    <>
      <main className="inter min-h-screen bg-[#F9F9FF] pb-8 pt-[20px] sm:pb-12 lg:pb-12 lg:pt-[48px]">
        <div className="mx-auto px-3 sm:px-6 lg:px-10">
          <section className="mt-4 grid gap-4 sm:gap-6 lg:grid-cols-2 lg:gap-8">
            {/* LEFT: images */}
            <div>
              <div className="relative flex h-[360px] flex-col rounded-[12px] bg-white p-3 shadow-sm min-[400px]:h-[400px] sm:h-[500px] sm:p-4 lg:h-[614px] lg:p-6">
                <div className="relative min-h-0 flex-1 px-3 sm:px-4 lg:px-6 overflow-hidden rounded-[8px] bg-[#F5F2FF66]">
                  <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
                    {Array.isArray(product.productTypes) &&
  product.productTypes.map((type, index) => (
    <span
      key={index}
      className="flex items-center gap-1 rounded bg-[#34005F] px-2 py-1 text-[11px] font-[700] text-white"
    >
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.43333 12.25L3.325 10.3833L1.225 9.91667L1.42917 7.75833L0 6.125L1.42917 4.49167L1.225 2.33333L3.325 1.86667L4.43333 0L6.41667 0.845833L8.4 0L9.50833 1.86667L11.6083 2.33333L11.4042 4.49167L12.8333 6.125L11.4042 7.75833L11.6083 9.91667L9.50833 10.3833L8.4 12.25L6.41667 11.4042L4.43333 12.25V12.25M4.92917 10.7625L6.41667 10.1208L7.93333 10.7625L8.75 9.3625L10.3542 8.98333L10.2083 7.35L11.2875 6.125L10.2083 4.87083L10.3542 3.2375L8.75 2.8875L7.90417 1.4875L6.41667 2.12917L4.9 1.4875L4.08333 2.8875L2.47917 3.2375L2.625 4.87083L1.54583 6.125L2.625 7.35L2.47917 9.0125L4.08333 9.3625L4.92917 10.7625V10.7625M6.41667 6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125V6.125M5.80417 8.19583L9.1 4.9L8.28333 4.05417L5.80417 6.53333L4.55 5.30833L3.73333 6.125L5.80417 8.19583V8.19583" fill="#FFC703"/>
      </svg>
      {type}
    </span>
  ))}

                    {product.compliance && (
                      <span className="rounded bg-[#E9DDFF] px-2 py-1 text-[11px] font-[700] uppercase text-[#34005F]">
                        {product.compliance}
                      </span>
                    )}
                  </div>

                  <div className="absolute right-3 top-3 z-10 flex flex-col items-end gap-2">
                    <button
                      onClick={() => setZoom(!zoom)}
                      className="flex items-center gap-1 rounded bg-[#4B4450] px-2 py-1 text-[11px] font-[600] text-white"
                    >
                      <ZoomIn size={12} /> {zoom ? "Reset" : "Zoom"}
                    </button>
                  </div>

                  {images[activeImg] ? (
                    <img
                      src={images[activeImg]}
                      alt={product.name}
                      className={`h-full w-full object-contain mix-blend-multiply transition-transform duration-300 ${
                        zoom ? "scale-150" : ""
                      }`}
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-[#4B0082]/30">
                      <ShoppingBag size={64} strokeWidth={1.25} />
                    </div>
                  )}
                </div>

                <div className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-1 px-1 text-[11px] text-[#4B4450] sm:text-[12px]">
                  <span className="flex items-center gap-1 font-[700] text-[#34005F]">
                    {product.material && (
                      <>
                        <svg width="10" height="13" viewBox="0 0 10 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 12.5C3.55208 12.1354 2.35677 11.3047 1.41406 10.0078C0.471354 8.71094 0 7.27083 0 5.6875V1.875L5 0L10 1.875V5.6875C10 7.27083 9.52865 8.71094 8.58594 10.0078C7.64323 11.3047 6.44792 12.1354 5 12.5V12.5M5 11.1875C6.08333 10.8438 6.97917 10.1562 7.6875 9.125C8.39583 8.09375 8.75 6.94792 8.75 5.6875V2.73438L5 1.32812L1.25 2.73438V5.6875C1.25 6.94792 1.60417 8.09375 2.3125 9.125C3.02083 10.1562 3.91667 10.8438 5 11.1875V11.1875M5 6.25V6.25V6.25V6.25V6.25" fill="#34005F"/>
                        </svg>
                        {product.material}
                      </>
                    )}
                  </span>

                  {product.batchRef && (
                    <span className="font-[600]">
                      Batch Ref: {product.batchRef}
                    </span>
                  )}
                </div>
              </div>

              {/* thumbnails */}
              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {images.slice(0, 4).map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`rounded-lg bg-white p-1.5 shadow-sm ring-2 sm:p-2 ${
                        i === activeImg
                          ? "ring-[#34005F]"
                          : "ring-transparent"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        className="w-full rounded object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* trust strip */}
              <div className="mt-3 grid gap-2 rounded-xl bg-white p-3 shadow-sm sm:grid-cols-2">
                {trust.map(({ icon, title, sub }) => (
                  <div key={title} className="flex items-center gap-2">
                    {icon}
                    <div>
                      <p className="text-[11px] font-[700]">{title}</p>
                      <p className="text-[10px] text-[#4B4450]">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: info */}
            <div>
              {/* category + SKU */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#E9DDFF] px-3 py-1 text-[11px] font-[700] uppercase tracking-wide text-[#34005F]">
                  {product.category}
                </span>

                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(product.sku)}
                  className="flex items-center gap-1.5 rounded bg-white px-2 py-1 text-[11px] text-[#4B4450]"
                  aria-label="Copy SKU"
                >
                  SKU: <b className="text-[#34005F]">{product.sku || `P-${product.id}`}</b>
                </button>
              </div>

              {/* title */}
              <h1 className="mt-3 text-[28px] font-[800] leading-[1.1] tracking-[-1px] text-[#1B1B25] sm:text-[44px]">
                {product.name}
              </h1>

              {/* rating + stock */}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
                {product.rating && (
                  <>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <svg key={n} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M2.86875 14.25L4.0875 8.98125L0 5.4375L5.4 4.96875L7.5 0L9.6 4.96875L15 5.4375L10.9125 8.98125L12.1313 14.25L7.5 11.4563L2.86875 14.25V14.25"
                            fill={n <= Math.round(product.rating) ? "#FFC703" : "#D9D4E3"}
                          />
                        </svg>
                      ))}
                    </div>
                    <b className="text-[#1B1B25]">{product.rating}</b>
                    <span className="text-[#4B4450]">
                      ({product.reviews} Verified Reviews)
                    </span>
                    <span className="mx-1 h-5 w-px bg-gray-300" />
                  </>
                )}

                <span
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-[600] ${
                    inStock
                      ? "bg-[#E8F7EE] text-[#1E7A3C]"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      inStock ? "bg-[#00B151]" : "bg-red-600"
                    }`}
                  />
                  {inStock ? "In Stock" : "Out of stock"}
                </span>
              </div>

              {/* price card */}
              <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:px-6">
                <div>
                  <p className="text-[16px] text-[#4B4450] sm:text-[18px]">
                    ₹{inclPrice.toLocaleString("en-IN")}{" "}
                    <span className="text-[14px]">(Incl. of all taxes)</span>
                  </p>

                  <p className="mt-1 text-[#34005F]">
                    <span className="text-[24px] font-[800] leading-none sm:text-[28px]">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span className="ml-1.5 text-[13px] font-[700]">
                      + {GST_RATE(product)}% GST
                    </span>
                    <span className="ml-1.5 text-[12px] text-[#4B4450]">
                      / unit
                    </span>
                  </p>
                </div>

                <span className="rounded bg-[#F1EBFF] px-3 py-1.5 text-[11px] font-[600] text-[#4B4450]">
                  Request pricing for bulk orders
                </span>
              </div>

              {/* description */}
              <p className="mt-5 text-[14px] leading-6 text-[#4B4450] sm:text-[16px] sm:leading-7">
                {product.description}
              </p>

              {/* quantity + buttons */}
              <div className="mt-6 rounded-xl bg-white p-3 shadow-sm sm:p-5">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1 rounded-lg bg-[#F6F3FF] p-1">
                    <button
                      onClick={() => setQty(Math.max(moq, qty - 1))}
                      aria-label="Decrease quantity"
                      className="grid h-9 w-9 place-items-center rounded-md bg-white shadow-sm"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="w-14 text-center text-[15px] font-[700]">
                      {qty}
                    </span>

                    <button
                      onClick={() => setQty(qty + 1)}
                      aria-label="Increase quantity"
                      className="grid h-9 w-9 place-items-center rounded-md bg-white shadow-sm"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <span className="text-[11px] font-[600] text-[#4B4450] sm:text-[12px]">
                    {product.carton && `Standard carton: ${product.carton} units `}
                    (MOQ: {moq} {moq === 1 ? "unit" : "units"})
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={!inStock}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#34005F] py-3 text-[12px] font-[600] uppercase text-white transition hover:bg-[#4B0082] disabled:opacity-50 sm:py-4 sm:text-[14px]"
                >
                  <svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.66667 16.6667C1.20833 16.6667 0.815972 16.5035 0.489583 16.1771C0.163194 15.8507 0 15.4583 0 15V5C0 4.54167 0.163194 4.14931 0.489583 3.82292C0.815972 3.49653 1.20833 3.33333 1.66667 3.33333H3.33333V3.33333C3.33333 2.41667 3.65972 1.63194 4.3125 0.979167C4.96528 0.326389 5.75 0 6.66667 0C7.58333 0 8.36806 0.326389 9.02083 0.979167C9.67361 1.63194 10 2.41667 10 3.33333V3.33333H11.6667C12.125 3.33333 12.5174 3.49653 12.8438 3.82292C13.1701 4.14931 13.3333 4.54167 13.3333 5V15C13.3333 15.4583 13.1701 15.8507 12.8438 16.1771C12.5174 16.5035 12.125 16.6667 11.6667 16.6667H1.66667V16.6667M1.66667 15H11.6667V15V15V5V5V5H10V6.66667C10 6.90278 9.92014 7.10069 9.76042 7.26042C9.60069 7.42014 9.40278 7.5 9.16667 7.5C8.93056 7.5 8.73264 7.42014 8.57292 7.26042C8.41319 7.42014 8.33333 6.90278 8.33333 6.66667V5H5V6.66667C5 6.90278 4.92014 7.10069 4.76042 7.26042C4.60069 7.42014 4.16667 7.5 4.16667 7.5C3.93056 7.5 3.73264 7.42014 3.57292 7.26042C3.41319 7.10069 3.33333 6.90278 3.33333 6.66667V5H1.66667V5V5V15V15V15V15M5 3.33333H8.33333V3.33333C8.33333 2.875 8.17014 2.48264 7.84375 2.15625C7.51736 1.82986 7.125 1.66667 6.66667 1.66667C6.20833 1.66667 5.81597 1.82986 5.48958 2.15625C5.16319 2.48264 5 2.875 5 3.33333V3.33333V3.33333M1.66667 15V15V15V15V5V5V5V5V5V5V15V15V15V15" fill="white"/>
                  </svg>

                  {inCart > 0
  ? `ADDED (${inCart}) · ADD MORE IN CART`
  : "ADD TO ENQUIRY CART"}
                </button>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] py-3 text-[12px] font-[600] uppercase text-white transition hover:brightness-95 sm:py-4 sm:text-[14px]"
                >
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.4511 2.47143C13.6718 1.68465 12.7437 1.06091 11.7209 0.636596C10.6981 0.212284 9.60097 -0.00410212 8.49362 5.88891e-05C3.85369 5.88891e-05 0.07225 3.78043 0.068 8.42143C0.068 9.90787 0.456875 11.3539 1.19106 12.6342L0 17.0001L4.46675 15.8292C5.70189 16.5031 7.08661 16.8556 8.49362 16.8545H8.49788C13.1389 16.8545 16.9193 13.0741 16.9235 8.42887C16.9244 7.32181 16.7064 6.2255 16.2819 5.20306C15.8574 4.18062 15.2359 3.25226 14.4511 2.47143ZM8.49362 15.4286C7.239 15.4276 6.00761 15.0901 4.92788 14.4511L4.67287 14.2981L2.023 14.993L2.73062 12.4079L2.56488 12.1412C1.86342 11.026 1.49244 9.73471 1.49494 8.41718C1.49494 4.56456 4.63675 1.42168 8.49788 1.42168C9.41772 1.42003 10.3288 1.60048 11.1786 1.95261C12.0284 2.30474 12.8 2.82159 13.4491 3.47337C14.1003 4.12272 14.6166 4.89451 14.9682 5.74428C15.3198 6.59405 15.4997 7.505 15.4976 8.42462C15.4934 12.2911 12.3516 15.4286 8.49362 15.4286ZM12.3346 10.1862C12.1252 10.0811 11.0914 9.57212 10.897 9.49987C10.7036 9.43081 10.5623 9.39468 10.4242 9.60506C10.2829 9.81437 9.87912 10.2914 9.758 10.4285C9.63688 10.5698 9.5115 10.5857 9.30112 10.4816C9.09181 10.3754 8.41288 10.1544 7.60963 9.43506C6.98275 8.87725 6.56306 8.18662 6.43769 7.97731C6.31656 7.76693 6.426 7.65431 6.53119 7.54912C6.62362 7.45562 6.7405 7.30278 6.84569 7.1815C6.95194 7.06037 6.987 6.97112 7.05606 6.83087C7.12512 6.6885 7.09219 6.56737 7.04012 6.46218C6.987 6.357 6.56731 5.31893 6.38987 4.90031C6.21987 4.487 6.04669 4.54437 5.91706 4.53906C5.79594 4.53162 5.65462 4.53162 5.51331 4.53162C5.40661 4.53434 5.30162 4.55905 5.2049 4.6042C5.10819 4.64936 5.02184 4.71399 4.95125 4.79406C4.75787 5.00443 4.21706 5.51337 4.21706 6.55143C4.21706 7.58918 4.97144 8.58718 5.07769 8.7285C5.18181 8.86981 6.55881 10.9937 8.67212 11.9075C9.1715 12.125 9.56463 12.2539 9.87169 12.3516C10.3764 12.5131 10.8322 12.4887 11.1956 12.4366C11.5997 12.375 12.4397 11.9266 12.6172 11.4347C12.7917 10.9417 12.7917 10.5209 12.7383 10.4327C12.686 10.3439 12.5449 10.291 12.3346 10.1862Z" fill="white"/>
                  </svg>
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </section>

          {/* specifications */}
          {specs.length > 0 && (
  <section className="mt-8 rounded-2xl border border-[#CDC3D24D] bg-white p-3 shadow-sm sm:p-5 lg:p-6">
    <h2 className="border-b border-[#F1EBFF] pb-3 text-[17px] font-[700] leading-6 text-[#34005F] sm:text-[20px] sm:leading-7">
      Specifications &amp; Features Summary
    </h2>

    <div className="mt-3 grid gap-x-12 md:grid-cols-2">
      {specs.map(([label, value], index) => (
        <div
          key={`${label}-${index}`}
          className="flex flex-col justify-between gap-1 border-b border-[#F1EBFF] py-3 sm:flex-row sm:gap-4"
        >
          <span className="text-[12px] text-[#4B4450]">
            {label}
          </span>

          <span className="text-left text-[13px] font-[700] sm:text-right">
            {value}
          </span>
        </div>
      ))}
    </div>
  </section>
)}
        </div>
      </main>
    </>
  );
}
