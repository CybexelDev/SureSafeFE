import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package, MessageSquare, Inbox, CheckCircle2 } from "lucide-react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import adminApi from "../../../Api/adminInstance";
// import pi from "../../../Api/axiosInstance";

const BRASS = "#C9A04A";
const INK = "#0D141B";
const FONT =
  "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/* ---------------- Stat card ---------------- */

const Stat = ({ icon: Icon, label, value, note }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <span
        className="grid h-9 w-9 place-items-center rounded-lg"
        style={{ background: "#F3EAD6" }}
      >
        <Icon size={18} color="#9A7020" />
      </span>
    </div>
    <p className="mt-3 text-3xl font-extrabold tracking-tight">{value}</p>
    <p className="mt-1 text-xs text-slate-500">{note}</p>
  </div>
);

/* ---------------- Line chart ---------------- */

function LineChart({ data }) {
  // A line needs at least 2 points
  if (!data || data.length < 2) {
    return (
      <p className="py-10 text-center text-sm text-slate-400">
        Not enough data to show a chart yet.
      </p>
    );
  }

  const W = 640,
    H = 240,
    P = { t: 24, r: 20, b: 32, l: 32 };
  const max = Math.max(4, ...data.map((d) => d.count));
  const top = Math.ceil(max / 4) * 4;
  const x = (i) => P.l + (i * (W - P.l - P.r)) / (data.length - 1);
  const y = (v) => P.t + (1 - v / top) * (H - P.t - P.b);
  const line = data
    .map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.count)}`)
    .join(" ");
  const area = `${line} L${x(data.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Enquiries per month"
    >
      {[0, 1, 2, 3, 4].map((i) => {
        const v = (top / 4) * i;
        return (
          <g key={i}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} stroke="#E8E4DA" />
            <text
              x={P.l - 8}
              y={y(v) + 4}
              textAnchor="end"
              fontSize="11"
              fill="#94A3B8"
            >
              {v}
            </text>
          </g>
        );
      })}
      <path d={area} fill={BRASS} opacity=".14" />
      <path
        d={line}
        fill="none"
        stroke={BRASS}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {data.map((d, i) => (
        <g key={d.label}>
          <circle
            cx={x(i)}
            cy={y(d.count)}
            r="5"
            fill="#fff"
            stroke={INK}
            strokeWidth="2"
          >
            <title>{`${d.label}: ${d.count}`}</title>
          </circle>
          <text
            x={x(i)}
            y={y(d.count) - 12}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill={INK}
          >
            {d.count}
          </text>
          <text
            x={x(i)}
            y={H - 10}
            textAnchor="middle"
            fontSize="12"
            fill="#64748B"
          >
            {d.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ---------------- Status pill ---------------- */

function StatusPill({ s }) {
  const map = {
    Pending: "bg-amber-50 text-amber-800 ring-amber-200",
    Reviewed: "bg-sky-50 text-sky-800 ring-sky-200",
    Quoted: "bg-violet-50 text-violet-800 ring-violet-200",
    Completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    Cancelled: "bg-red-50 text-red-800 ring-red-200",
  };

  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        map[s] || "bg-slate-50 text-slate-700 ring-slate-200"
      }`}
    >
      {s}
    </span>
  );
}

/* ---------------- Dashboard content ---------------- */

function DashboardContent() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await adminApi.get("/dashboard");
        setDashboard(res.data.dashboard);
      } catch (err) {
        console.error("Dashboard fetch error:", err.response?.data || err);
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  // Safe defaults so the layout renders with 0 while loading
  const products = dashboard?.products || { total: 0, inStock: 0 };
  const enquiries = dashboard?.enquiries || {
    total: 0,
    pending: 0,
    completed: 0,
    quoted: 0,
  };
  const months = dashboard?.enquiriesOverTime || [];
  const recent = dashboard?.recentEnquiries || [];

  const perProduct = (dashboard?.mostEnquiredProducts || []).map((p) => ({
    name: p.name || "Unknown product",
    n: p.count,
  }));

  const topN = Math.max(1, perProduct[0]?.n || 1);

  const nameOf = (enquiry) => {
    if (!enquiry.items?.length) return "No products listed";

    return enquiry.items
      .map((item) => `${item.productName} × ${item.quantity}`)
      .join(", ");
  };

  // Shown inside each section while loading or on error
  const sectionState = () => {
    if (loading)
      return (
        <p className="py-10 text-center text-sm text-slate-500">Loading...</p>
      );

    if (error)
      return (
        <p className="py-10 text-center text-sm text-red-500">{error}</p>
      );

    return null;
  };

  return (
    <div className="mx-auto max-w-auto space-y-6">
      {/* Stats — always visible, 0 while loading */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          icon={Package}
          label="Total products"
          value={products.total ?? 0}
          note={`${products.inStock ?? 0} in stock`}
        />
        <Stat
          icon={MessageSquare}
          label="Total enquiries"
          value={enquiries.total ?? 0}
          note="All time"
        />
        <Stat
          icon={Inbox}
          label="Pending enquiries"
          value={enquiries.pending ?? 0}
          note="Awaiting review"
        />
        <Stat
          icon={CheckCircle2}
          label="Completed"
          value={enquiries.completed ?? 0}
          note={`${enquiries.quoted ?? 0} quoted`}
        />
      </div>

      {/* Chart + Most enquired products */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="font-bold">Enquiries over time</h2>
          <p className="mb-3 text-sm text-slate-500">Last 6 months</p>

          {sectionState() || <LineChart data={months} />}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Most enquired products</h2>
          <p className="mb-4 text-sm text-slate-500">By number of enquiries</p>

          {sectionState() || (
            <>
              <ul className="space-y-4">
                {perProduct.map((p) => (
                  <li key={p.name}>
                    <div className="mb-1.5 flex justify-between gap-3 text-sm">
                      <span className="truncate font-medium">{p.name}</span>
                      <span className="font-bold">{p.n}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${(p.n / topN) * 100}%`,
                          background: INK,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>

              {perProduct.length === 0 && (
                <p className="text-sm text-slate-400">
                  No product enquiries yet.
                </p>
              )}
            </>
          )}
        </section>
      </div>

      {/* Recent enquiries */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between p-5 pb-3">
          <h2 className="font-bold">Recent enquiries</h2>
          <button
            onClick={() => navigate("/admin/enquiries")}
            className="text-sm font-semibold hover:underline"
            style={{ color: "#9A7020" }}
          >
            View all
          </button>
        </div>

        {sectionState() || (
          <>
            <ul className="divide-y divide-slate-100">
              {recent.map((e) => (
                <li key={e._id} className="flex items-center gap-4 px-5 py-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                    {e.customerName?.[0]?.toUpperCase() || "?"}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {e.customerName}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {e.companyName} · {nameOf(e)}
                    </p>
                  </div>

                  <span className="hidden text-xs text-slate-500 sm:block">
                    {e.createdAt ? fmtDate(e.createdAt) : "-"}
                  </span>

                  <StatusPill s={e.status} />
                </li>
              ))}
            </ul>

            {recent.length === 0 && (
              <p className="p-5 text-sm text-slate-400">
                No enquiries received yet.
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

/* ---------------- Admin Dashboard page ---------------- */

export default function AdminDashboard() {
  return (
    <div
      className="flex min-h-screen bg-[#F6F4EF] text-slate-900"
      style={{ fontFamily: FONT }}
    >
      <Sidebar />

      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
          <div className="mb-5">
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">
              A quick overview of your products, enquiries and testimonials.
            </p>
          </div>

          <DashboardContent />
        </div>
      </div>
    </div>
  );
}