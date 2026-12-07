import { useNavigate } from "react-router-dom";
// import Sidebar from "../../Components/Sidebar/Sidebar";
// import Topbar from "../../Components/Topbar/Topbar";
import { Package, MessageSquare, Inbox, CheckCircle2 } from "lucide-react";
import Sidebar from "../../Components/Sidebar/Sidebar";
const BRASS = "#C9A04A";
const INK = "#0D141B";
const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const ago = (n) => new Date(Date.now() - n * 864e5).toISOString();

const SEED_PRODUCTS = [
  { id: 1, name: "Vault Pro 450 Fire Safe", category: "Fire-resistant", price: 48500, stock: 12, description: "120-minute fire rating with dual-bolt locking and digital keypad.", image: "" },
  { id: 2, name: "Sentinel Biometric Safe", category: "Biometric", price: 32900, stock: 8, description: "Fingerprint access for up to 20 users with emergency key override.", image: "" },
  { id: 3, name: "Heritage Jewellery Locker", category: "Jewellery", price: 21500, stock: 15, description: "Velvet-lined compartments with a concealed inner drawer.", image: "" },
  { id: 4, name: "Hotel Room Safe HR-20", category: "Hospitality", price: 9800, stock: 40, description: "Compact laptop-size safe with master override and audit log.", image: "" },
  { id: 5, name: "Titan Cash Deposit Safe", category: "Commercial", price: 56000, stock: 5, description: "Drop-slot deposit safe with anti-fish protection for retail counters.", image: "" },
  { id: 6, name: "Concealed Wall Safe W-12", category: "Wall safe", price: 14200, stock: 0, description: "Flush-fit wall safe with electronic lock and pry-resistant door.", image: "" },
];

const SEED_ENQUIRIES = [
  ["Arun Menon", "arun.menon@mail.com", "+91 98470 11223", 1, "Need a quote for 2 units with delivery to Kochi.", 0, "new"],
  ["Fathima Nazer", "fathima.n@mail.com", "+91 99461 77880", 3, "Is the locker available in a larger size?", 1, "new"],
  ["Rajesh Pillai", "rajesh.p@mail.com", "+91 94950 33210", 5, "Looking for bulk pricing for our retail outlets.", 2, "contacted"],
  ["Sneha Thomas", "sneha.t@mail.com", "+91 98950 66541", 2, "Does the safe support more than 20 fingerprints?", 4, "contacted"],
  ["Hotel Lakeview", "purchase@lakeview.com", "+91 471 255 0099", 4, "We need 30 room safes. Please share the best price.", 6, "new"],
  ["Vinod Kumar", "vinod.k@mail.com", "+91 90370 12345", 1, "What is the warranty period?", 14, "closed"],
  ["Meera Nair", "meera.nair@mail.com", "+91 97460 88123", 6, "When will the wall safe be back in stock?", 22, "contacted"],
  ["Joseph Mathew", "joseph.m@mail.com", "+91 94470 90876", 2, "Interested in a demo at the showroom.", 33, "closed"],
  ["Anita Das", "anita.das@mail.com", "+91 98460 45612", 3, "Can the locker be installed in a cupboard?", 41, "closed"],
  ["Suresh Babu", "suresh.b@mail.com", "+91 94960 11778", 5, "Need installation and AMC details.", 58, "closed"],
  ["Lakshmi Iyer", "lakshmi.i@mail.com", "+91 99950 22314", 1, "Do you ship outside Kerala?", 72, "closed"],
  ["Kiran Raj", "kiran.raj@mail.com", "+91 97780 54321", 4, "Need 5 units for a guest house.", 95, "closed"],
  ["Noor Jahan", "noor.j@mail.com", "+91 98470 90001", 2, "Is EMI available for the biometric safe?", 120, "closed"],
].map((e, i) => ({ id: i + 1, name: e[0], email: e[1], phone: e[2], productId: e[3], message: e[4], date: ago(e[5]), status: e[6] }));

const Stat = ({ icon: Icon, label, value, note }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: "#F3EAD6" }}><Icon size={18} color="#9A7020" /></span>
    </div>
    <p className="mt-3 text-3xl font-extrabold tracking-tight">{value}</p>
    <p className="mt-1 text-xs text-slate-500">{note}</p>
  </div>
);

