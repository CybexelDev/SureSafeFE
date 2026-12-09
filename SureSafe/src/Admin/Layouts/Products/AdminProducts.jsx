
import { useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  Package,
} from "lucide-react";

const BRASS = "#C9A04A";
const INK = "#0D141B";
const FONT =
  "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

const inr = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

const MAX_IMAGES = 3;

const GST_RATES = [0, 5, 12, 18, 28];

const PRODUCT_TYPES = [
  "ISI Certified",
  "EN Certified",
  "Heavy Duty",
];

const AVAILABILITY_OPTIONS = [
  "In Stock",
  "Bulk Order Only",
  "Ready To Dispatch",
];

const SEED_PRODUCTS = [
  {
    id: 1,
    name: "Vault Pro 450 Fire Safe",
    sku: "VP-450",
    productType: "ISI Certified",
    availability: "In Stock",
    category: "Fire-resistant",
    brand: "Vault Pro",
    price: 48500,
    gst: 18,
    stock: 12,
    description:
      "120-minute fire rating with dual-bolt locking and digital keypad.",
    image: "",
    images: [],
    specs: [
      { label: "Fire Rating", value: "120 minutes" },
      { label: "Locking System", value: "Dual-bolt + Digital keypad" },
      { label: "Weight", value: "85 kg" },
      { label: "Certification", value: "UL Certified" },
    ],
  },
  {
    id: 2,
    name: "Sentinel Biometric Safe",
    sku: "SB-200",
    productType: "EN Certified",
    availability: "Ready To Dispatch",
    category: "Biometric",
    brand: "Yale",
    price: 32900,
    gst: 18,
    stock: 8,
    description:
      "Fingerprint access for up to 20 users with emergency key override.",
    image: "",
    images: [],
    specs: [],
  },
  {
    id: 3,
    name: "Heritage Jewellery Locker",
    sku: "HJ-100",
    productType: "Heavy Duty",
    availability: "Bulk Order Only",
    category: "Jewellery",
    brand: "Godrej",
    price: 21500,
    gst: 18,
    stock: 15,
    description:
      "Velvet-lined compartments with a concealed inner drawer.",
    image: "",
    images: [],
    specs: [],
  },
  {
    id: 4,
    name: "Hotel Room Safe HR-20",
    sku: "HR-20",
    productType: "ISI Certified",
    availability: "In Stock",
    category: "Hospitality",
    brand: "Honeywell",
    price: 9800,
    gst: 18,
    stock: 40,
    description:
      "Compact laptop-size safe with master override and audit log.",
    image: "",
    images: [],
    specs: [],
  },
  {
    id: 5,
    name: "Titan Cash Deposit Safe",
    sku: "TC-500",
    productType: "Heavy Duty",
    availability: "Ready To Dispatch",
    category: "Commercial",
    brand: "Godrej",
    price: 56000,
    gst: 18,
    stock: 5,
    description:
      "Drop-slot deposit safe with anti-fish protection for retail counters.",
    image: "",
    images: [],
    specs: [],
  },
  {
    id: 6,
    name: "Concealed Wall Safe W-12",
    sku: "WS-12",
    productType: "EN Certified",
    availability: "Bulk Order Only",
    category: "Wall safe",
    brand: "",
    price: 14200,
    gst: 18,
    stock: 0,
    description:
      "Flush-fit wall safe with electronic lock and pry-resistant door.",
    image: "",
    images: [],
    specs: [],
  },
];

const CATEGORIES = [
  "Fire-resistant",
  "Biometric",
  "Jewellery",
  "Hospitality",
  "Commercial",
  "Wall safe",
  "Other",
];

const BRANDS = [
  "Godrej",
  "Yale",
  "Honeywell",
  "Vault Pro",
  "Other",
];

const EMPTY_SPEC = {
  label: "",
  value: "",
};

const EMPTY = {
  name: "",
  sku: "",
  productType: PRODUCT_TYPES[0],
  availability: AVAILABILITY_OPTIONS[0],
  category: CATEGORIES[0],
  brand: "",
  price: "",
  gst: 18,
  stock: "",
  description: "",
  image: "",
  images: [],
  specs: [{ ...EMPTY_SPEC }],
};

