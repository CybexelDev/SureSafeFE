import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import Sidebar from "../../Components/Sidebar/Sidebar";
// import Topbar from "../../Components/Topbar/Topbar";
import { Search } from "lucide-react";
import Sidebar from "../../Components/Sidebar/Sidebar";

const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

/* ------------------------------------------------------------------
   Dummy data + helpers (also used by the EnquiryDetails page).
   Everything lives in this file, no separate store file.

   One enquiry = one form submission = many products:
     items: [{ productId, quantity, unit }]

   When the API is connected, replace the body of each helper:
     getEnquiries()           -> GET    /enquiries
     getEnquiry(id)           -> GET    /enquiries/:id   (include items + product details)
     getProduct(id)           -> GET    /products/:id    (or come inside each item)
     updateEnquiryStatus(...) -> PATCH  /enquiries/:id
     deleteEnquiry(id)        -> DELETE /enquiries/:id
------------------------------------------------------------------ */
const STORAGE_KEY = "suresafe_enquiries_v2";
const ago = (n) => new Date(Date.now() - n * 864e5).toISOString();

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
export const inr = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

export const CHANNELS = {
  phone: "Phone Call",
  whatsapp: "WhatsApp Messenger",
  email: "Formal Email (PDF Slabs)",
};

const SEED_PRODUCTS = [
  {
    id: 1, sku: "SS-FS-450", name: "Vault Pro 450 Fire Safe", category: "Fire-resistant", price: 48500, stock: 12,
    description: "120-minute fire rating with dual-bolt locking and digital keypad.", image: "",
    specs: [
      { label: "Fire Rating", value: "120 minutes" },
      { label: "Locking System", value: "Dual-bolt + Digital keypad" },
      { label: "Weight", value: "85 kg" },
      { label: "Certification", value: "UL Certified" },
    ],
  },
  { id: 2, sku: "SS-BM-210", name: "Sentinel Biometric Safe", category: "Biometric", price: 32900, stock: 8, description: "Fingerprint access for up to 20 users with emergency key override.", image: "", specs: [] },
  { id: 3, sku: "SS-JL-120", name: "Heritage Jewellery Locker", category: "Jewellery", price: 21500, stock: 15, description: "Velvet-lined compartments with a concealed inner drawer.", image: "", specs: [] },
  { id: 4, sku: "SS-HR-020", name: "Hotel Room Safe HR-20", category: "Hospitality", price: 9800, stock: 40, description: "Compact laptop-size safe with master override and audit log.", image: "", specs: [] },
  { id: 5, sku: "SS-CD-300", name: "Titan Cash Deposit Safe", category: "Commercial", price: 56000, stock: 5, description: "Drop-slot deposit safe with anti-fish protection for retail counters.", image: "", specs: [] },
  { id: 6, sku: "SS-WS-012", name: "Concealed Wall Safe W-12", category: "Wall safe", price: 14200, stock: 0, description: "Flush-fit wall safe with electronic lock and pry-resistant door.", image: "", specs: [] },
];

// [name, company, email, phone, location, message, daysAgo, status, channel, items[[productId, qty, unit]]]
const seedEnquiries = () =>
  [
    ["Arun Menon", "Menon Constructions", "arun.menon@mail.com", "+91 98470 11223", "Edappally, Kochi, Kerala - 682024", "Need a quote for 2 units with delivery to Kochi.", 0, "new", "phone", [[1, 2, "Units"]]],
    ["Fathima Nazer", "Nazer Jewellers", "fathima.n@mail.com", "+91 99461 77880", "MG Road, Ernakulam, Kerala - 682016", "Is the locker available in a larger size?", 1, "new", "whatsapp", [[3, 3, "Units"], [2, 1, "Units"]]],
    ["Rajesh Pillai", "Pillai Retail Group", "rajesh.p@mail.com", "+91 94950 33210", "Kakkanad, Kochi, Kerala - 682030", "Looking for bulk pricing for our retail outlets.", 2, "contacted", "email", [[5, 5, "Units"], [1, 2, "Units"], [6, 4, "Units"]]],
    ["Sneha Thomas", "Thomas & Sons", "sneha.t@mail.com", "+91 98950 66541", "Thrissur, Kerala - 680001", "Does the safe support more than 20 fingerprints?", 4, "contacted", "phone", [[2, 1, "Units"]]],
    ["Hotel Lakeview", "Lakeview Hospitality Pvt Ltd", "purchase@lakeview.com", "+91 471 255 0099", "Kovalam, Thiruvananthapuram, Kerala - 695527", "We need 30 room safes. Please share the best price.", 6, "new", "email", [[4, 30, "Units"]]],
    ["Vinod Kumar", "Kumar Enterprises", "vinod.k@mail.com", "+91 90370 12345", "Kozhikode, Kerala - 673001", "What is the warranty period?", 14, "closed", "phone", [[1, 1, "Units"]]],
    ["Meera Nair", "Nair Interiors", "meera.nair@mail.com", "+91 97460 88123", "Kottayam, Kerala - 686001", "When will the wall safe be back in stock?", 22, "contacted", "whatsapp", [[6, 6, "Units"]]],
    ["Joseph Mathew", "Mathew Traders", "joseph.m@mail.com", "+91 94470 90876", "Muvattupuzha, Kerala - 686661", "Interested in a demo at the showroom.", 33, "closed", "phone", [[2, 2, "Units"], [1, 1, "Units"]]],
    ["Anita Das", "Das Residency", "anita.das@mail.com", "+91 98460 45612", "Alappuzha, Kerala - 688001", "Can the locker be installed in a cupboard?", 41, "closed", "email", [[3, 1, "Units"]]],
    ["Suresh Babu", "Babu Cash & Carry", "suresh.b@mail.com", "+91 94960 11778", "Palakkad, Kerala - 678001", "Need installation and AMC details.", 58, "closed", "phone", [[5, 2, "Units"]]],
    ["Lakshmi Iyer", "Iyer Gold House", "lakshmi.i@mail.com", "+91 99950 22314", "Coimbatore, Tamil Nadu - 641001", "Do you ship outside Kerala?", 72, "closed", "whatsapp", [[1, 1, "Units"], [3, 2, "Units"]]],
    ["Kiran Raj", "Raj Guest House", "kiran.raj@mail.com", "+91 97780 54321", "Munnar, Kerala - 685612", "Need 5 units for a guest house.", 95, "closed", "email", [[4, 5, "Units"]]],
    ["Noor Jahan", "Noor Textiles", "noor.j@mail.com", "+91 98470 90001", "Kannur, Kerala - 670001", "Is EMI available for the biometric safe?", 120, "closed", "phone", [[2, 1, "Units"]]],
  ].map((e, i) => ({
    id: i + 1, name: e[0], company: e[1], email: e[2], phone: e[3], location: e[4], message: e[5],
    date: ago(e[6]), status: e[7], channel: e[8],
    items: e[9].map(([productId, quantity, unit]) => ({ productId, quantity, unit })),
  }));

