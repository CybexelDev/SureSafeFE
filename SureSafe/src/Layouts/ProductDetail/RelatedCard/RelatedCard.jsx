
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ProductCard from "../../../Components/ProductCrad/ProductCard";
import { useCart } from "../../../Context/CartContext";
import { getProductsByCategory } from "../../../Api/userApi";

export default function RelatedProducts({ product, limit = 4 }) {
  const { cart, addToCart, changeQty } = useCart();

  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);

        const categoryId = product.categoryId || product.category?._id;

        if (!categoryId) {
          setRelated([]);
          return;
        }

        const products = await getProductsByCategory(categoryId);

        const relatedProducts = products
          .filter((p) => String(p._id) !== String(product.id))
          .slice(0, limit)
          .map((p) => ({
            id: p._id,
            sku: p.sku,
            name: p.label,
            description: p.description || "",
            price: Number(p.priceWithGst || 0),
            image: p.images?.[0] || "",
            images: p.images || [],
            inStock: p.inStock ?? Number(p.stock) > 0,
            stock: p.stock,
            category: p.category?._id || p.category,
            categoryName: p.category?.name || "",
            brand: p.brand?._id || p.brand,
            brandName: p.brand?.name || "",
            availability: p.availability,
            productTypes: Array.isArray(p.productTypes)
              ? p.productTypes
              : [],
          }));

        if (!cancelled) {
          setRelated(relatedProducts);
        }
      } catch (error) {
        console.error("Related products fetch error:", error);

        if (!cancelled) {
          setRelated([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchRelatedProducts();

    return () => {
      cancelled = true;
    };
  }, [product.id, product.categoryId, limit]);

  if (loading || related.length === 0) return null;

  return (
    <section className="inter bg-[#F9F9FF] px-4 py-8 pb-10 sm:px-6 sm:py-10 lg:px-10 lg:py-10 lg:pb-[60px]">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end sm:gap-[6px]">
        <div className="min-w-0">
          <p className="text-[12px] font-[700] uppercase tracking-wide text-[#34005F]">
            Site kit essentials
          </p>

          <h2 className="text-[25px] font-[800] leading-tight text-[#1B1B25] sm:text-[28px] sm:leading-9 lg:text-[32px] lg:leading-10">
            You May Also Need
          </h2>

          <p className="mt-1 text-[14px] leading-5 text-[#4B4450] sm:text-[15px] sm:leading-6 lg:text-[16px]">
            Frequently paired industrial PPE for comprehensive workplace hazard protection.
          </p>
        </div>

        <Link
          to="/shop/safety-products"
          className="group inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-[700] leading-5 text-[#34005F] transition-colors duration-300 hover:text-[#6B21A8] sm:text-[14px]"
        >
          Explore All Safety Catalogues
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            <path
              d="M9.13125 6.75H0V5.25H9.13125L4.93125 1.05L6 0L12 6L6 12L4.93125 10.95L9.13125 6.75V6.75"
              fill="currentColor"
            />
          </svg>
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {related.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            qty={cart[p.id] ?? 0}
            onAdd={addToCart}
            onQtyChange={changeQty}
          />
        ))}
      </div>
    </section>
  );
}
