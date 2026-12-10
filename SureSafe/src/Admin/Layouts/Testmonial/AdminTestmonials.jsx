import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Star,
  Quote,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar/Sidebar";

import {
  getAllTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "../../../Api/adminApi";

const BRASS = "#C9A04A";
const INK = "#0D141B";
const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

const inp =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

// New testimonials start ticked (published)
const EMPTY = {
  customerName: "",
  designation: "",
  company: "",
  rating: 5,
  review: "",
  isActive: true,
};

const TABS = ["all", "published", "hidden"];

// Published unless it is explicitly false.
// A missing isActive counts as ticked.
const isOn = (x) => x?.isActive !== false;

// --------------------------------------------------
// Stars
// --------------------------------------------------

function Stars({ value, size = 14 }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={
            n <= value
              ? "fill-[#C9A04A] text-[#C9A04A]"
              : "text-slate-300"
          }
        />
      ))}
    </span>
  );
}

// --------------------------------------------------
// Testimonial Modal
// --------------------------------------------------

function TestimonialModal({ initial, onSave, onClose, saving }) {
  const [f, setF] = useState({
    ...EMPTY,
    ...initial,
    isActive: initial?.isActive !== false,
  });

  const set = (key) => (e) =>
    setF((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));

  const submit = (e) => {
    e.preventDefault();

    onSave({
      ...f,
      customerName: f.customerName.trim(),
      designation: f.designation.trim(),
      company: f.company.trim(),
      review: f.review.trim(),
      rating: Number(f.rating),
      isActive: f.isActive !== false,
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
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {initial._id ? "Edit testimonial" : "Add testimonial"}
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
          {/* Customer details */}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold">
                Customer name
              </label>

              <input
                required
                value={f.customerName}
                onChange={set("customerName")}
                className={inp}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold">
                Designation
              </label>

              <input
                required
                value={f.designation}
                onChange={set("designation")}
                className={inp}
                placeholder="e.g. Owner"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold">
                Company
              </label>

              <input
                required
                value={f.company}
                onChange={set("company")}
                className={inp}
                placeholder="e.g. Nazer Jewellers"
              />
            </div>
          </div>

          {/* Rating */}

          <div>
            <p className="mb-1.5 text-sm font-semibold">Rating</p>

            <div
              className="flex items-center gap-1"
              role="radiogroup"
              aria-label="Rating"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={Number(f.rating) === n}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  onClick={() =>
                    setF((prev) => ({
                      ...prev,
                      rating: n,
                    }))
                  }
                  className="rounded p-0.5"
                >
                  <Star
                    size={26}
                    className={
                      n <= Number(f.rating)
                        ? "fill-[#C9A04A] text-[#C9A04A]"
                        : "text-slate-300 hover:text-[#C9A04A]/60"
                    }
                  />
                </button>
              ))}

              <span className="ml-2 text-sm text-slate-500">
                {f.rating} / 5
              </span>
            </div>
          </div>

          {/* Testimonial */}

          <div>
            <label
              className="mb-1.5 block text-sm font-semibold"
              htmlFor="tm"
            >
              Testimonial
            </label>

            <textarea
              id="tm"
              rows={5}
              required
              value={f.review}
              onChange={set("review")}
              className={inp}
            />
          </div>

          {/* Publish checkbox */}

          <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-slate-50 px-3.5 py-3 text-sm">
            <input
              type="checkbox"
              checked={f.isActive}
              onChange={(e) => {
                const checked = e.target.checked;
                setF((prev) => ({ ...prev, isActive: checked }));
              }}
              className="h-4 w-4 rounded accent-[#C9A04A]"
            />

            <span>
              <b className="font-semibold">Show on website</b>
              <span className="block text-slate-500">
                Untick to keep it saved but hidden from visitors.
              </span>
            </span>
          </label>
        </div>

        {/* Buttons */}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg px-5 py-2.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: BRASS, color: INK }}
          >
            {saving
              ? "Saving..."
              : initial._id
                ? "Save changes"
                : "Add testimonial"}
          </button>
        </div>
      </form>
    </div>
  );
}

// --------------------------------------------------
// Testimonials Content
// --------------------------------------------------