const save = (list) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch { /* ignore */ }
};

export const getEnquiries = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* fall through to seed */ }
  const seed = seedEnquiries();
  save(seed);
  return seed;
};
export const getEnquiry = (id) => getEnquiries().find((e) => e.id === Number(id));
export const getProduct = (id) => SEED_PRODUCTS.find((p) => p.id === id);
export const updateEnquiryStatus = (id, status) => {
  const next = getEnquiries().map((e) => (e.id === Number(id) ? { ...e, status } : e));
  save(next);
  return next;
};
export const deleteEnquiry = (id) => {
  const next = getEnquiries().filter((e) => e.id !== Number(id));
  save(next);
  return next;
};
export const totalQuantity = (enq) => enq.items.reduce((sum, it) => sum + Number(it.quantity || 0), 0);

/* ------------------------------ UI ------------------------------ */
function StatusPill({ s }) {
  const map = {
    new: "bg-amber-50 text-amber-800 ring-amber-200",
    contacted: "bg-sky-50 text-sky-800 ring-sky-200",
    closed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${map[s]}`}>{s}</span>;
}

const TABS = ["all", "new", "contacted", "closed"];
const inp = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

// "Vault Pro 450 Fire Safe" or "Vault Pro 450 Fire Safe +2 more"
const productSummary = (enq) => {
  const first = getProduct(enq.items[0]?.productId)?.name || "Deleted product";
  return enq.items.length > 1 ? `${first} +${enq.items.length - 1} more` : first;
};

function EnquiriesContent() {
  const navigate = useNavigate();
  // TODO (API): load with useEffect + getEnquiries() and add loading/error states
  const [enquiries, setEnquiries] = useState(getEnquiries);
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");

  const count = (t) => (t === "all" ? enquiries.length : enquiries.filter((e) => e.status === t).length);
  const haystack = (e) =>
    [e.name, e.company, e.email, ...e.items.map((it) => getProduct(it.productId)?.name || "")].join(" ").toLowerCase();
  const list = enquiries
    .filter((e) => tab === "all" || e.status === tab)
    .filter((e) => haystack(e).includes(q.toLowerCase()))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  // Open the separate details page; mark "new" enquiries as contacted when opened
  const open = (e) => {
    if (e.status === "new") setEnquiries(updateEnquiryStatus(e.id, "contacted"));
    navigate(`admin/enquiryDetail/${e.id}`);
  };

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
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search enquiries" aria-label="Search enquiries" className={inp + " pl-10"} />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <ul className="divide-y divide-slate-100">
          {list.map((e) => (
            <li key={e.id}>
              <button onClick={() => open(e)} className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-slate-50/70">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">{e.name[0]}</span>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-sm ${e.status === "new" ? "font-bold" : "font-semibold"}`}>
                    {e.name} <span className="font-normal text-slate-500">· {e.company}</span>
                  </p>
                  <p className="truncate text-xs text-slate-500">{productSummary(e)} · {e.message}</p>
                </div>
                <span className="hidden rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 md:block">
                  {e.items.length} {e.items.length === 1 ? "product" : "products"}
                </span>
                <span className="hidden text-xs text-slate-500 sm:block">{fmtDate(e.date)}</span>
                <StatusPill s={e.status} />
              </button>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="p-10 text-center text-sm text-slate-500">No enquiries found.</p>}
      </div>
    </div>
  );
}

export default function AdminEnquiries() {
  return (
    <div className="flex min-h-screen bg-[#F6F4EF] text-slate-900" style={{ fontFamily: FONT }}>
      <Sidebar />
      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        {/* <Topbar title="Enquiries" /> */}
        <div className="mt-6">
          <EnquiriesContent />
        </div>
      </div>
    </div>
  );
}