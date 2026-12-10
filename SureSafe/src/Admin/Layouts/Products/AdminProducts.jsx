
import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  Package,
} from "lucide-react";
import Sidebar from "../../Components/Sidebar/Sidebar";

import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllCategories,
  getAllBrands,
} from "../../../Api/adminApi";

const BRASS = "#C9A04A";
const INK = "#0D141B";
const FONT =
  "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

const inr = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

const MIN_IMAGES = 3;
const MAX_IMAGES = 3;
const MAX_IMAGE_MB = 5;

const GST_RATES = [0, 5, 18];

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

const EMPTY_SPEC = { label: "", value: "" };

const EMPTY = {
  id: null,
  name: "",
  category: "",
  brand: "",
  price: "",
  gst: 18,
  stock: 0,
  description: "",
  image: "",
  images: [],
  specs: [{ ...EMPTY_SPEC }],
  sku: "",
  productType: "",
  availability: "",
  featured: false,
};

const mapProduct = (p) => ({
  id: p._id,
  name: p.label,
  category: p.category?._id || p.category || "",
  categoryName: p.category?.name || "",
  brand: p.brand?._id || p.brand || "",
  brandName: p.brand?.name || "",
  price: p.priceWithoutGst,
  gst: p.gstPercentage,
  stock: p.stock ?? 0,
  description: p.description || "",
  image: p.images?.[0] || "",
  images: p.images || [],
  specs: (p.specifications || []).map((s) => ({
    label: s.key,
    value: s.value,
  })),
  sku: p.sku || "",
  availability: p.availability || "",
  productTypes: p.productTypes || [],
  productType: p.productTypes?.[0] || "",
  featured: p.featured ?? false,
});

const inp =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

const inpErr =
  "w-full rounded-lg border border-red-400 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100";

const toImages = (p) =>
  (p.images?.length ? p.images : p.image ? [p.image] : []).slice(
    0,
    MAX_IMAGES
  );

/* ---------------- Validation ---------------- */

const SKU_RE = /^[A-Za-z0-9][A-Za-z0-9\-_/]{2,29}$/;

function validate(f) {
  const e = {};

  if (f.images.length < MIN_IMAGES) {
    e.images = `Add exactly ${MIN_IMAGES} product images (${f.images.length} of ${MIN_IMAGES} added).`;
  }

  const name = f.name.trim();

  if (!name) e.name = "Product name is required.";
  else if (name.length < 3)
    e.name = "Product name must be at least 3 characters.";
  else if (name.length > 120)
    e.name = "Product name must be 120 characters or less.";

  if (!f.category) e.category = "Select a category.";
  if (!f.brand) e.brand = "Select a brand.";

  const sku = f.sku.trim();

  if (!sku) e.sku = "SKU is required.";
  else if (!SKU_RE.test(sku))
    e.sku = "Use 3 to 30 letters, numbers, - _ or / (no spaces).";

  if (!PRODUCT_TYPES.includes(f.productType))
    e.productType = "Select a product type.";

  if (!AVAILABILITY_OPTIONS.includes(f.availability))
    e.availability = "Select availability.";

  const price = String(f.price).trim();

  if (price === "") e.price = "Price is required.";
  else if (!/^\d+(\.\d{1,2})?$/.test(price))
    e.price = "Enter a valid price (up to 2 decimals).";
  else if (Number(price) <= 0)
    e.price = "Price must be greater than 0.";
  else if (Number(price) > 10000000)
    e.price = "Price is too high.";

  if (!GST_RATES.includes(Number(f.gst)))
    e.gst = "Select a GST rate.";

  const stock = String(f.stock).trim();

  if (stock === "") e.stock = "Stock is required.";
  else if (!/^\d+$/.test(stock))
    e.stock = "Stock must be a whole number (0 or more).";
  else if (Number(stock) > 1000000)
    e.stock = "Stock is too high.";

  const desc = f.description.trim();

  if (!desc) e.description = "Description is required.";
  else if (desc.length < 10)
    e.description = "Description must be at least 10 characters.";
  else if (desc.length > 1000)
    e.description = "Description must be 1000 characters or less.";

  const rows = {};
  let complete = 0;

  f.specs.forEach((s, i) => {
    const l = s.label.trim();
    const v = s.value.trim();

    if (l && v) {
      complete += 1;

      if (l.length > 60)
        rows[i] = { ...rows[i], label: "Max 60 characters." };

      if (v.length > 120)
        rows[i] = { ...rows[i], value: "Max 120 characters." };
    } else if (l || v) {
      rows[i] = l
        ? { value: "Enter a value." }
        : { label: "Enter a feature name." };
    }
  });

  if (Object.keys(rows).length) e.specRows = rows;
  else if (complete === 0)
    e.specs = "Add at least one specification.";

  return e;
}