function LineChart({ data }) {
  const W = 640, H = 240, P = { t: 24, r: 20, b: 32, l: 32 };
  const max = Math.max(4, ...data.map((d) => d.count));
  const top = Math.ceil(max / 4) * 4;
  const x = (i) => P.l + (i * (W - P.l - P.r)) / (data.length - 1);
  const y = (v) => P.t + (1 - v / top) * (H - P.t - P.b);
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.count)}`).join(" ");
  const area = `${line} L${x(data.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Enquiries per month">
      {[0, 1, 2, 3, 4].map((i) => {
        const v = (top / 4) * i;
        return (
          <g key={i}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} stroke="#E8E4DA" />
            <text x={P.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#94A3B8">{v}</text>
          </g>
        );
      })}
      <path d={area} fill={BRASS} opacity=".14" />
      <path d={line} fill="none" stroke={BRASS} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {data.map((d, i) => (
        <g key={d.label}>
          <circle cx={x(i)} cy={y(d.count)} r="5" fill="#fff" stroke={INK} strokeWidth="2"><title>{`${d.label}: ${d.count}`}</title></circle>
          <text x={x(i)} y={y(d.count) - 12} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>{d.count}</text>
          <text x={x(i)} y={H - 10} textAnchor="middle" fontSize="12" fill="#64748B">{d.label}</text>
        </g>
      ))}
    </svg>
  );
}

function DashboardContent() {
  const products = SEED_PRODUCTS;
  const enquiries = SEED_ENQUIRIES;
  const navigate = useNavigate();
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    return { key: `${d.getFullYear()}-${d.getMonth()}`, label: d.toLocaleDateString("en-IN", { month: "short" }), count: 0 };
  });
  enquiries.forEach((e) => {
    const d = new Date(e.date);
    const m = months.find((m) => m.key === `${d.getFullYear()}-${d.getMonth()}`);
    if (m) m.count++;
  });

  const byStatus = (s) => enquiries.filter((e) => e.status === s).length;
  const inStock = products.filter((p) => p.stock > 0).length;
  const perProduct = products
    .map((p) => ({ name: p.name, n: enquiries.filter((e) => e.productId === p.id).length }))
    .sort((a, b) => b.n - a.n).slice(0, 5);
  const topN = Math.max(1, perProduct[0]?.n || 1);
  const recent = [...enquiries].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const nameOf = (id) => products.find((p) => p.id === id)?.name || "Deleted product";

  return (
    <div className="mx-auto max-w-auto space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={Package} label="Total products" value={products.length} note={`${inStock} in stock`} />
        <Stat icon={MessageSquare} label="Total enquiries" value={enquiries.length} note="All time" />
        <Stat icon={Inbox} label="New enquiries" value={byStatus("new")} note="Awaiting reply" />
        <Stat icon={CheckCircle2} label="Closed" value={byStatus("closed")} note={`${byStatus("contacted")} in progress`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="font-bold">Enquiries over time</h2>
          <p className="mb-3 text-sm text-slate-500">Last 6 months</p>
          <LineChart data={months} />
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Most enquired products</h2>
          <p className="mb-4 text-sm text-slate-500">By number of enquiries</p>
          <ul className="space-y-4">
            {perProduct.map((p) => (
              <li key={p.name}>
                <div className="mb-1.5 flex justify-between gap-3 text-sm">
                  <span className="truncate font-medium">{p.name}</span>
                  <span className="font-bold">{p.n}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full" style={{ width: `${(p.n / topN) * 100}%`, background: INK }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between p-5 pb-3">
          <h2 className="font-bold">Recent enquiries</h2>
          <button onClick={() => navigate("/admin/enquiries")} className="text-sm font-semibold hover:underline" style={{ color: "#9A7020" }}>View all</button>
        </div>
        <ul className="divide-y divide-slate-100">
          {recent.map((e) => (
            <li key={e.id} className="flex items-center gap-4 px-5 py-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">{e.name[0]}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{e.name}</p>
                <p className="truncate text-xs text-slate-500">{nameOf(e.productId)}</p>
              </div>
              <span className="hidden text-xs text-slate-500 sm:block">{fmtDate(e.date)}</span>
              <StatusPill s={e.status} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function StatusPill({ s }) {
  const map = {
    new: "bg-amber-50 text-amber-800 ring-amber-200",
    contacted: "bg-sky-50 text-sky-800 ring-sky-200",
    closed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${map[s]}`}>{s}</span>;
}

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-[#F6F4EF] text-slate-900" style={{ fontFamily: FONT }}>
      <Sidebar />
      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        {/* <Topbar title="Dashboard" /> */}
        <div className="mt-6">
          <DashboardContent />
        </div>
      </div>
    </div>
  );
}