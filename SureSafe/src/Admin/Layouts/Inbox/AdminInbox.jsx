import { useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import { Search, X, Mail, Phone, Trash2, Building2 } from "lucide-react";
const BRASS = "#C9A04A";
const INK = "#0D141B";
const FONT = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const inp = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";
const ago = (n) => new Date(Date.now() - n * 864e5).toISOString();
const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const SEED = [
  ["Ramesh Menon", "Cochin Shipyard Contractors", "ramesh@cochincontractors.in", "+91 98765 43210", "Bulk Purchase / Tender RFQ (Quantity 50+)", "Need 200 safety helmets (EN 397) and 50 pairs of steel toe boots for our yard. Please share bulk pricing and delivery time.", 0, false],
  ["Anil Kumar", "Kerala Infra Works", "anil@keralainfra.in", "+91 94470 11882", "Quotation Request", "Please send a quotation for 40 high-visibility jackets and 40 safety harnesses.", 1, false],
  ["Priya Varma", "Technopark Facilities", "priya.v@technofm.com", "+91 99461 12345", "Product Information", "Do your fire extinguishers come with BIS certification? Please share the datasheets.", 3, false],
  ["Rafi Ahammed", "Malabar Constructions", "rafi@malabarcons.in", "+91 94950 88776", "Bulk Purchase / Tender RFQ (Quantity 50+)", "We are bidding for a port project and need a supplier for 500 helmets and gloves. Can you support the tender?", 5, true],
  ["Deepa Krishnan", "", "deepa.k@mail.com", "+91 98950 33445", "Support", "I did not receive the invoice for my last order. Could you resend it?", 9, true],
  ["Manoj George", "Munnar Resorts Pvt Ltd", "manoj@munnarresorts.in", "+91 90370 99001", "General Enquiry", "Do you supply fire safety equipment for hotels in Idukki?", 15, true],
].map((m, k) => ({ id: k + 1, name: m[0], company: m[1], email: m[2], phone: m[3], subject: m[4], message: m[5], date: ago(m[6]), read: m[7] }));

function InboxContent() {
  const [items, setItems] = useState(SEED);
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState(null);

  const unread = items.filter((m) => !m.read).length;
  const list = items
    .filter((m) => tab === "all" || !m.read)
    .filter((m) => (m.name + m.company + m.email + m.subject).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const sel = items.find((m) => m.id === openId);

  const setRead = (id, read) => setItems((all) => all.map((m) => (m.id === id ? { ...m, read } : m)));
  const open = (m) => { setOpenId(m.id); if (!m.read) setRead(m.id, true); };
  const remove = (id) => { setItems((all) => all.filter((m) => m.id !== id)); setOpenId(null); };

  return (
    <div className="w-full">
      <div className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight">Inbox</h1>
        <p className="mt-1 text-sm text-slate-500">Messages sent from your website contact form.</p>
      </div>
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex gap-1 rounded-lg border border-slate-200 bg-white p-1">
          {[["all", "All", items.length], ["unread", "Unread", unread]].map(([id, label, n]) => (
            <button key={id} onClick={() => setTab(id)} className={`rounded-md px-3.5 py-2 text-sm font-semibold transition ${tab === id ? "bg-[#0D141B] text-white" : "text-slate-600 hover:bg-slate-100"}`}>
              {label} <span className={tab === id ? "text-[#C9A04A]" : "text-slate-400"}>{n}</span>
            </button>
          ))}
        </div>
        <div className="relative lg:ml-auto lg:w-72">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search messages" aria-label="Search messages" className={inp + " pl-10"} />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <ul className="divide-y divide-slate-100">
          {list.map((m) => (
            <li key={m.id}>
              <button onClick={() => open(m)} className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-slate-50/70">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${m.read ? "bg-transparent" : ""}`} style={m.read ? undefined : { background: BRASS }} aria-label={m.read ? "Read" : "Unread"} />
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">{m.name[0]}</span>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-sm ${m.read ? "font-semibold" : "font-bold"}`}>{m.name}{m.company && <span className="font-normal text-slate-400"> · {m.company}</span>}</p>
                  <p className="truncate text-xs text-slate-500"><span className="font-semibold text-slate-600">{m.subject}:</span> {m.message}</p>
                </div>
                <span className="hidden text-xs text-slate-500 sm:block">{fmtDate(m.date)}</span>
              </button>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="p-10 text-center text-sm text-slate-500">No messages found.</p>}
      </div>

      {sel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setOpenId(null)}>
          <aside onClick={(e) => e.stopPropagation()} className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <h2 className="text-lg font-bold">Message</h2>
              <button onClick={() => setOpenId(null)} aria-label="Close" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"><X size={18} /></button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              <div>
                <p className="text-xl font-bold">{sel.subject}</p>
                <p className="mt-1 text-sm text-slate-500">From {sel.name} · {fmtDate(sel.date)}</p>
              </div>
              <div className="space-y-2 text-sm">
                {sel.company && <p className="flex items-center gap-2.5 font-medium"><Building2 size={16} className="text-slate-400" />{sel.company}</p>}
                <a href={`mailto:${sel.email}`} className="flex items-center gap-2.5 font-medium hover:underline"><Mail size={16} className="text-slate-400" />{sel.email}</a>
                <a href={`tel:${sel.phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 font-medium hover:underline"><Phone size={16} className="text-slate-400" />{sel.phone}</a>
              </div>
              <p className="rounded-lg bg-slate-50 p-4 text-sm leading-6">{sel.message}</p>
              <button onClick={() => { setRead(sel.id, false); setOpenId(null); }} className="text-sm font-semibold hover:underline" style={{ color: "#9A7020" }}>Mark as unread</button>
            </div>
            <div className="flex justify-center border-t border-slate-200 p-5">
              <button onClick={() => remove(sel.id)} className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"><Trash2 size={18} /> Delete</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default function AdminInbox() {
  return (
    <div className="flex min-h-screen bg-[#F6F4EF] text-slate-900" style={{ fontFamily: FONT }}>
      <Sidebar />
      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
          <InboxContent />
        </div>
      </div>
    </div>
  );
}