const FIELD_ORDER = [
  "images",
  "name",
  "category",
  "brand",
  "sku",
  "productType",
  "availability",
  "price",
  "gst",
  "stock",
  "description",
  "specRows",
  "specs",
];

const FIELD_IDS = {
  images: "images-field",
  name: "pn",
  category: "pc",
  brand: "pb",
  sku: "sku",
  productType: "productType",
  availability: "availability",
  price: "pp",
  gst: "pg",
  stock: "ps",
  description: "pd",
  specs: "spec-0-label",
};

const blockBadKeys = (e) => {
  if (["e", "E", "+", "-"].includes(e.key))
    e.preventDefault();
};

/* ---------------- Product Modal ---------------- */

function ProductModal({
  initial,
  onSave,
  onClose,
  categories,
  brands,
}) {
  const [f, setF] = useState({
    ...initial,
    sku: initial.sku ?? "",
    productType:
      initial.productType ??
      initial.productTypes?.[0] ??
      "",
    availability: initial.availability ?? "",
    brand: initial.brand ?? "",
    gst: initial.gst ?? 18,
    featured: initial.featured ?? false,
    images: toImages(initial),
    specs: initial.specs?.length
      ? initial.specs
      : [{ ...EMPTY_SPEC }],
  });

  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [imgMsg, setImgMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (k) => (e) =>
    setF((prev) => ({
      ...prev,
      [k]: e.target.value,
    }));

  const errs = validate(f);

  const touch = (k) => () =>
    setTouched((t) =>
      t[k] ? t : { ...t, [k]: true }
    );

  const shown = (k) =>
    submitted || touched[k] ? errs[k] : undefined;

  const fp = (k) => ({
    className: shown(k) ? inpErr : inp,
    "aria-invalid": !!shown(k),
    "aria-describedby": shown(k)
      ? `${k}-err`
      : undefined,
    onBlur: touch(k),
  });

  const msg = (k) =>
    shown(k) ? (
      <p
        id={`${k}-err`}
        role="alert"
        className="mt-1 text-xs font-medium text-red-600"
      >
        {errs[k]}
      </p>
    ) : null;

  const req = <span className="text-red-500"> *</span>;

  /* ---------- Images ---------- */

  const pickImages = (e) => {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";
    setImgMsg("");

    const room = MAX_IMAGES - f.images.length;
    const problems = [];
    const ok = [];

    picked.forEach((file) => {
      if (!file.type.startsWith("image/"))
        problems.push(`${file.name} is not an image.`);
      else if (file.size > MAX_IMAGE_MB * 1024 * 1024)
        problems.push(
          `${file.name} is larger than ${MAX_IMAGE_MB} MB.`
        );
      else ok.push(file);
    });

    if (ok.length > room)
      problems.push(
        `Only ${MAX_IMAGES} images are allowed. Extra files were skipped.`
      );

    if (problems.length)
      setImgMsg(problems.join(" "));

    ok.slice(0, room).forEach((file) => {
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

  /* ---------- Specifications ---------- */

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

  /* ---------- Price calculation ---------- */

  const price = Number(f.price) || 0;
  const gst = Number(f.gst) || 0;

  const priceWithGst = Math.round(
    price * (1 + gst / 100)
  );

  /* ---------- Submit ---------- */

  const focusFirstError = () => {
    const key = FIELD_ORDER.find((k) => errs[k]);

    if (!key) return;

    let id = FIELD_IDS[key];

    if (key === "specRows") {
      const i = Object.keys(errs.specRows)[0];

      id = `spec-${i}-${
        errs.specRows[i].label ? "label" : "value"
      }`;
    }

    const el = document.getElementById(id);

    el?.scrollIntoView({
      block: "center",
      behavior: "smooth",
    });

    el?.focus?.({ preventScroll: true });
  };

  const submit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (Object.keys(errs).length > 0) {
      focusFirstError();
      return;
    }

    const specs = f.specs.filter(
      (s) => s.label.trim() && s.value.trim()
    );

    const images = f.images;

    setSaving(true);

    try {
      await onSave({
        ...f,
        name: f.name.trim(),
        sku: f.sku.trim().toUpperCase(),
        description: f.description.trim(),
        specs: specs.map((s) => ({
          label: s.label.trim(),
          value: s.value.trim(),
        })),
        images,
        image: images[0] || "",
        price: Number(f.price),
        gst: Number(f.gst),
        stock: Number(f.stock),
        productTypes: [f.productType],
        featured: Boolean(f.featured),
      });
    } finally {
      setSaving(false);
    }
  };

  const imagesError = shown("images") || imgMsg;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4"
      onClick={onClose}
    >
      <form
        noValidate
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
          {/* Product images */}

          <div
            id="images-field"
            tabIndex={-1}
            className="outline-none"
          >
            <p className="mb-1.5 text-sm font-semibold">
              Product images{req}{" "}
              <span className="font-normal text-slate-500">
                (exactly {MAX_IMAGES} images, max {MAX_IMAGE_MB} MB each)
              </span>
            </p>

            <label
              className={`flex items-center gap-4 rounded-lg border border-dashed p-3 ${
                f.images.length >= MAX_IMAGES
                  ? "cursor-not-allowed border-slate-200 bg-slate-50 opacity-60"
                  : imagesError
                  ? "cursor-pointer border-red-400 hover:border-red-500"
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

            {imagesError && (
              <p
                role="alert"
                className="mt-1 text-xs font-medium text-red-600"
              >
                {imagesError}
              </p>
            )}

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

          {/* Product name */}

          <div>
            <label
              className="mb-1.5 block text-sm font-semibold"
              htmlFor="pn"
            >
              Product name{req}
            </label>

            <input
              id="pn"
              maxLength={120}
              value={f.name}
              onChange={set("name")}
              {...fp("name")}
            />

            {msg("name")}
          </div>

          {/* Category + Brand */}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="pc"
              >
                Category{req}
              </label>

              <select
                id="pc"
                value={f.category}
                onChange={set("category")}
                {...fp("category")}
              >
                <option value="">Select category</option>

                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>

              {msg("category")}
            </div>

            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="pb"
              >
                Brand{req}
              </label>

              <select
                id="pb"
                value={f.brand}
                onChange={set("brand")}
                {...fp("brand")}
              >
                <option value="">Select brand</option>

                {brands.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name}
                  </option>
                ))}
              </select>

              {msg("brand")}
            </div>
          </div>

          {/* SKU + Product Type */}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="sku"
              >
                SKU{req}
              </label>

              <input
                id="sku"
                type="text"
                maxLength={30}
                value={f.sku}
                onChange={set("sku")}
                placeholder="e.g. SS-HELMET-01"
                {...fp("sku")}
              />

              {msg("sku")}
            </div>

            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="productType"
              >
                Product Type{req}
              </label>

              <select
                id="productType"
                value={f.productType}
                onChange={set("productType")}
                {...fp("productType")}
              >
                <option value="">Select product type</option>

                {PRODUCT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              {msg("productType")}
            </div>
          </div>

          {/* Availability */}

          <div>
            <label
              className="mb-1.5 block text-sm font-semibold"
              htmlFor="availability"
            >
              Availability{req}
            </label>

            <select
              id="availability"
              value={f.availability}
              onChange={set("availability")}
              {...fp("availability")}
            >
              <option value="">Select availability</option>

              {AVAILABILITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            {msg("availability")}
          </div>

          {/* Featured Product */}

          <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Featured Product
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Display this product in the featured products section.
              </p>
            </div>

            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={Boolean(f.featured)}
                onChange={(e) =>
                  setF((prev) => ({
                    ...prev,
                    featured: e.target.checked,
                  }))
                }
                className="h-5 w-5 cursor-pointer accent-[#C9A04A]"
              />

              <span className="text-sm font-medium text-slate-700">
                {f.featured ? "Yes" : "No"}
              </span>
            </label>
          </div>

          {/* Price + GST + Stock */}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="pp"
              >
                Price (₹){req}{" "}
                <span className="font-normal text-slate-500">
                  excl. GST
                </span>
              </label>

              <input
                id="pp"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                value={f.price}
                onChange={set("price")}
                onKeyDown={blockBadKeys}
                {...fp("price")}
              />

              {msg("price")}
            </div>

            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="pg"
              >
                GST (%){req}
              </label>

              <select
                id="pg"
                value={f.gst}
                onChange={set("gst")}
                {...fp("gst")}
              >
                {GST_RATES.map((r) => (
                  <option key={r} value={r}>
                    {r}%
                  </option>
                ))}
              </select>

              {msg("gst")}
            </div>

            <div>
              <label
                className="mb-1.5 block text-sm font-semibold"
                htmlFor="ps"
              >
                Stock{req}
              </label>

              <input
                id="ps"
                type="number"
                min="0"
                step="1"
                inputMode="numeric"
                value={f.stock}
                onChange={set("stock")}
                onKeyDown={blockBadKeys}
                {...fp("stock")}
              />

              {msg("stock")}
            </div>
          </div>

          {price > 0 && !errs.price && (
            <p className="-mt-1 rounded-lg bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
              Price with GST ({gst}%):{" "}
              <b className="text-slate-900">
                {inr(priceWithGst)}
              </b>
            </p>
          )}

          {/* Description */}

          <div>
            <label
              className="mb-1.5 block text-sm font-semibold"
              htmlFor="pd"
            >
              Description{req}
            </label>

            <textarea
              id="pd"
              rows={4}
              maxLength={1000}
              value={f.description}
              onChange={set("description")}
              {...fp("description")}
            />

            <div className="flex justify-between gap-3">
              <div>{msg("description")}</div>

              <p className="mt-1 shrink-0 text-xs text-slate-400">
                {f.description.length}/1000
              </p>
            </div>
          </div>

          {/* Specifications */}

          <div
            className={`rounded-xl border p-4 ${
              shown("specs")
                ? "border-red-400"
                : "border-slate-200"
            }`}
          >
            <h3 className="mb-3 border-b border-slate-200 pb-2 text-sm font-bold">
              Specifications &amp; Features{req}
            </h3>

            <div className="space-y-3">
              {f.specs.map((s, i) => {
                const rowErr =
                  submitted || touched.specRows
                    ? errs.specRows?.[i]
                    : undefined;

                return (
                  <div key={i}>
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <input
                          id={`spec-${i}-label`}
                          value={s.label}
                          onChange={setSpec(i, "label")}
                          onBlur={touch("specRows")}
                          placeholder="Feature (e.g. Shell Material)"
                          aria-label={`Feature name ${i + 1}`}
                          aria-invalid={!!rowErr?.label}
                          className={rowErr?.label ? inpErr : inp}
                        />

                        {rowErr?.label && (
                          <p
                            role="alert"
                            className="mt-1 text-xs font-medium text-red-600"
                          >
                            {rowErr.label}
                          </p>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <input
                          id={`spec-${i}-value`}
                          value={s.value}
                          onChange={setSpec(i, "value")}
                          onBlur={touch("specRows")}
                          placeholder="Value (e.g. 100% HDPE)"
                          aria-label={`Feature value ${i + 1}`}
                          aria-invalid={!!rowErr?.value}
                          className={rowErr?.value ? inpErr : inp}
                        />

                        {rowErr?.value && (
                          <p
                            role="alert"
                            className="mt-1 text-xs font-medium text-red-600"
                          >
                            {rowErr.value}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeSpec(i)}
                        disabled={
                          f.specs.length === 1 &&
                          !s.label &&
                          !s.value
                        }
                        aria-label={`Remove feature ${i + 1}`}
                        className="mt-0.5 shrink-0 rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {msg("specs")}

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

        {/* Form summary + buttons */}

        {submitted && Object.keys(errs).length > 0 && (
          <p
            role="alert"
            className="mt-5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700"
          >
            Please fix the highlighted fields before saving.
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            disabled={saving}
            className="rounded-lg px-5 py-2.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
            style={{
              background: BRASS,
              color: INK,
            }}
          >
            {saving
              ? "Saving..."
              : initial.id
              ? "Save changes"
              : "Add product"}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- Products Content ---------------- */

function ProductsContent() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const loadData = async () => {
    try {
      const [
        productsData,
        categoriesData,
        brandsData,
      ] = await Promise.all([
        getAllProducts(),
        getAllCategories(),
        getAllBrands(),
      ]);

      setProducts(productsData.map(mapProduct));
      setCategories(categoriesData);
      setBrands(brandsData);
    } catch (error) {
      console.error("Loading products failed:", error);

      alert(
        error.response?.data?.message ||
          "Failed to load products"
      );
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const list = products.filter((p) =>
    (
      p.name +
      (p.categoryName || "") +
      (p.brandName || "")
    )
      .toLowerCase()
      .includes(q.toLowerCase())
  );

  /* ---------- Save product API ---------- */

  const save = async (p) => {
    try {
      const payload = {
        label: p.name.trim(),
        category: p.category,
        brand: p.brand || null,
        description: p.description,
        priceWithoutGst: Number(p.price),
        gstPercentage: Number(p.gst),
        stock: Number(p.stock),
        inStock: Number(p.stock) > 0,
        sku: p.sku,
        availability: p.availability,
        productTypes: p.productTypes || [],
        featured: Boolean(p.featured),
        isNumbers: [],
        specifications: p.specs.map((s) => ({
          key: s.label,
          value: s.value,
        })),
        images: p.images,
      };

      if (p.id) {
        await updateProduct(p.id, payload);
      } else {
        await createProduct(payload);
      }

      await loadData();
      setModal(null);
    } catch (error) {
      console.error("Save product failed:", error);

      alert(
        error.response?.data?.message ||
          "Failed to save product"
      );
    }
  };

  /* ---------- Delete product API ---------- */

  const remove = async (id) => {
    try {
      await deleteProduct(id);

      setProducts((all) =>
        all.filter((p) => p.id !== id)
      );

      setConfirmId(null);
    } catch (error) {
      console.error("Delete product failed:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete product"
      );
    }
  };

  return (
    <div className="mx-auto max-w-auto">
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
          onClick={() => setModal({ ...EMPTY })}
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

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
              <tr>
                <th className="px-5 py-3">Product</th>
                <th className="px-5 py-3">Category / Brand</th>
                <th className="px-4 sm:px-5 py-3">Price</th>
                <th className="px-5 py-3">Stock</th>
                <th className="px-3 sm:px-5 py-3">Featured</th>
                <th className="px-3 sm:px-5 py-3 text-right">Actions</th>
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
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-3.5">
                    <p className="text-slate-600">
                      {p.categoryName}
                    </p>

                    {p.brandName && (
                      <p className="text-xs text-slate-500">
                        {p.brandName}
                      </p>
                    )}
                  </td>

                  <td className="px-4 sm:px-5 py-3.5">
                    <p className="font-semibold">
                      {inr(p.price)}
                    </p>

                    <p className="text-xs text-slate-500">
                      + {p.gst ?? 0}% GST
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5">
  {p.stock > 0 ? (
    <span className="whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-200">
      {p.stock} in stock
    </span>
  ) : (
    <span className="whitespace-nowrap rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800 ring-1 ring-inset ring-red-200">
      Out of stock
    </span>
  )}
</td>

                  <td className="px-3 sm:px-5 py-3.5">
                    {p.featured ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-inset ring-amber-200">
                        Yes
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">
                        No
                      </span>
                    )}
                  </td>

                  <td className="px-3 sm:px-5 py-3.5">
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

      {modal && (
        <ProductModal
          initial={modal}
          categories={categories}
          brands={brands}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

/* ---------------- Main Admin Products ---------------- */

export default function AdminProducts() {
  return (
    <div
      className="flex min-h-screen bg-[#F6F4EF] text-slate-900"
      style={{ fontFamily: FONT }}
    >
      <Sidebar />

      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
          <div className="mb-5">
            <h1 className="text-2xl font-bold tracking-tight">Products</h1>
            <p className="mt-1 text-sm text-slate-500">
              Add, edit and manage the products in your catalogue.
            </p>
          </div>

          <ProductsContent />
        </div>
      </div>
    </div>
  );
}
