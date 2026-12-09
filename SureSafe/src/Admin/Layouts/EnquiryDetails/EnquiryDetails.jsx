
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Building2,
  Trash2,
  Package,
  MessageCircle,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar/Sidebar";

import {
  getEnquiryById,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../../../Api/adminApi";

// Route of the enquiries list page
const LIST_PATH = "/admin/enquiries";

const FONT =
  "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

const inp =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

// Backend status options
const STATUS_OPTIONS = ["Pending", "Reviewed", "Completed"];

// Preferred response channels
const CHANNELS = {
  phone: "Phone Call",
  whatsapp: "WhatsApp Messenger",
  email: "Formal Email (PDF Slabs)",
};

// Format date
const fmtDate = (date) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Format price
const inr = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN");

// Calculate total quantity
const totalQuantity = (enq) =>
  (enq.items || []).reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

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

// Channel icon
const ChannelIcon = ({ channel }) =>
  channel === "email" ? (
    <Mail size={14} />
  ) : channel === "whatsapp" ? (
    <MessageCircle size={14} />
  ) : (
    <Phone size={14} />
  );

function DetailsContent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [enq, setEnq] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [confirming, setConfirming] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const back = () => navigate(LIST_PATH);

  // Fetch enquiry by MongoDB ID
  useEffect(() => {
    const fetchEnquiry = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEnquiryById(id);

        if (!data) {
          setError("This enquiry could not be found.");
          return;
        }

        setEnq(data);
      } catch (error) {
        console.error("Failed to fetch enquiry:", error);
        setError("Failed to load enquiry details.");
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiry();
  }, [id]);

  // Update enquiry status
  const changeStatus = async (status) => {
    if (!enq || updatingStatus || status === enq.status) return;

    try {
      setUpdatingStatus(true);

      await updateEnquiryStatus(enq._id, status);

      setEnq((prev) => ({
        ...prev,
        status,
      }));
    } catch (error) {
      console.error("Failed to update enquiry status:", error);
      alert("Failed to update enquiry status. Please try again.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Delete enquiry
  const remove = async () => {
    if (!enq || deleting) return;

    try {
      setDeleting(true);

      await deleteEnquiry(enq._id);

      navigate(LIST_PATH);
    } catch (error) {
      console.error("Failed to delete enquiry:", error);
      alert("Failed to delete enquiry. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-sm text-slate-500">
          Loading enquiry details...
        </p>
      </div>
    );
  }

  // Error state
  if (error || !enq) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-sm text-slate-500">
          {error || "This enquiry could not be found."}
        </p>

        <button
          onClick={back}
          className="mt-4 rounded-lg bg-[#0D141B] px-4 py-2.5 text-sm font-bold text-white"
        >
          Back to enquiries
        </button>
      </div>
    );
  }

  // Backend provides populated product details
  const items = enq.items || [];

  return (
    <div className="mx-auto max-w-auto">
      {/* Back button */}
      <button
        onClick={back}
        className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to enquiries
      </button>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Enquiry information */}
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold">
                {enq.customerName}
              </h1>

              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                <Building2 size={14} />
                {enq.companyName || "Company not provided"}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Received on {fmtDate(enq.createdAt)}
              </p>
            </div>

            <StatusPill status={enq.status} />
          </div>

          {/* Contact details */}
          <div className="space-y-2 text-sm">
            {enq.email && (
              <a
                href={`mailto:${enq.email}`}
                className="flex items-center gap-2.5 font-medium hover:underline"
              >
                <Mail size={16} className="text-slate-400" />
                {enq.email}
              </a>
            )}

            {enq.mobileNumber && (
              <a
                href={`tel:${String(enq.mobileNumber).replace(/\s/g, "")}`}
                className="flex items-center gap-2.5 font-medium hover:underline"
              >
                <Phone size={16} className="text-slate-400" />
                {enq.mobileNumber}
              </a>
            )}

            {(enq.location || enq.address) && (
              <p className="flex items-start gap-2.5 font-medium">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-slate-400"
                />
                {enq.location || enq.address}
              </p>
            )}
          </div>

          {/* Requirements */}
          <div>
            <p className="mb-1.5 text-xs font-semibold text-slate-500">
              Requirement details &amp; timeline remarks
            </p>

            <p className="rounded-lg bg-slate-50 p-4 text-sm leading-6">
              {enq.requirements || (
                <span className="text-slate-400">
                  No remarks provided.
                </span>
              )}
            </p>
          </div>

          {/* Channel and status */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-500">
                Preferred response channel
              </p>

              <p className="inline-flex items-center gap-2 rounded-full bg-[#3B0764] px-3 py-1.5 text-xs font-semibold text-white">
                <ChannelIcon channel={enq.channel} />
                {CHANNELS[enq.channel] || "Not specified"}
              </p>
            </div>

            <div>
              <label
                htmlFor="st"
                className="mb-1.5 block text-xs font-semibold text-slate-500"
              >
                Status
              </label>

              <select
                id="st"
                value={enq.status || "Pending"}
                disabled={updatingStatus}
                onChange={(e) => changeStatus(e.target.value)}
                className={inp}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              {updatingStatus && (
                <p className="mt-1 text-xs text-slate-400">
                  Updating status...
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 border-t border-slate-100 pt-5">
            {enq.email && (
              <a
                href={`mailto:${enq.email}`}
                className="flex-1 rounded-lg bg-[#0D141B] py-2.5 text-center text-sm font-bold text-white sm:flex-none sm:px-6"
              >
                Reply by email
              </a>
            )}

            {confirming ? (
              <>
                <button
                  onClick={remove}
                  disabled={deleting}
                  className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
                >
                  {deleting ? "Deleting..." : "Delete"}
                </button>

                <button
                  onClick={() => setConfirming(false)}
                  disabled={deleting}
                  className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setConfirming(true)}
                aria-label="Delete enquiry"
                className="rounded-lg border border-slate-300 p-2.5 text-slate-500 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Enquired products */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6">
          <p className="mb-3 text-xs font-semibold text-slate-500">
            Enquired products ({items.length})
          </p>

          <ul className="space-y-3">
            {items.map((item, index) => {
              const product = item.product;

              const productName =
                product?.label ||
                product?.name ||
                item.productName ||
                "Deleted product";

              const productImage =
                product?.image ||
                product?.images?.[0];

              const productId =
                product?._id ||
                item.productId ||
                index;

              return (
                <li
                  key={productId}
                  className="rounded-lg border border-slate-200 p-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100 text-slate-400">
                      {productImage ? (
                        <img
                          src={productImage}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Package size={20} />
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      {product?.sku && (
                        <p className="text-[11px] font-semibold text-slate-400">
                          SKU: {product.sku}
                        </p>
                      )}

                      <p className="text-sm font-bold leading-snug">
                        {productName}
                      </p>

                      {(product?.category || product?.price != null) && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          {product?.category || ""}
                          {product?.category && product?.price != null
                            ? " · "
                            : ""}
                          {product?.price != null
                            ? inr(product.price)
                            : ""}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                    Quantity

                    <span className="rounded-md bg-[#3B0764]/10 px-2 py-0.5 text-sm font-bold text-[#3B0764]">
                      {item.quantity || 0} {item.unit || ""}
                    </span>
                  </p>
                </li>
              );
            })}
          </ul>

          {items.length === 0 && (
            <p className="py-5 text-center text-sm text-slate-400">
              No products found.
            </p>
          )}

          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
            <span className="text-sm text-slate-500">
              Combined order volume
            </span>

            <span className="text-base font-bold text-[#3B0764]">
              {totalQuantity(enq)} total
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function EnquiryDetails() {
  return (
    <div
      className="flex min-h-screen bg-[#F6F4EF] text-slate-900"
      style={{ fontFamily: FONT }}
    >
      <Sidebar />

      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6">
          <DetailsContent />
        </div>
      </div>
    </div>
  );
}
