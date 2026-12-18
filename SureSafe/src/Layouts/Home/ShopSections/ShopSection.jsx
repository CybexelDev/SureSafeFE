
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  getAllCategories,
  getFeaturedProducts,
} from "../../../Api/userApi";

import { useCart } from "../../../Context/CartContext";

import sh10 from "../../../assets/home/sh10.jpg";
import sh11 from "../../../assets/home/sh11.jpg";
import sh12 from "../../../assets/home/sh12.jpg";
import trusted from "../../../assets/home/trusted.jpg";

const wholesaleThumbs = [sh11, sh10, sh12];

const getArray = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.data)) return response.data.data;
  if (Array.isArray(response?.categories)) return response.categories;
  if (Array.isArray(response?.products)) return response.products;

  return [];
};

export default function ShopSections({ onAddToCart }) {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { cart } = useCart();

  useEffect(() => {
    const fetchShopData = async () => {
      try {
        const [categoriesResponse, productsResponse] =
          await Promise.all([
            getAllCategories(),
            getFeaturedProducts(),
          ]);

        const categoriesData = getArray(categoriesResponse);
        const featuredProductsData = getArray(productsResponse);

        const mappedCategories = categoriesData
          .map((category) => ({
            ...category,
            id: category._id || category.id,
            name: category.name || category.label || "",
            img: category.image || category.images?.[0] || null,
          }))
          .filter((category) => category.id);

        const mappedProducts = featuredProductsData
          .map((product) => ({
            ...product,
            id: product._id || product.id,
            name: product.label || product.name || "",
            price: Number(
              product.priceWithoutGst ?? product.price ?? 0
            ),
            img: product.images?.[0] || product.image || null,
          }))
          .filter((product) => product.id);

        setCategories(mappedCategories);
        setProducts(mappedProducts);
      } catch (error) {
        console.error("Failed to fetch shop data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, []);

  const handleCartClick = async (product) => {
    const productId = product.id;
    const isAlreadyInCart = Number(cart?.[productId] ?? 0) > 0;

    if (isAlreadyInCart) {
      navigate("/enquiryCart");
      return;
    }

    if (typeof onAddToCart !== "function") {
      console.error(
        "onAddToCart is not provided. Pass your CartContext addToCart function from the parent component."
      );
      return;
    }

    try {
      await onAddToCart(product);
    } catch (error) {
      console.error("Failed to add product to enquiry cart:", error);
    }
  };

  return (
    <>
      {/* 1. SHOP BY CATEGORY */}
      <section
        id="categories"
        className="mx-auto px-4 py-10 sm:px-6 sm:py-12 lg:px-10"
      >
        <div className="mb-6 flex items-center justify-center gap-3 sm:mb-8 sm:gap-5">
          <span className="h-[2px] w-10 bg-[#4B0082] sm:w-24 lg:w-40" />

          <h2 className="jakarta text-center text-xl font-[800] uppercase tracking-[-0.65px] text-[#4B0082] sm:text-[22px] lg:text-[26px]">
            Shop by Category
          </h2>

          <span className="h-[2px] w-10 bg-[#4B0082] sm:w-24 lg:w-40" />
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-8">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={`category-skeleton-${index}`}
                className="h-[150px] animate-pulse rounded-[8px] border border-[#E5E7EB] bg-gray-100"
              />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">
            No categories available.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-8">
            {categories.map((category) => {
              const slug =
                category.slug ||
                category.name?.toLowerCase().replace(/\s+/g, "-") ||
                category.id;

              return (
                <Link
                  key={category.id}
                  to={`/shop/${slug}`}
                  className="flex flex-col rounded-[8px] border border-[#E5E7EB] bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {category.img ? (
                    <img
                      src={category.img}
                      alt={category.name}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-[6px] bg-gray-100 object-contain"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="aspect-[4/3] w-full rounded-[6px] bg-gray-100"
                    />
                  )}

                  <p className="jakarta mt-5 pb-1 text-center text-[13px] font-[700] leading-[16.25px] text-[#4B0082] sm:mt-7">
                    {category.name}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* 2. PROMO BANNERS */}
      <section className="mx-auto grid gap-4 px-4 pb-10 sm:gap-5 sm:px-6 lg:grid-cols-2 lg:px-10">

        {/* Trusted Safety Partner */}
        <div className="relative isolate flex min-h-[170px] items-center overflow-hidden rounded-[12px] px-6 py-8 text-white sm:min-h-[185px] sm:px-8">
          <img
            src={trusted}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />

          <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#4B0082] to-[#10001C]/50" />

          <div className="pointer-events-none absolute right-8 top-1/2 -z-10 hidden -translate-y-1/2 opacity-25 sm:block">
            <svg width="87" height="109" viewBox="0 0 87 109" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M43.3333 73.5312C51.3681 66.2188 56.5365 61.0955 58.8385 58.1615C61.1406 55.2274 62.2917 52.2708 62.2917 49.2917C62.2917 46.4028 61.276 43.9427 59.2448 41.9115C57.2135 39.8802 54.7535 38.8646 51.8646 38.8646C50.1493 38.8646 48.5469 39.2031 47.0573 39.8802C45.5677 40.5573 44.3264 41.4826 43.3333 42.6562C42.3403 41.4826 41.099 40.5573 39.6094 39.8802C38.1198 39.2031 36.5174 38.8646 34.8021 38.8646C31.9132 38.8646 29.4531 39.8802 27.4219 41.9115C25.3906 43.9427 24.375 46.4028 24.375 49.2917C24.375 50.7361 24.5781 52.1128 24.9844 53.4219C25.3906 54.7309 26.2708 56.2431 27.625 57.9583C28.9792 59.6736 30.8976 61.75 33.3802 64.1875C35.8628 66.625 39.1806 69.7396 43.3333 73.5312V73.5312M43.3333 108.333C30.6944 105.174 20.3125 97.8385 12.1875 86.3281C4.0625 74.8177 0 62.2014 0 48.4792V16.25L43.3333 0L86.6667 16.25V48.4792C86.6667 62.2014 82.6042 74.8177 74.4792 86.3281C66.3542 97.8385 55.9722 105.174 43.3333 108.333V108.333M43.3333 99.9375C53.7153 96.5069 62.1788 90.0295 68.724 80.5052C75.2691 70.9809 78.5417 60.3056 78.5417 48.4792V21.9375L43.3333 8.66667L8.125 21.9375V48.4792C8.125 60.3056 11.3976 70.9809 17.9427 80.5052C24.4878 90.0295 32.9514 96.5069 43.3333 99.9375V99.9375M43.3333 54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021V54.3021" fill="white"/>
            </svg>
          </div>

          <div className="jakarta max-w-[448px]">
            <span className="flex items-center gap-2 text-[11px] font-[800] uppercase leading-[16.5px] tracking-[0.55px] text-[#ffd400]">
              <svg width="24" height="23" viewBox="0 0 24 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.23785 22.75L6.17951 19.2788L2.26372 18.4144L2.64965 14.4083L0 11.375L2.64965 8.34392L2.26372 4.33785L6.17951 3.47344L8.23785 0L11.9167 1.57986L15.5955 0L17.6561 3.47344L21.5696 4.33785L21.1837 8.34392L23.8333 11.375L21.1837 14.4083L21.5696 18.4144L17.6561 19.2788L15.5955 22.75L11.9167 21.1701L8.23785 22.75V22.75M9.14288 20.0394L11.9167 18.8455L14.7469 20.0394L16.2884 17.4304L19.2833 16.7172L19.008 13.6681L21.0279 11.375L19.008 9.02778L19.2833 5.97865L16.2884 5.31963L14.6927 2.7106L11.9167 3.90453L9.08646 2.7106L7.54497 5.31963L4.55001 5.97865L4.82536 9.02778L2.8054 11.375L4.82536 13.6683L4.55001 16.7713L7.54497 17.4304L9.14288 20.0394V20.0394M11.9167 11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375V11.375M10.7769 15.2005L16.9 9.08195L15.4082 7.54947L10.7769 12.1762L8.42744 9.86736L6.93333 11.3592L10.7769 15.2005V15.2005" fill="#FFD400"/>
              </svg>
              Certified Vendor
            </span>

            <h3 className="mt-1 text-2xl font-[800] leading-[35px] sm:text-[28px]">
              Trusted Safety Partner
            </h3>

            <p className="mt-1 text-[15px] font-[500] leading-[22.5px] text-[#E9D5FF]">
              for a Safer Tomorrow.
            </p>
          </div>
        </div>

        {/* Wholesale & Retail */}
        <div className="relative flex min-h-[170px] flex-col justify-between gap-6 rounded-[12px] border border-[#E9D5FF] bg-[#F5EEFF] px-6 py-8 jakarta sm:min-h-[185px] sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="pr-28 text-[22px] font-[800] leading-[32px] text-[#4B0082] sm:pr-0 sm:text-[26px]">
              Wholesale &amp; Retail
            </h3>

            <p className="mt-1 text-xs font-[700] leading-[19px] text-[#374151] sm:text-[13px]">
              Safety Equipment | Hardware | Tools
            </p>

            <Link
              to="/contact"
              className="absolute right-4 top-8 inline-flex items-center gap-2 rounded-full bg-[#4B0082] px-4 py-2 text-[13px] font-[700] leading-[19.5px] text-white transition hover:bg-[#3b0764] sm:static sm:mt-5"
            >
              Contact Us

              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.3 5.4H0V4.2H7.3L3.95 0.85L4.8 0L9.6 4.8L4.8 9.6L3.95 8.75L7.3 5.4V5.4" fill="white"/>
              </svg>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {wholesaleThumbs.map((src, i) => (
              <div
                key={`wholesale-${i}`}
                className={`grid place-items-center rounded-lg bg-white p-1.5 shadow-sm ${
                  i === 1
                    ? "h-[68px] w-[72px]"
                    : "h-[52px] w-[56px] sm:h-[58px] sm:w-[58px]"
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full rounded object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section
        id="featured"
        className="mx-auto px-4 py-10 jakarta sm:px-6 sm:py-14 lg:px-10"
      >
        <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-5">
          <h2 className="text-xl font-extrabold tracking-tight text-[#4a0d7d] sm:text-2xl">
            Our Featured Products
          </h2>

          <span className="hidden h-[2px] flex-1 bg-[#4B0082] sm:block" />

          <Link
            to="/shop"
            className="ml-auto flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#4B0082] px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-[#3b0764] sm:ml-0 sm:px-4 sm:text-[13px]"
          >
            View All Products

            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.3 5.4H0V4.2H7.3L3.95 0.85L4.8 0L9.6 4.8L4.8 9.6L3.95 8.75L7.3 5.4V5.4" fill="white"/>
            </svg>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={`skeleton-${index}`}
                className="h-[230px] animate-pulse rounded-[8px] border border-[#E5E7EB] bg-gray-100"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <p className="py-10 text-center text-sm text-gray-500">
            No featured products available.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
            {products.map((p) => {
              const isInCart = Number(cart?.[p.id] ?? 0) > 0;

              return (
                <article
                  key={p.id}
                  className="flex flex-col rounded-[8px] border border-[#E5E7EB] bg-white p-3 shadow-sm transition hover:shadow-md"
                >
                  <div className="relative">
                    <Link
                      to={`/productDetail/${p.id}`}
                      className="block"
                    >
                      {p.img ? (
                        <img
                          src={p.img}
                          alt={p.name}
                          loading="lazy"
                          className="aspect-[3/2] w-full cursor-pointer rounded-md bg-gray-100 object-cover"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="aspect-[3/2] w-full rounded-md bg-gray-100"
                        />
                      )}

                      <h3 className="mt-3 text-center text-[13px] font-[700] leading-[19.5px] text-[#1F2937]">
                        {p.name}
                      </h3>
                    </Link>
                  </div>

                  <p className="mt-1 text-center text-[15px] font-[800] text-[#4B0082]">
                    ₹{Number(p.price ?? 0).toLocaleString("en-IN")}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleCartClick(p)}
                    className={`mt-auto mt-[10px] flex w-full cursor-pointer items-center justify-center gap-1 rounded-md py-[6px] text-[12px] font-[700] leading-[18px] text-white transition active:scale-[0.98] ${
                      isInCart
                        ? "bg-[#00B151] hover:bg-green-600"
                        : "bg-[#4B0082] hover:bg-[#3b0764]"
                    }`}
                  >
                    {isInCart ? (
                      <>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M3.37168 12C3.06139 12 2.79688 11.8895 2.57812 11.6686C2.35938 11.4476 2.25 11.182 2.25 10.8717C2.25 10.5614 2.36048 10.2969 2.58144 10.0781C2.80241 9.85938 3.06803 9.75 3.37832 9.75C3.68861 9.75 3.95312 9.86048 4.17188 10.0814C4.39062 10.3024 4.5 10.568 4.5 10.8783C4.5 11.1886 4.38952 11.4531 4.16856 11.6719C3.94759 11.8906 3.68197 12 3.37168 12V12M10.1217 12C9.81139 12 9.54688 11.8895 9.32812 11.6686C9.10938 11.4476 9 11.182 9 10.8717C9 10.5614 9.11048 10.2969 9.33144 10.0781C9.55241 9.85938 9.81803 9.75 10.1283 9.75C10.4386 9.75 10.7031 9.86048 10.9219 10.0814C11.1406 10.3024 11.25 10.568 10.9186 11.6719C10.6976 11.8906 10.432 12 10.1217 12V12M3.20312 2.625L4.5 5.625H9.20312V5.625V5.625L10.4844 2.625V2.625V2.625H3.20312V2.625M2.71875 1.5H11.625C11.7708 1.5 11.8776 1.55729 11.9453 1.67188C12.013 1.78646 12.0208 1.90625 11.9688 2.03125L10.2286 6.06024C10.1387 6.27008 10.0026 6.4375 9.82031 6.5625C9.63802 6.6875 9.43229 6.75 9.20312 6.75H4.20312L3.54688 7.875V7.875V7.875H11.25V9H3.5625C3.11458 9 2.78385 8.81171 2.57031 8.43512C2.35677 8.05853 2.35938 7.68432 2.57812 7.3125L3.39062 5.90625L1.34375 1.125H0V0H2.07812L2.71875 1.5V1.5M4.5 5.625V5.625H9.20312V5.625V5.625V5.625H4.5V5.625" fill="white"/>
                        </svg>

                        View Cart
                      </>
                    ) : (
                      <>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M3.37168 12C3.06139 12 2.79688 11.8895 2.57812 11.6686C2.35938 11.4476 2.25 11.182 2.25 10.8717C2.25 10.5614 2.36048 10.2969 2.58144 10.0781C2.80241 9.85938 3.06803 9.75 3.37832 9.75C3.68861 9.75 3.95312 9.86048 4.17188 10.0814C4.39062 10.3024 4.5 10.568 4.5 10.8783C4.5 11.1886 4.38952 11.4531 4.16856 11.6719C3.94759 11.8906 3.68197 12 3.37168 12V12M10.1217 12C9.81139 12 9.54688 11.8895 9.32812 11.6686C9.10938 11.4476 9 11.182 9 10.8717C9 10.5614 9.11048 10.2969 9.33144 10.0781C9.55241 9.85938 9.81803 9.75 10.1283 9.75C10.4386 9.75 10.7031 9.86048 10.9219 10.0814C11.1406 10.3024 11.25 10.568 10.9186 11.6719C10.6976 11.8906 10.432 12 10.1217 12V12M3.20312 2.625L4.5 5.625H9.20312V5.625V5.625L10.4844 2.625V2.625V2.625H3.20312V2.625M2.71875 1.5H11.625C11.7708 1.5 11.8776 1.55729 11.9453 1.67188C12.013 1.78646 12.0208 1.90625 11.9688 2.03125L10.2286 6.06024C10.1387 6.27008 10.0026 6.4375 9.82031 6.5625C9.63802 6.6875 9.43229 6.75 9.20312 6.75H4.20312L3.54688 7.875V7.875V7.875H11.25V9H3.5625C3.11458 9 2.78385 8.81171 2.57031 8.43512C2.35677 8.05853 2.35938 7.68432 2.57812 7.3125L3.39062 5.90625L1.34375 1.125H0V0H2.07812L2.71875 1.5V1.5M4.5 5.625V5.625H9.20312V5.625V5.625V5.625H4.5V5.625" fill="white"/>
                        </svg>

                        Add to Enquiry Cart
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