function TestimonialsContent() {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load testimonials from backend

  const loadTestimonials = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllTestimonials();

      const data = Array.isArray(response)
        ? response
        : Array.isArray(response?.testimonials)
          ? response.testimonials
          : Array.isArray(response?.data?.testimonials)
            ? response.data.testimonials
            : Array.isArray(response?.data?.data?.testimonials)
              ? response.data.data.testimonials
              : Array.isArray(response?.data)
                ? response.data
                : [];

      setItems(data);
    } catch (err) {
      console.error("Testimonials loading error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load testimonials"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  // Tab counts

  const count = (t) =>
    t === "all"
      ? items.length
      : items.filter((x) =>
          t === "published" ? isOn(x) : !isOn(x)
        ).length;

  // Search and filter

  const list = items
    .filter(
      (x) =>
        tab === "all" ||
        (tab === "published" ? isOn(x) : !isOn(x))
    )
    .filter((x) =>
      `${x.customerName || ""} ${x.designation || ""} ${
        x.company || ""
      } ${x.review || ""}`
        .toLowerCase()
        .includes(q.toLowerCase())
    );

  // Create or update testimonial

  const save = async (t) => {
    try {
      setSaving(true);
      setError("");

      const payload = {
        customerName: t.customerName.trim(),
        designation: t.designation.trim(),
        company: t.company.trim(),
        review: t.review.trim(),
        rating: Number(t.rating),
        isActive: t.isActive !== false,
      };

      console.log("payload:", payload);

      if (t._id) {
        await updateTestimonial(t._id, payload);
      } else {
        await createTestimonial(payload);
      }

      setModal(null);
      await loadTestimonials();
    } catch (err) {
      console.error("Testimonial save error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to save testimonial"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete testimonial

  const remove = async (id) => {
    try {
      setError("");

      await deleteTestimonial(id);

      setConfirmId(null);
      await loadTestimonials();
    } catch (err) {
      console.error("Testimonial delete error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to delete testimonial"
      );
    }
  };

  // Publish / hide testimonial

  const togglePublish = async (t) => {
    try {
      setError("");

      await updateTestimonial(t._id, {
        isActive: !isOn(t),
      });

      await loadTestimonials();
    } catch (err) {
      console.error("Testimonial status update error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to update testimonial status"
      );
    }
  };

  // Edit testimonial

  const editTestimonial = (t) => {
    setModal({
      ...EMPTY,
      ...t,
      rating: Number(t.rating) || 5,
      isActive: isOn(t),
    });
  };

  return (
    <div className="mx-auto max-w-auto">
      {/* Error */}

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Tabs, search and add button */}

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white p-1">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-semibold capitalize transition ${
                tab === t
                  ? "bg-[#0D141B] text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {t}{" "}
              <span
                className={
                  tab === t ? "text-[#C9A04A]" : "text-slate-400"
                }
              >
                {count(t)}
              </span>
            </button>
          ))}
        </div>

        <div className="relative lg:ml-auto lg:w-72">
          <Search
            size={16}
            className="absolute left-3.5 top-3 text-slate-400"
          />

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search testimonials"
            className={inp + " pl-10"}
          />
        </div>

        <button
          onClick={() => setModal({ ...EMPTY })}
          className="flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold"
          style={{ background: INK, color: "#fff" }}
        >
          <Plus size={16} color={BRASS} />
          Add testimonial
        </button>
      </div>

      {/* Loading */}

      {loading ? (
        <p className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Loading testimonials...
        </p>
      ) : list.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No testimonials found.
        </p>
      ) : (
        /* Testimonial cards */

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((t) => (
            <article
              key={t._id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                  {t.customerName?.[0]?.toUpperCase() || "?"}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">
                    {t.customerName}
                  </p>

                  <p className="truncate text-xs text-slate-500">
                    {t.designation}, {t.company}
                  </p>
                </div>

                <Quote
                  size={22}
                  className="shrink-0 text-[#C9A04A]/40"
                />
              </div>

              <div className="mt-3">
                <Stars value={Number(t.rating) || 0} />
              </div>

              <p className="mt-2 line-clamp-4 flex-1 text-sm leading-6 text-slate-600">
                {t.review}
              </p>

              {/* Publish / hide and actions */}

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <button
                  onClick={() => togglePublish(t)}
                  role="switch"
                  aria-checked={isOn(t)}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-600"
                >
                  <span
                    className={`relative h-5 w-9 rounded-full transition ${
                      isOn(t) ? "bg-emerald-500" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                        isOn(t) ? "left-[1.125rem]" : "left-0.5"
                      }`}
                    />
                  </span>

                  {isOn(t) ? "Published" : "Hidden"}
                </button>

                <div className="flex items-center gap-1">
                  {confirmId === t._id ? (
                    <>
                      <button
                        onClick={() => remove(t._id)}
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
                        onClick={() => editTestimonial(t)}
                        aria-label={`Edit ${t.customerName}`}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => setConfirmId(t._id)}
                        aria-label={`Delete ${t.customerName}`}
                        className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal */}

      {modal && (
        <TestimonialModal
          initial={modal}
          onSave={save}
          onClose={() => setModal(null)}
          saving={saving}
        />
      )}
    </div>
  );
}

// --------------------------------------------------
// Admin Testimonials Page
// --------------------------------------------------

export default function AdminTestimonials() {
  return (
    <div
      className="flex min-h-screen bg-[#F6F4EF] text-slate-900"
      style={{ fontFamily: FONT }}
    >
      <Sidebar />

      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
  <div className="mb-5">
    <h1 className="text-2xl font-bold tracking-tight">Testimonials</h1>
    <p className="mt-1 text-sm text-slate-500">
      Manage customer reviews and choose which ones appear on your website.
    </p>
  </div>

  <TestimonialsContent />
</div>
      </div>
    </div>
  );
}