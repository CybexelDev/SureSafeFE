import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone, MapPin, Building2, Trash2, Package, ChevronDown, MessageCircle } from "lucide-react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import {
  getEnquiry, getProduct, updateEnquiryStatus, deleteEnquiry,
  fmtDate, inr, CHANNELS, totalQuantity,
} from "../Enquiries/AdminEnquiries";

// Route of the enquiries list page (used by "Back" and after delete)
const LIST_PATH = "/admin/enquiries";

const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const inp = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

function StatusPill({ s }) {
  const map = {
    new: "bg-amber-50 text-amber-800 ring-amber-200",
    contacted: "bg-sky-50 text-sky-800 ring-sky-200",
    closed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${map[s]}`}>{s}</span>;
}

const ChannelIcon = ({ channel }) =>
  channel === "email" ? <Mail size={14} /> : channel === "whatsapp" ? <MessageCircle size={14} /> : <Phone size={14} />;

function DetailsContent() {
  const { id } = useParams();
  const navigate = useNavigate();
  // TODO (API): load with GET /enquiries/:id (add loading + error states)
  const [enq, setEnq] = useState(() => getEnquiry(id));
  const [confirming, setConfirming] = useState(false);
  const [openSpecs, setOpenSpecs] = useState(null); // productId whose specs are expanded

  const back = () => navigate(LIST_PATH);

  const changeStatus = (status) => {
    updateEnquiryStatus(enq.id, status);
    setEnq({ ...enq, status });
  };
  const remove = () => {
    deleteEnquiry(enq.id);
    back();
  };

  if (!enq) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-sm text-slate-500">This enquiry could not be found.</p>
        <button onClick={back} className="mt-4 rounded-lg bg-[#0D141B] px-4 py-2.5 text-sm font-bold text-white">Back to enquiries</button>
      </div>
    );
  }

  // Join each item with its product
  const items = enq.items.map((it) => ({ ...it, product: getProduct(it.productId) }));
  const withSpecs = items.filter((it) => it.product?.specs?.some((s) => s.label?.trim() && s.value?.trim()));

  return (
    <div className="mx-auto max-w-auto">
      <button onClick={back} className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900">
        <ArrowLeft size={16} /> Back to enquiries
      </button>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Enquiry info */}
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold">{enq.name}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500"><Building2 size={14} />{enq.company}</p>
              <p className="mt-1 text-xs text-slate-400">Received on {fmtDate(enq.date)}</p>
            </div>
            <StatusPill s={enq.status} />
          </div>

          <div className="space-y-2 text-sm">
            <a href={`mailto:${enq.email}`} className="flex items-center gap-2.5 font-medium hover:underline"><Mail size={16} className="text-slate-400" />{enq.email}</a>
            <a href={`tel:${enq.phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 font-medium hover:underline"><Phone size={16} className="text-slate-400" />{enq.phone}</a>
            <p className="flex items-start gap-2.5 font-medium"><MapPin size={16} className="mt-0.5 shrink-0 text-slate-400" />{enq.location}</p>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold text-slate-500">Requirement details &amp; timeline remarks</p>
            <p className="rounded-lg bg-slate-50 p-4 text-sm leading-6">{enq.message || <span className="text-slate-400">No remarks provided.</span>}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-500">Preferred response channel</p>
              <p className="inline-flex items-center gap-2 rounded-full bg-[#3B0764] px-3 py-1.5 text-xs font-semibold text-white">
                <ChannelIcon channel={enq.channel} /> {CHANNELS[enq.channel] || "Not specified"}
              </p>
            </div>
            <div>
              <label htmlFor="st" className="mb-1.5 block text-xs font-semibold text-slate-500">Status</label>
              <select id="st" value={enq.status} onChange={(e) => changeStatus(e.target.value)} className={inp}>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 border-t border-slate-100 pt-5">
            <a href={`mailto:${enq.email}`} className="flex-1 rounded-lg bg-[#0D141B] py-2.5 text-center text-sm font-bold text-white sm:flex-none sm:px-6">Reply by email</a>
            {confirming ? (
              <>
                <button onClick={remove} className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white">Delete</button>
                <button onClick={() => setConfirming(false)} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
              </>
            ) : (
              <button onClick={() => setConfirming(true)} aria-label="Delete enquiry" className="rounded-lg border border-slate-300 p-2.5 text-slate-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600"><Trash2 size={18} /></button>
            )}
          </div>
        </div>

        {/* Enquired products */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6">
          <p className="mb-3 text-xs font-semibold text-slate-500">Enquired products ({items.length})</p>
          <ul className="space-y-3">
            {items.map(({ productId, quantity, unit, product }) => (
              <li key={productId} className="rounded-lg border border-slate-200 p-3">
                <div className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100 text-slate-400">
                    {product?.image ? <img src={product.image} alt="" className="h-full w-full object-cover" /> : <Package size={20} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    {product ? (
                      <>
                        {product.sku && <p className="text-[11px] font-semibold text-slate-400">SKU: {product.sku}</p>}
                        <p className="text-sm font-bold leading-snug">{product.name}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{product.category} · {inr(product.price)}</p>
                      </>
                    ) : (
                      <p className="text-sm text-slate-500">Deleted product</p>
                    )}
                  </div>
                </div>
                <p className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                  Quantity <span className="rounded-md bg-[#3B0764]/10 px-2 py-0.5 text-sm font-bold text-[#3B0764]">{quantity} {unit}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
            <span className="text-sm text-slate-500">Combined order volume</span>
            <span className="text-base font-bold text-[#3B0764]">{totalQuantity(enq)} total</span>
          </div>
        </aside>
      </div>

    
    </div>
  );
}

export default function EnquiryDetails() {
  return (
    <div className="flex min-h-screen bg-[#F6F4EF] text-slate-900" style={{ fontFamily: FONT }}>
      <Sidebar />
      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
          <DetailsContent />
        </div>
      </div>
    </div>
  );
}