const inp =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

// Existing images of a product
const toImages = (p) =>
  (p.images?.length ? p.images : p.image ? [p.image] : []).slice(
    0,
    MAX_IMAGES
  );

function ProductModal({ initial, onSave, onClose }) {
  const [f, setF] = useState({
    ...initial,
    sku: initial.sku ?? "",
    productType: initial.productType ?? PRODUCT_TYPES[0],
    availability: initial.availability ?? AVAILABILITY_OPTIONS[0],
    brand: initial.brand ?? "",
    gst: initial.gst ?? 18,
    images: toImages(initial),
    specs: initial.specs?.length
      ? initial.specs
      : [{ ...EMPTY_SPEC }],
  });

  const set = (k) => (e) =>
    setF((prev) => ({
      ...prev,
      [k]: e.target.value,
    }));

  // ---------- Images (up to 3) ----------

  const pickImages = (e) => {
    const room = MAX_IMAGES - f.images.length;
    const files = Array.from(e.target.files || []).slice(0, room);

    e.target.value = "";

    files.forEach((file) => {
      const r = new FileReader();

      r.onload = () =>
        setF((p) =>
          p.images.length >= MAX_IMAGES
            ? p
            : {
                ...p,
                images: [...p.images, r.result],
              }
        );

      r.readAsDataURL(file);
    });
  };

  const removeImage = (i) =>
    setF((p) => ({
      ...p,
      images: p.images.filter((_, idx) => idx !== i),
    }));

  const makeMain = (i) =>
    setF((p) => ({
      ...p,
      images: [
        p.images[i],
        ...p.images.filter((_, idx) => idx !== i),
      ],
    }));

  // ---------- Specifications helpers ----------

  const addSpec = () =>
    setF((p) => ({
      ...p,
      specs: [...p.specs, { ...EMPTY_SPEC }],
    }));

  const removeSpec = (i) =>
    setF((p) => ({
      ...p,
      specs: p.specs.filter((_, idx) => idx !== i),
    }));

  const setSpec = (i, key) => (e) =>
    setF((p) => ({
      ...p,
      specs: p.specs.map((s, idx) =>
        idx === i
          ? { ...s, [key]: e.target.value }
          : s
      ),
    }));

  // ---------- Price calculation ----------

  const price = Number(f.price) || 0;
  const gst = Number(f.gst) || 0;

  const priceWithGst = Math.round(
    price * (1 + gst / 100)
  );

  // ---------- Submit ----------

  const submit = (e) => {
    e.preventDefault();

    const specs = f.specs.filter(
      (s) => s.label.trim() && s.value.trim()
    );

    const images = f.images;

    onSave({
      ...f,
      sku: f.sku.trim(),
      specs,
      images,
      image: images[0] || "",
      price,
      gst,
      stock: Number(f.stock),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {initial.id ? "Edit product" : "Add product"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          {/* ---------- Product images ---------- */}

          <div>
            <p className="mb-1.5 text-sm font-semibold">
              Product images{" "}
              <span className="font-normal text-slate-500">
                (up to {MAX_IMAGES})
              </span>
            </p>

            <label
              className={`flex items-center gap-4 rounded-lg border border-dashed p-3 ${
                f.images.length >= MAX_IMAGES
                  ? "cursor-not-allowed border-slate-200 bg-slate-50 opacity-60"
                  : "cursor-pointer border-slate-300 hover:border-[#C9A04A]"
              }`}
            >
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-400">
                <ImagePlus size={22} />
              </span>

              <span className="text-sm">
                <b className="font-semibold">
                  {f.images.length >= MAX_IMAGES
                    ? "Maximum images added"
                    : "Add product images"}
                </b>

                <br />

                <span className="text-slate-500">
                  {f.images.length} of {MAX_IMAGES} added · Click to
                  upload (JPG or PNG)
                </span>
              </span>

              <input
                type="file"
                accept="image/*"
                multiple
                disabled={f.images.length >= MAX_IMAGES}
                onChange={pickImages}
                className="hidden"
              />
            </label>

            {/* Image previews */}

            {f.images.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-3">
                {f.images.map((img, i) => (
                  <div
                    key={i}
                    className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50"
                  >
                    <img
                      src={img}
                      alt={`Product preview ${i + 1}`}
                      className="h-full w-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      aria-label={`Remove image ${i + 1}`}
                      className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-black/65 text-white hover:bg-red-600"
                    >
                      <X size={12} />
                    </button>

                    {i === 0 ? (
                      <span className="absolute inset-x-0 bottom-0 bg-black/60 py-0.5 text-center text-[9px] font-bold tracking-wide text-white">
                        MAIN
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => makeMain(i)}
                        className="absolute inset-x-0 bottom-0 bg-black/60 py-0.5 text-center text-[9px] font-bold tracking-wide text-white opacity-0 transition group-hover:opacity-100 focus:opacity-100"
                      >
                        SET MAIN
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ---------- Product name ---------- */}

          <div>
            <label
              className="mb-1.5 block text-sm font-semibold"
              htmlFor="pn"
            >
              Product name
            </label>

            <input
              id="pn"
              required
              value={f.name}
              onChange={set("name")}
              className={inp}
            />
          </div>

          {/* ---------- Category + Brand ---------- */}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="pc"
              >
                Category
              </label>

              <select
                id="pc"
                value={f.category}
                onChange={set("category")}
                className={inp}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="pb"
              >
                Brand
              </label>

              <select
                id="pb"
                value={f.brand}
                onChange={set("brand")}
                className={inp}
              >
                <option value="">No brand</option>

                {BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ---------- SKU + Product Type ---------- */}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="sku"
              >
                SKU
              </label>

              <input
                id="sku"
                type="text"
                value={f.sku}
                onChange={set("sku")}
                placeholder="Enter product SKU"
                className={inp}
              />
            </div>

            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="productType"
              >
                Product Type
              </label>

              <select
                id="productType"
                value={f.productType}
                onChange={set("productType")}
                className={inp}
              >
                {PRODUCT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ---------- Availability ---------- */}

          <div>
            <label
              className="mb-1.5 block text-sm font-semibold"
              htmlFor="availability"
            >
              Availability
            </label>

            <select
              id="availability"
              value={f.availability}
              onChange={set("availability")}
              className={inp}
            >
              {AVAILABILITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* ---------- Price + GST + Stock ---------- */}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="pp"
              >
                Price (₹){" "}
                <span className="font-normal text-slate-500">
                  excl. GST
                </span>
              </label>

              <input
                id="pp"
                type="number"
                min="0"
                required
                value={f.price}
                onChange={set("price")}
                className={inp}
              />
            </div>

            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="pg"
              >
                GST (%)
              </label>

              <select
                id="pg"
                value={f.gst}
                onChange={set("gst")}
                className={inp}
              >
                {GST_RATES.map((r) => (
                  <option key={r} value={r}>
                    {r}%
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="ps"
              >
                Stock
              </label>

              <input
                id="ps"
                type="number"
                min="0"
                required
                value={f.stock}
                onChange={set("stock")}
                className={inp}
              />
            </div>
          </div>

          {price > 0 && (
            <p className="-mt-1 rounded-lg bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
              Price with GST ({gst}%):{" "}
              <b className="text-slate-900">
                {inr(priceWithGst)}
              </b>
            </p>
          )}

          {/* ---------- Description ---------- */}

          <div>
            <label
              className="mb-1.5 block text-sm font-semibold"
              htmlFor="pd"
            >
              Description
            </label>

            <textarea
              id="pd"
              rows={4}
              required
              value={f.description}
              onChange={set("description")}
              className={inp}
            />
          </div>

          {/* ---------- Specifications & Features ---------- */}

          <div className="rounded-xl border border-slate-200 p-4">
            <h3 className="mb-3 border-b border-slate-200 pb-2 text-sm font-bold">
              Specifications &amp; Features
            </h3>

            <div className="space-y-3">
              {f.specs.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    value={s.label}
                    onChange={setSpec(i, "label")}
                    placeholder="Feature (e.g. Shell Material)"
                    aria-label={`Feature name ${i + 1}`}
                    className={inp}
                  />

                  <input
                    value={s.value}
                    onChange={setSpec(i, "value")}
                    placeholder="Value (e.g. 100% HDPE)"
                    aria-label={`Feature value ${i + 1}`}
                    className={inp}
                  />

                  <button
                    type="button"
                    onClick={() => removeSpec(i)}
                    disabled={
                      f.specs.length === 1 &&
                      !s.label &&
                      !s.value
                    }
                    aria-label={`Remove feature ${i + 1}`}
                    className="shrink-0 rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addSpec}
              aria-label="Add feature"
              className="mt-3 grid h-9 w-9 place-items-center rounded-full border-2 transition hover:bg-[#C9A04A]/10"
              style={{
                borderColor: BRASS,
                color: BRASS,
              }}
            >
              <Plus size={18} />
            </button>
          </div>
        </div>

        {/* ---------- Modal buttons ---------- */}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            className="rounded-lg px-5 py-2.5 text-sm font-bold"
            style={{
              background: BRASS,
              color: INK,
            }}
          >
            {initial.id ? "Save changes" : "Add product"}
          </button>
        </div>
      </form>
    </div>
  );
}

function ProductsContent() {
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  // ---------- Search products ----------

  const list = products.filter((p) =>
    [
      p.name,
      p.sku,
      p.productType,
      p.availability,
      p.category,
      p.brand || "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  // ---------- Save product ----------

  const save = (p) => {
    setProducts((all) =>
      p.id
        ? all.map((x) => (x.id === p.id ? p : x))
        : [{ ...p, id: Date.now() }, ...all]
    );

    setModal(null);
  };

  // ---------- Delete product ----------

  const remove = (id) => {
    setProducts((all) =>
      all.filter((p) => p.id !== id)
    );

    setConfirmId(null);
  };

  return (
    <div className="mx-auto max-w-auto">
      {/* ---------- Search + Add button ---------- */}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            size={16}
            className="absolute left-3.5 top-3 text-slate-400"
          />

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className={inp + " pl-10"}
          />
        </div>

        <button
          onClick={() => setModal(EMPTY)}
          className="flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold sm:ml-auto"
          style={{
            background: INK,
            color: "#fff",
          }}
        >
          <Plus size={16} color={BRASS} />
          Add product
        </button>
      </div>

      {/* ---------- Products table ---------- */}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
              <tr>
                <th className="px-5 py-3">Product</th>
                <th className="px-5 py-3">SKU</th>
                <th className="px-5 py-3">Category / Brand</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Availability</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {list.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-slate-50/60"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100 text-slate-400">
                        {p.image ? (
                          <img
                            src={p.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Package size={18} />
                        )}
                      </span>

                      <div className="min-w-0">
                        <p className="font-semibold">
                          {p.name}
                        </p>

                        <p className="line-clamp-1 max-w-xs text-xs text-slate-500">
                          {p.description}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {p.productType}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-700">
                      {p.sku || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-3.5">
                    <p className="text-slate-600">
                      {p.category}
                    </p>

                    {p.brand && (
                      <p className="text-xs text-slate-500">
                        {p.brand}
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-3.5">
                    <p className="font-semibold">
                      {inr(p.price)}
                    </p>

                    <p className="text-xs text-slate-500">
                      + {p.gst ?? 0}% GST
                    </p>
                  </td>

                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {p.availability || "Not specified"}
                    </span>
                  </td>

                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1">
                      {confirmId === p.id ? (
                        <>
                          <button
                            onClick={() => remove(p.id)}
                            className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white"
                          >
                            Delete
                          </button>

                          <button
                            onClick={() => setConfirmId(null)}
                            className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => setModal(p)}
                            aria-label={`Edit ${p.name}`}
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => setConfirmId(p.id)}
                            aria-label={`Delete ${p.name}`}
                            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {list.length === 0 && (
          <p className="p-10 text-center text-sm text-slate-500">
            No products found.
          </p>
        )}
      </div>

      {/* ---------- Product modal ---------- */}

      {modal && (
        <ProductModal
          initial={modal}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

export default function AdminProducts() {
  return (
    <div
      className="flex min-h-screen bg-[#F6F4EF] text-slate-900"
      style={{ fontFamily: FONT }}
    >
      <Sidebar />

      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
          <ProductsContent />
        </div>
      </div>
    </div>
  );
}
