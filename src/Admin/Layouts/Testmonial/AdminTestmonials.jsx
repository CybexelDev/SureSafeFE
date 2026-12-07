import { useState } from "react";
import { Plus, Search, Pencil, Trash2, X, Star, ImagePlus, Quote } from "lucide-react";
import Sidebar from "../../Components/Sidebar/Sidebar";

const BRASS = "#C9A04A";
const INK = "#0D141B";
const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const inp = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

/* ------------------------------------------------------------------
   Dummy data. When the API is connected, replace with:
     GET    /testimonials            (list)
     POST   /testimonials            (add)
     PUT    /testimonials/:id        (edit, publish / hide)
     DELETE /testimonials/:id        (delete)
   The public website should only show items where `published` is true.
------------------------------------------------------------------ */
const SEED = [
  { id: 1, name: "Arun Menon", role: "Owner, Menon Constructions", rating: 5, message: "The Vault Pro fire safe was delivered and installed within two days. Excellent build quality and the team explained everything clearly.", image: "", published: true },
  { id: 2, name: "Fathima Nazer", role: "Director, Nazer Jewellers", rating: 5, message: "We fitted biometric lockers in all three of our showrooms. Reliable, and the after-sales support has been very responsive.", image: "", published: true },
  { id: 3, name: "Rajesh Pillai", role: "Procurement Head, Pillai Retail Group", rating: 4, message: "Good bulk pricing and a proper GST invoice with the quotation. Delivery to our outlets took slightly longer than planned.", image: "", published: true },
  { id: 4, name: "Meera Nair", role: "Interior Designer", rating: 5, message: "The concealed wall safe blends perfectly into our client projects. Highly recommended for homes.", image: "", published: false },
];

const EMPTY = { name: "", role: "", rating: 5, message: "", image: "", published: true };

function Stars({ value, size = 14 }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} className={n <= value ? "fill-[#C9A04A] text-[#C9A04A]" : "text-slate-300"} />
      ))}
    </span>
  );
}

function Avatar({ t, size = "h-11 w-11" }) {
  return (
    <span className={`grid ${size} shrink-0 place-items-center overflow-hidden rounded-full bg-slate-100 text-sm font-bold text-slate-600`}>
      {t.image ? <img src={t.image} alt="" className="h-full w-full object-cover" /> : t.name?.[0]?.toUpperCase() || "?"}
    </span>
  );
}

function TestimonialModal({ initial, onSave, onClose }) {
  const [f, setF] = useState(initial);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const pick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = () => setF((p) => ({ ...p, image: r.result }));
    r.readAsDataURL(file);
    e.target.value = "";
  };

  const submit = (e) => {
    e.preventDefault();
    onSave({ ...f, name: f.name.trim(), role: f.role.trim(), message: f.message.trim() });
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4" onClick={onClose}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">{initial.id ? "Edit testimonial" : "Add testimonial"}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"><X size={18} /></button>
        </div>

        <div className="space-y-4">
          {/* Customer photo (optional) */}
          <div className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-3">
            <label className="flex flex-1 cursor-pointer items-center gap-4 hover:opacity-90">
              <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-slate-100 text-slate-400">
                {f.image ? <img src={f.image} alt="" className="h-full w-full object-cover" /> : <ImagePlus size={22} />}
              </span>
              <span className="text-sm"><b className="font-semibold">Customer photo</b> <span className="text-slate-400">(optional)</span><br /><span className="text-slate-500">Click to upload (JPG or PNG)</span></span>
              <input type="file" accept="image/*" onChange={pick} className="hidden" />
            </label>
            {f.image && (
              <button type="button" onClick={() => setF({ ...f, image: "" })} className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100">Remove</button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold" htmlFor="tn">Customer name</label>
              <input id="tn" required value={f.name} onChange={set("name")} className={inp} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold" htmlFor="tr">Role,Company</label>
              <input id="tr" required value={f.role} onChange={set("role")} placeholder="e.g. Owner, Nazer Jewellers" className={inp} />
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-sm font-semibold">Rating</p>
            <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={f.rating === n}
                  aria-label={`${n} star${n > 1 ? "s" : ""}`}
                  onClick={() => setF({ ...f, rating: n })}
                  className="rounded p-0.5"
                >
                  <Star size={26} className={n <= f.rating ? "fill-[#C9A04A] text-[#C9A04A]" : "text-slate-300 hover:text-[#C9A04A]/60"} />
                </button>
              ))}
              <span className="ml-2 text-sm text-slate-500">{f.rating} / 5</span>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold" htmlFor="tm">Testimonial</label>
            <textarea id="tm" rows={5} required value={f.message} onChange={set("message")} className={inp} />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-slate-50 px-3.5 py-3 text-sm">
            <input type="checkbox" checked={f.published} onChange={(e) => setF({ ...f, published: e.target.checked })} className="h-4 w-4 rounded accent-[#C9A04A]" />
            <span><b className="font-semibold">Show on website</b><br /><span className="text-slate-500">Untick to keep it saved but hidden from visitors.</span></span>
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Cancel</button>
          <button className="rounded-lg px-5 py-2.5 text-sm font-bold" style={{ background: BRASS, color: INK }}>{initial.id ? "Save changes" : "Add testimonial"}</button>
        </div>
      </form>
    </div>
  );
}

