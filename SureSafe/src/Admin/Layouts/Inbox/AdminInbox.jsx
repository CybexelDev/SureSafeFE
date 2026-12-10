
import { useEffect, useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";

import {
  Search,
  X,
  Mail,
  Phone,
  Trash2,
  Building2,
} from "lucide-react";

import {
  getAllContacts,
  deleteContact as deleteContactApi,
  updateContactStatus,
} from "../../../Api/adminApi";

const BRASS = "#C9A04A";

const FONT =
  "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

const inp =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function InboxContent() {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Fetch contact enquiries
  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllContacts();

      setItems(
        (data || []).map((item) => ({
          id: item._id,
          name: item.fullName,
          company: item.companyName || "",
          email: item.email,
          phone: item.mobileNumber,
          subject: item.subject,
          message: item.message,
          date: item.createdAt,
          read: item.status !== "New",
          status: item.status || "New",
        }))
      );
    } catch (err) {
      console.error("Failed to fetch contacts:", err);
      setError("Failed to load contact messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Unread count
  const unread = items.filter((m) => !m.read).length;

  // Search and filter
  const list = items
    .filter((m) => tab === "all" || !m.read)
    .filter((m) =>
      `${m.name} ${m.company} ${m.email} ${m.subject} ${m.message}`
        .toLowerCase()
        .includes(q.toLowerCase())
    )
    .sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

  // Selected message
  const sel = items.find((m) => m.id === openId);

  // Open message and mark as reviewed
  const open = async (m) => {
    setOpenId(m.id);

    if (m.status === "New") {
      try {
        await updateContactStatus(m.id, "Reviewed");

        setItems((all) =>
          all.map((item) =>
            item.id === m.id
              ? {
                  ...item,
                  read: true,
                  status: "Reviewed",
                }
              : item
          )
        );
      } catch (error) {
        console.error(
          "Failed to update contact status:",
          error
        );
      }
    }
  };

  // Mark message as read or unread
  const setRead = async (id, read) => {
    try {
      setUpdating(true);

      const status = read ? "Reviewed" : "New";

      await updateContactStatus(id, status);

      setItems((all) =>
        all.map((m) =>
          m.id === id
            ? {
                ...m,
                read,
                status,
              }
            : m
        )
      );

      setOpenId(null);
    } catch (error) {
      console.error(
        "Failed to update message status:",
        error
      );

      alert("Failed to update message status.");
    } finally {
      setUpdating(false);
    }
  };

  // Delete contact enquiry
  const remove = async (id) => {
    try {
      setDeleting(true);

      await deleteContactApi(id);

      setItems((all) =>
        all.filter((m) => m.id !== id)
      );

      setOpenId(null);
    } catch (error) {
      console.error("Failed to delete contact:", error);

      alert("Failed to delete message.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="w-full">

      {/* Heading */}
      <div className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight">
          Inbox
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Messages sent from your website contact form.
        </p>
      </div>

      {/* Filters and Search */}
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">

        {/* Tabs */}
        <div className="flex gap-1 rounded-lg border border-slate-200 bg-white p-1">
          {[
            ["all", "All", items.length],
            ["unread", "Unread", unread],
          ].map(([id, label, n]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-md px-3.5 py-2 text-sm font-semibold transition ${
                tab === id
                  ? "bg-[#0D141B] text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {label}{" "}
              <span
                className={
                  tab === id
                    ? "text-[#C9A04A]"
                    : "text-slate-400"
                }
              >
                {n}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative lg:ml-auto lg:w-72">
          <Search
            size={16}
            className="absolute left-3.5 top-3 text-slate-400"
          />

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search messages"
            aria-label="Search messages"
            className={inp + " pl-10"}
          />
        </div>
      </div>

      {/* Messages Container */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

        {loading && (
          <p className="p-10 text-center text-sm text-slate-500">
            Loading messages...
          </p>
        )}

        {error && (
          <div className="p-10 text-center">
            <p className="text-sm text-red-500">
              {error}
            </p>

            <button
              onClick={fetchContacts}
              className="mt-3 text-sm font-semibold text-[#9A7020] hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <ul className="divide-y divide-slate-100">
              {list.map((m) => (
                <li key={m.id}>
                  <button
                    onClick={() => open(m)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-slate-50/70"
                  >
                    {/* Unread Indicator */}
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={
                        m.read
                          ? { background: "transparent" }
                          : { background: BRASS }
                      }
                      aria-label={
                        m.read ? "Read" : "Unread"
                      }
                    />

                    {/* Avatar */}
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                      {m.name?.[0]?.toUpperCase() || "?"}
                    </span>

                    {/* Message Details */}
                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm ${
                          m.read
                            ? "font-semibold"
                            : "font-bold"
                        }`}
                      >
                        {m.name}

                        {m.company && (
                          <span className="font-normal text-slate-400">
                            {" "}· {m.company}
                          </span>
                        )}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        <span className="font-semibold text-slate-600">
                          {m.subject}:
                        </span>{" "}
                        {m.message}
                      </p>
                    </div>

                    {/* Date */}
                    <span className="hidden text-xs text-slate-500 sm:block">
                      {fmtDate(m.date)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {list.length === 0 && (
              <p className="p-10 text-center text-sm text-slate-500">
                No messages found.
              </p>
            )}
          </>
        )}
      </div>

      {/* Message Details Drawer */}
      {sel && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50"
          onClick={() => setOpenId(null)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <h2 className="text-lg font-bold">
                Message
              </h2>

              <button
                onClick={() => setOpenId(null)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message Content */}
            <div className="flex-1 space-y-6 overflow-y-auto p-5">

              <div>
                <p className="text-xl font-bold">
                  {sel.subject}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  From {sel.name} · {fmtDate(sel.date)}
                </p>
              </div>

              {/* Customer Information */}
              <div className="space-y-2 text-sm">

                {sel.company && (
                  <p className="flex items-center gap-2.5 font-medium">
                    <Building2
                      size={16}
                      className="text-slate-400"
                    />
                    {sel.company}
                  </p>
                )}

                <a
                  href={`mailto:${sel.email}`}
                  className="flex items-center gap-2.5 font-medium hover:underline"
                >
                  <Mail
                    size={16}
                    className="text-slate-400"
                  />
                  {sel.email}
                </a>

                <a
                  href={`tel:${sel.phone?.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 font-medium hover:underline"
                >
                  <Phone
                    size={16}
                    className="text-slate-400"
                  />
                  {sel.phone}
                </a>
              </div>

              {/* Message */}
              <p className="rounded-lg bg-slate-50 p-4 text-sm leading-6 whitespace-pre-wrap">
                {sel.message}
              </p>

              {/* Mark Unread */}
              <button
                disabled={updating || !sel.read}
                onClick={() => setRead(sel.id, false)}
                className="text-sm font-semibold hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                style={{ color: "#9A7020" }}
              >
                {updating
                  ? "Updating..."
                  : "Mark as unread"}
              </button>
            </div>

            {/* Drawer Footer */}
            <div className="flex justify-center border-t border-slate-200 p-5">
              <button
                disabled={deleting}
                onClick={() => remove(sel.id)}
                className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={18} />
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default function AdminInbox() {
  return (
    <div
      className="flex min-h-screen bg-[#F6F4EF] text-slate-900"
      style={{ fontFamily: FONT }}
    >
      <Sidebar />

      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
          <InboxContent />
        </div>
      </div>
    </div>
  );
}
