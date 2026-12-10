import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import { getAllEnquiries } from "../../../Api/adminApi";
// import { getAllEnquiries } from "../../api/enquiryApi";

const FONT =
  "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

// Helpers
export const fmtDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const inr = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN");

export const CHANNELS = {
  phone: "Phone Call",
  whatsapp: "WhatsApp Messenger",
  email: "Formal Email (PDF Slabs)",
};

export const totalQuantity = (enq) =>
  (enq.items || []).reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

// Backend status mapping
const STATUS_MAP = {
  new: "Pending",
  contacted: "Reviewed",
  closed: "Completed",
};

const TABS = ["all", "new", "contacted", "closed"];

const inp =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

// Product summary using populated backend product details
const productSummary = (enq) => {
  const items = enq.items || [];

  const first =
    items[0]?.product?.label ||
    items[0]?.productName ||
    "Deleted product";

  return items.length > 1
    ? `${first} +${items.length - 1} more`
    : first;
};

// Status pill
function StatusPill({ status }) {
  const map = {
    Pending: "bg-amber-50 text-amber-800 ring-amber-200",
    Reviewed: "bg-sky-50 text-sky-800 ring-sky-200",
    Completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        map[status] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      {status || "Pending"}
    </span>
  );
}

function EnquiriesContent() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");

  // Fetch enquiries from backend
  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllEnquiries();

        // Supports either a direct array or common API response wrappers
        const enquiryList = Array.isArray(data)
          ? data
          : data?.enquiries || data?.data || [];

        setEnquiries(enquiryList);
      } catch (error) {
        console.error("Failed to fetch enquiries:", error);
        setError("Failed to load enquiries. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, []);

  // Tab count
  const count = (t) => {
    if (t === "all") return enquiries.length;

    const backendStatus = STATUS_MAP[t];

    return enquiries.filter(
      (e) => e.status === backendStatus
    ).length;
  };

  // Search using backend field names
  const haystack = (e) =>
    [
      e.customerName,
      e.companyName,
      e.email,
      ...(e.items || []).map(
        (it) => it.product?.label || it.productName || ""
      ),
    ]
      .join(" ")
      .toLowerCase();

  // Filter and sort enquiries
  const list = enquiries
    .filter((e) => {
      if (tab === "all") return true;

      return e.status === STATUS_MAP[tab];
    })
    .filter((e) => haystack(e).includes(q.toLowerCase()))
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    );

  // Open enquiry details
  const open = (e) => {
    navigate(`/admin/enquiryDetail/${e._id}`);
  };

  return (
    <div className="mx-auto max-w-auto">
      {/* Tabs and Search — always visible */}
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
                {loading ? "0" : count(t)}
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
            placeholder="Search enquiries"
            aria-label="Search enquiries"
            className={inp + " pl-10"}
          />
        </div>
      </div>

      {/* Enquiries List — only this part shows loading / error */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">
            Loading enquiries...
          </p>
        ) : error ? (
          <div className="py-10 text-center">
            <p className="mb-3 text-sm text-red-500">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-lg bg-[#0D141B] px-4 py-2 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-slate-100">
              {list.map((e) => (
                <li key={e._id}>
                  <button
                    onClick={() => open(e)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-slate-50/70"
                  >
                    {/* Customer Initial */}
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                      {e.customerName?.[0] || "?"}
                    </span>

                    {/* Customer Details */}
                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm ${
                          e.status === "Pending"
                            ? "font-bold"
                            : "font-semibold"
                        }`}
                      >
                        {e.customerName}{" "}
                        <span className="font-normal text-slate-500">
                          · {e.companyName}
                        </span>
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {productSummary(e)} · {e.requirements}
                      </p>
                    </div>

                    {/* Product Count */}
                    <span className="hidden rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 md:block">
                      {(e.items || []).length}{" "}
                      {(e.items || []).length === 1
                        ? "product"
                        : "products"}
                    </span>

                    {/* Date */}
                    <span className="hidden text-xs text-slate-500 sm:block">
                      {e.createdAt ? fmtDate(e.createdAt) : "-"}
                    </span>

                    {/* Status */}
                    <StatusPill status={e.status} />
                  </button>
                </li>
              ))}
            </ul>

            {list.length === 0 && (
              <p className="p-10 text-center text-sm text-slate-500">
                No enquiries found.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function AdminEnquiries() {
  return (
    <div
      className="flex min-h-screen bg-[#F6F4EF] text-slate-900"
      style={{ fontFamily: FONT }}
    >
      <Sidebar />

      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
  <div className="mb-5">
    <h1 className="text-2xl font-bold tracking-tight">Enquiries</h1>
    <p className="mt-1 text-sm text-slate-500">
      Review customer enquiries and track their progress.
    </p>
  </div>

  <EnquiriesContent />
</div>
      </div>
    </div>
  );
}