const TABS = ["all", "published", "hidden"];

function TestimonialsContent() {
  // TODO (API): load with useEffect + GET /testimonials (add loading/error states)
  const [items, setItems] = useState(SEED);
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null); // null | testimonial object
  const [confirmId, setConfirmId] = useState(null);

  const count = (t) => (t === "all" ? items.length : items.filter((x) => (t === "published" ? x.published : !x.published)).length);
  const list = items
    .filter((x) => tab === "all" || (tab === "published" ? x.published : !x.published))
    .filter((x) => (x.name + x.role + x.message).toLowerCase().includes(q.toLowerCase()));

  const save = (t) => {
    setItems((all) => (t.id ? all.map((x) => (x.id === t.id ? t : x)) : [{ ...t, id: Date.now() }, ...all]));
    setModal(null);
  };
  const remove = (id) => { setItems((all) => all.filter((x) => x.id !== id)); setConfirmId(null); };
  const togglePublish = (id) => setItems((all) => all.map((x) => (x.id === id ? { ...x, published: !x.published } : x)));

  return (
    <div className="mx-auto max-w-auto">
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white p-1">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-semibold capitalize transition ${tab === t ? "bg-[#0D141B] text-white" : "text-slate-600 hover:bg-slate-100"}`}>
              {t} <span className={tab === t ? "text-[#C9A04A]" : "text-slate-400"}>{count(t)}</span>
            </button>
          ))}
        </div>
        <div className="relative lg:ml-auto lg:w-72">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search testimonials" aria-label="Search testimonials" className={inp + " pl-10"} />
        </div>
        <button onClick={() => setModal(EMPTY)} className="flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold" style={{ background: INK, color: "#fff" }}>
          <Plus size={16} color={BRASS} /> Add testimonial
        </button>
      </div>

      {list.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">No testimonials found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((t) => (
            <article key={t.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <Avatar t={t} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{t.name}</p>
                  <p className="truncate text-xs text-slate-500">{t.role}</p>
                </div>
                <Quote size={22} className="shrink-0 text-[#C9A04A]/40" />
              </div>
              <div className="mt-3"><Stars value={t.rating} /></div>
              <p className="mt-2 line-clamp-4 flex-1 text-sm leading-6 text-slate-600">{t.message}</p>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <button
                  onClick={() => togglePublish(t.id)}
                  role="switch"
                  aria-checked={t.published}
                  aria-label={t.published ? "Hide from website" : "Show on website"}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-600"
                >
                  <span className={`relative h-5 w-9 rounded-full transition ${t.published ? "bg-emerald-500" : "bg-slate-300"}`}>
                    <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${t.published ? "left-[1.125rem]" : "left-0.5"}`} />
                  </span>
                  {t.published ? "Published" : "Hidden"}
                </button>

                <div className="flex items-center gap-1">
                  {confirmId === t.id ? (
                    <>
                      <button onClick={() => remove(t.id)} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white">Delete</button>
                      <button onClick={() => setConfirmId(null)} className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => setModal(t)} aria-label={`Edit ${t.name}`} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"><Pencil size={16} /></button>
                      <button onClick={() => setConfirmId(t.id)} aria-label={`Delete ${t.name}`} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {modal && <TestimonialModal initial={modal} onSave={save} onClose={() => setModal(null)} />}
    </div>
  );
}

export default function AdminTestimonials() {
  return (
    <div className="flex min-h-screen bg-[#F6F4EF] text-slate-900" style={{ fontFamily: FONT }}>
      <Sidebar />
      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
          <TestimonialsContent />
        </div>
      </div>
    </div>
  );
}