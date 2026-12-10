
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import Detail from "../../Layouts/ProductDetail/DetailsSection/Detail";
import RelatedProducts from "../../Layouts/ProductDetail/RelatedCard/RelatedCard";
import { getProductById } from "../../Api/userApi";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        const response = await getProductById(id);

        if (cancelled) return;

        // Handle API response
        const data =
          response?.data?.product ||
          response?.data?.data?.product ||
          response?.data ||
          response?.product ||
          response;

        if (!data || !(data._id || data.id)) {
          setProduct(null);
          return;
        }

        // Convert backend fields to the shape used by the existing UI
        const mappedProduct = {
          ...data,

          id: data._id || data.id,
          name: data.label || data.name || "",

          sku: data.sku || "",

          price: Number(
            data.priceWithoutGst ??
            data.price ??
            0
          ),

          gst: Number(
            data.gstPercentage ??
            data.gst ??
            0
          ),

          inclPrice: Number(
            data.priceWithGst ??
            data.inclPrice ??
            0
          ),

          category:
            data.category?.name ||
            data.category ||
            "",

          categoryId:
            data.category?._id ||
            data.category ||
            "",

          brand:
            data.brand?.name ||
            data.brand ||
            "",

          brandId:
            data.brand?._id ||
            data.brand ||
            "",

          images: Array.isArray(data.images)
            ? data.images
            : [],

          image:
            data.images?.[0] ||
            data.image ||
            "",

          inStock:
            data.inStock ??
            (Number(data.stock ?? 0) > 0),

          stock: Number(data.stock ?? 0),

          specs: Object.fromEntries(
            (Array.isArray(data.specifications)
              ? data.specifications
              : []
            ).map((spec) => [
              spec.key,
              spec.value,
            ])
          ),

          isCode: data.isNumbers?.[0] || "",

          compliance: Array.isArray(data.productTypes)
            ? data.productTypes.join(", ")
            : "",

          moq: Math.max(
            10,
            Number(data.moq) || 0
          ),

          rating: Number(data.rating || 0),

          reviews: Number(data.reviews || 0),
        };

        setProduct(mappedProduct);
      } catch (err) {
        console.error("Product detail error:", err);

        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            "Unable to load product details."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchProduct();
    } else {
      setLoading(false);
      setError("Product ID is missing.");
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div>
      <Navbar />

      {loading ? (
        <main className="grid min-h-[60vh] place-items-center bg-[#F9F9FF]">
          <p className="font-semibold text-[#34005F]">
            Loading product...
          </p>
        </main>
      ) : error || !product ? (
        <main className="grid min-h-[60vh] place-items-center bg-[#F9F9FF] px-4 text-center">
          <div>
            <h2 className="text-xl font-bold text-[#34005F]">
              {error || "Product not found"}
            </h2>
          </div>
        </main>
      ) : (
        <>
          <Detail
            key={product.id}
            product={product}
          />

          <RelatedProducts
            product={product}
          />
        </>
      )}

      <Footer />
    </div>
  );
}

export default ProductDetail;
