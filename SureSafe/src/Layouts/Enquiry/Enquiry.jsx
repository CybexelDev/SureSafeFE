// src/Pages/Enquiry/EnquiryPage.jsx
// Route: <Route path="/enquiry" element={<EnquiryPage />} />
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Building2, Mail, MapPin, Pencil, Send, Trash2, User } from "lucide-react";

import { getCart } from "../../Api/userApi";
import { useCart } from "../../Context/CartContext";
import SuccessModal from "../../Components/SuccessModal/SuccessModal";

// id -> value the backend expects in `responseChannel`
const CHANNEL_TO_API = {
  whatsapp: "WhatsApp",
  email: "Email",
  phone: "Phone Call",
};

const CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp Messenger",
    Icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.66667 8H8V6.66667H2.66667V8V8M2.66667 6H10.6667V4.66667H2.66667V6V6M2.66667 4H10.6667V2.66667H2.66667V4V4M0 13.3333V1.33333C0 0.966667 0.130556 0.652778 0.391667 0.391667C0.652778 0.130556 0.966667 0 1.33333 0H12C12.3667 0 12.6806 0.130556 12.9417 0.391667C13.2028 0.652778 13.3333 0.966667 13.3333 1.33333V9.33333C13.3333 9.7 13.2028 10.0139 12.9417 10.275C12.6806 10.5361 12.3667 10.6667 12 10.6667H2.66667L0 13.3333V13.3333M2.1 9.33333H12V1.33333H1.33333V10.0833L2.1 9.33333V9.33333" fill="#1B1B25" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Formal Email (PDF Slabs)",
    Icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.66667 13.3333C5.74444 13.3333 4.87778 13.1583 4.06667 12.8083C3.25556 12.4583 2.55 11.9833 1.95 11.3833C1.35 10.7833 0.875 10.0778 0.525 9.26667C0.175 8.45555 0 7.58889 0 6.66667C0 5.74444 0.175 4.87778 0.525 4.06667C0.875 3.25556 1.35 2.55 1.95 1.95C2.55 1.35 3.25556 0.875 4.06667 0.525C4.87778 0.175 5.74444 0 6.66667 0C7.58889 0 8.45555 0.175 9.26667 0.525C10.0778 0.875 10.7833 1.35 11.3833 1.95C11.9833 2.55 12.4583 3.25556 12.8083 4.06667C13.1583 4.87778 13.3333 5.74444 13.3333 6.66667V7.63333C13.3333 8.28889 13.1083 8.84722 12.6583 9.30833C12.2083 9.76944 11.6556 10 11 10C10.6111 10 10.2444 9.91667 9.9 9.75C9.55556 9.58333 9.26667 9.34445 9.03333 9.03333C8.71111 9.35556 8.34722 9.59722 7.94167 9.75833C7.53611 9.91944 7.11111 10 6.66667 10C5.74444 10 4.95833 9.675 4.30833 9.025C3.65833 8.375 3.33333 7.58889 3.33333 6.66667C3.33333 5.74444 3.65833 4.95833 4.30833 4.30833C4.95833 3.65833 5.74444 3.33333 6.66667 3.33333C7.58889 3.33333 8.375 3.65833 9.025 4.30833C9.675 4.95833 10 5.74444 10 6.66667V7.63333C10 7.92222 10.0944 8.16667 10.2833 8.36667C10.4722 8.56667 10.7111 8.66667 11 8.66667C11.2889 8.66667 11.5278 8.56667 11.7167 8.36667C11.9056 8.16667 12 7.92222 12 7.63333V6.66667C12 5.17778 11.4833 3.91667 10.45 2.88333C9.41667 1.85 8.15556 1.33333 6.66667 1.33333C5.17778 1.33333 3.91667 1.85 2.88333 2.88333C1.85 3.91667 1.33333 5.17778 1.33333 6.66667C1.33333 8.15556 1.85 9.41667 2.88333 10.45C3.91667 11.4833 5.17778 12 6.66667 12H10V13.3333H6.66667V13.3333M6.66667 8.66667C7.22222 8.66667 7.69444 8.47222 8.08333 8.08333C8.47222 7.69444 8.66667 7.22222 8.66667 6.66667C8.66667 6.11111 8.47222 5.63889 8.08333 5.25C7.69444 4.86111 7.22222 4.66667 6.66667 4.66667C6.11111 4.66667 5.63889 4.86111 5.25 5.25C4.86111 5.63889 4.66667 6.11111 4.66667 6.66667C4.66667 7.22222 4.86111 7.69444 5.25 8.08333C5.63889 8.47222 6.11111 8.66667 6.66667 8.66667V8.66667" fill="#1B1B25" />
      </svg>
    ),
  },
  {
    id: "phone",
    label: "Phone Call",
    Icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.3 12C9.91111 12 8.53889 11.6972 7.18333 11.0917C5.82778 10.4861 4.59444 9.62778 3.48333 8.51667C2.37222 7.40556 1.51389 6.17222 0.908333 4.81667C0.302778 3.46111 0 2.08889 0 0.7C0 0.5 0.0666667 0.333333 0.2 0.2C0.333333 0.0666667 0.5 0 0.7 0H3.4C3.55556 0 3.69444 0.0527778 3.81667 0.158333C3.93889 0.263889 4.01111 0.388889 4.03333 0.533333L4.46667 2.86667C4.48889 3.04444 4.48333 3.19444 4.45 3.31667C4.41667 3.43889 4.35556 3.54444 4.26667 3.63333L2.65 5.26667C2.87222 5.67778 3.13611 6.075 3.44167 6.45833C3.74722 6.84167 4.08333 7.21111 4.45 7.56667C4.79444 7.91111 5.15556 8.23056 5.53333 8.525C5.91111 8.81944 6.31111 9.08889 6.73333 9.33333L8.3 7.76667C8.4 7.66667 8.53056 7.59167 8.69167 7.54167C8.85278 7.49167 9.01111 7.47778 9.16667 7.5L11.4667 7.96667C11.6222 8.01111 11.75 8.09167 11.85 8.20833C11.95 8.325 12 8.45556 12 8.6V11.3C12 11.5 11.9333 11.6667 11.8 11.8C11.6667 11.9333 11.5 12 11.3 12V12M2.01667 4L3.11667 2.9L2.83333 1.33333H1.35C1.40556 1.78889 1.48333 2.23889 1.58333 2.68333C1.68333 3.12778 1.82778 3.56667 2.01667 4V4M7.98333 9.96667C8.41667 10.1556 8.85833 10.3056 9.30833 10.4167C9.75833 10.5278 10.2111 10.6 10.6667 10.6333V9.16667L9.1 8.85L7.98333 9.96667V9.96667" fill="#1B1B25" />
      </svg>
    ),
  },
];

const inputBox =
  "flex h-10 items-center gap-3 rounded-[8px] bg-[#F5F2FF] px-3 shadow-sm text-[#4B4450] focus-within:ring-2 focus-within:ring-[#34005F]/30";
const inputText =
  "inter w-full bg-transparent text-[14px] leading-5 font-[400] text-[#1B1B25] outline-none placeholder:text-[#9CA3AF]";
const labelCls = "inter mb-1.5 block text-[12px] leading-4 font-[600] text-[#1B1B25]";

const EMPTY_FORM = {
  name: "", company: "", phone: "", email: "", location: "", remarks: "", channel: "whatsapp",
};

export default function EnquiryPage() {
  const { changeQty, clearCart } = useCart();

  const [items, setItems] = useState([]);
  const [cartLoading, setCartLoading] = useState(true);
  const [submitError, setSubmitError] = useState("");

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  // holds `data.confirmation` from the API response — the only source for SuccessModal
  const [confirmation, setConfirmation] = useState(null);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  /* ---------- load cart from backend ---------- */
  useEffect(() => {
    const loadCart = async () => {
      try {
        const cartData = await getCart();

        const mappedItems = (cartData?.items || [])
          .filter((item) => item.product)
          .map((item) => {
            const p = item.product;
            return {
              product: {
                id: String(p._id),
                sku: p.sku || p.label,
                name: p.label,
                description: p.description || "",
                image: p.images?.[0] || "",
                images: p.images || [],
                inStock: p.inStock,
                badge: p.availability || "",
                type: p.productTypes || [],
                unit: "Units",
              },
              qty: Number(item.quantity || 0),
            };
          })
          .filter((item) => item.qty > 0);

        setItems(mappedItems);
      } catch (error) {
        console.error("Failed to load enquiry cart:", error);
        setSubmitError("Could not load your cart. Please refresh the page.");
      } finally {
        setCartLoading(false);
      }
    };

    loadCart();
  }, []);

  const totalUnits = items.reduce((sum, i) => sum + i.qty, 0);
  const unitOf = (p) => p.unit || "Units";

  /* ---------- remove item (context + local list) ---------- */
  const removeItem = async (product, qty) => {
    try {
      await changeQty(product, -qty);
      setItems((prev) => prev.filter((i) => i.product.id !== product.id));
    } catch (error) {
      console.error("Remove item error:", error);
      setSubmitError("Could not remove the item. Please try again.");
    }
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Enter your full name";
    if (!form.company.trim()) e.company = "Enter your company name";
    if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.location.trim()) e.location = "Enter your delivery location";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
  };

  // runs only after the API returns a confirmation
  const finish = async (confirmationData) => {
    setConfirmation(confirmationData); // straight from API response
    setSent(true); // opens SuccessModal
    resetForm();
    setItems([]);
    try {
      await clearCart();
    } catch (error) {
      console.error("Clear cart error:", error);
    }
  };

  /* ---------- submit to backend ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    if (!validate() || items.length === 0) return;

    setSending(true);
    setSubmitError("");

    const payload = {
      customerName: form.name.trim(),
      companyName: form.company.trim(),
      mobileNumber: `+91${form.phone}`,
      email: form.email.trim(),
      deliveryLocation: form.location.trim(),
      requirements: form.remarks.trim(), // backend field name
      responseChannel: CHANNEL_TO_API[form.channel], // "WhatsApp" | "Email" | "Phone Call"
      items: items.map(({ product, qty }) => ({
        product: product.id,
        quantity: qty,
      })),
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // backend may return an empty / non-JSON body on errors
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit enquiry");
      }

      if (!data.success || !data.confirmation?.enquiryId) {
        throw new Error(data.message || "Enquiry submitted, but confirmation was not returned.");
      }

      await finish(data.confirmation);
    } catch (error) {
      console.error("Enquiry submission error:", error);
      setSubmitError(error.message || "Could not submit enquiry. Please try again.");
    } finally {
      setSending(false);
    }
  };

  /* ---------- success: details come only from API response ---------- */
  if (sent && confirmation) {
    return (
      <SuccessModal
        enquiryId={confirmation.enquiryId}
        lines={confirmation.itemsRequested}
        units={confirmation.totalVolume}
        submissionTime={confirmation.submissionTime}
        status={confirmation.status}
        onClose={() => {
          setSent(false);
          setConfirmation(null);
        }}
      />
    );
  }

  return (
    <main className="inter min-h-screen bg-[#F9F9FF] pb-12">
      {/* ---------- page header ---------- */}
      <div className="bg-[#F5F2FF] pb-10">
        <div className="mx-auto px-4 pt-8 sm:px-6 lg:px-10">
          <span className="inline-flex items-center shadow-sm gap-1.5 rounded bg-[#FFC703] px-2 py-1 text-[12px] font-[700] uppercase leading-4 tracking-wide text-[#6E5400]">
            <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.63333 7.66667C5.91111 7.94444 6.26111 8.075 6.68333 8.05833C7.10556 8.04167 7.41111 7.88889 7.6 7.6L11.3333 2L5.73333 5.73333C5.44444 5.93333 5.28611 6.23611 5.25833 6.64167C5.23056 7.04722 5.35556 7.38889 5.63333 7.66667V7.66667M2.06667 10.6667C1.82222 10.6667 1.59722 10.6139 1.39167 10.5083C1.18611 10.4028 1.02222 10.2444 0.9 10.0333C0.611111 9.51111 0.388889 8.96945 0.233333 8.40833C0.0777778 7.84722 0 7.26667 0 6.66667C0 5.74444 0.175 4.87778 0.525 4.06667C0.875 3.25556 1.35 2.55 1.95 1.95C2.55 1.35 3.25556 0.875 4.06667 0.525C4.87778 0.175 5.74444 0 6.66667 0C7.57778 0 8.43333 0.172222 9.23333 0.516667C10.0333 0.861111 10.7333 1.33056 11.3333 1.925C11.9333 2.51944 12.4111 3.21389 12.7667 4.00833C13.1222 4.80278 13.3056 5.65556 13.3167 6.56667C13.3278 7.17778 13.2583 7.775 13.1083 8.35833C12.9583 8.94167 12.7278 9.5 12.4167 10.0333C12.2944 10.2444 12.1306 10.4028 11.925 10.5083C11.7194 10.6139 11.4944 10.6667 11.25 10.6667H2.06667V10.6667" fill="#6E5400" />
            </svg>
            B2B Request for Quotation (RFQ) • Fast response within 2–4 business hours
          </span>

          <div className="mt-[15px] flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-[34px] font-[800] leading-[56px] tracking-[-1.2px] text-[#34005F] sm:text-[48px]">
                Send Your Enquiry
              </h1>
              <p className="mt-1 max-w-[749px] text-[16px] leading-7 text-[#4B4450] sm:text-[18px]">
                Share your operational requirements and project schedules. Our dedicated institutional
                sales engineers will compile an authentic commercial offer with tiered volume slabs and
                technical datasheets.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-[8px] border border-[#FFD400] bg-[#F5F2FF] px-4 py-2 text-[12px] leading-4">
              <span className="flex items-center font-[700] gap-1.5 text-[#1B1B25]">
                <svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.79167 11.2917L10.5 6.58333L9.3125 5.39583L5.79167 8.91667L4.04167 7.16667L2.85417 8.35417L5.79167 11.2917V11.2917M6.66667 16.6667C4.73611 16.1806 3.14236 15.0729 1.88542 13.3438C0.628472 11.6146 0 9.69444 0 7.58333V2.5L6.66667 0L13.3333 2.5V7.58333C13.3333 9.69444 12.7049 11.6146 11.4479 13.3438C10.191 15.0729 8.59722 16.1806 6.66667 16.6667V16.6667M6.66667 14.9167C8.11111 14.4583 9.30556 13.5417 10.25 12.1667C11.1944 10.7917 11.6667 9.26389 11.6667 7.58333V3.64583L6.66667 1.77083L1.66667 3.64583V7.58333C1.66667 9.26389 2.13889 10.7917 3.08333 12.1667C4.02778 13.5417 5.22222 14.4583 6.66667 14.9167V14.9167" fill="#34005F" />
                </svg>
                B2B Bulk RFQ Basket
              </span>
              <span className="h-6 w-px bg-[#CDC3D2]" />
              <span className="uppercase font-[700] text-[#34005F]">No payment required</span>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- body ---------- */}
      <div className="mx-auto px-4 pt-10 sm:px-6 lg:px-10">
        {cartLoading ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-[14px] text-[#34005F]">Loading your enquiry cart...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-[18px] font-[700] text-[#34005F]">Your enquiry cart is empty</p>
            <p className="mt-1 text-[14px] text-[#4B4450]">Add products before sending an enquiry.</p>
            {submitError && <p className="mt-3 text-sm text-red-600">{submitError}</p>}
            <Link
              to="/shop/safety-products"
              className="mt-5 inline-block rounded-lg bg-[#34005F] px-6 py-3 text-[14px] font-[600] text-white"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,550px)_minmax(0,1fr)]">
            {/* ===== LEFT: selected products ===== */}
            <aside className="overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="flex items-center justify-between bg-[#E9E6F5] px-6 py-4">
                <h2 className="flex items-center gap-2 text-[15px] font-[700] text-[#34005F]">
                  <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6.33333 12.5417L12.2083 6.66667L11.0417 5.5L6.33333 10.2083L3.95833 7.83333L2.79167 9L6.33333 12.5417V12.5417M1.66667 16.6667C1.20833 16.6667 0.815972 16.5035 0.489583 16.1771C0.163194 15.8507 0 15.4583 0 15V3.33333C0 2.875 0.163194 2.48264 0.489583 2.15625C0.815972 1.82986 1.20833 1.66667 1.66667 1.66667H5.16667C5.34722 1.16667 5.64931 0.763889 6.07292 0.458333C6.49653 0.152778 6.97222 0 7.5 0C8.02778 0 8.50347 0.152778 8.92708 0.458333C9.35069 0.763889 9.65278 1.16667 9.83333 1.66667H13.3333C13.7917 1.66667 14.184 1.82986 14.5104 2.15625C14.8368 2.48264 15 2.875 15 3.33333V15C15 15.4583 14.8368 15.8507 14.5104 16.1771C14.184 16.5035 13.7917 16.6667 13.3333 16.6667H1.66667V16.6667M1.66667 15H13.3333V3.33333H1.66667V15M7.5 2.70833C7.68056 2.70833 7.82986 2.64931 7.94792 2.53125C8.06597 2.41319 8.125 2.26389 8.125 2.08333C8.125 1.90278 8.06597 1.75347 7.94792 1.63542C7.82986 1.51736 7.68056 1.45833 7.5 1.45833C7.31944 1.45833 7.17014 1.51736 7.05208 1.63542C6.93403 1.75347 6.875 1.90278 6.875 2.08333C6.875 2.26389 6.93403 2.41319 7.05208 2.53125C7.17014 2.64931 7.31944 2.70833 7.5 2.70833V2.70833" fill="#34005F" />
                  </svg>
                  Selected Products ({items.length} {items.length === 1 ? "Item" : "Items"})
                </h2>
                <span className="rounded bg-white px-2 py-1 text-[12px] leading-4 font-[700] uppercase text-[#34005F]">
                  Active RFQ batch
                </span>
              </div>

              <div className="space-y-4 p-4">
                {items.map(({ product, qty }) => (
                  <article key={product.id} className="rounded-[8px] bg-[#F5F2FF] p-4">
                    <div className="flex gap-4">
                      <div className="h-[80px] w-[80px] shrink-0 overflow-hidden p-1 rounded-md bg-white">
                        {product.image && (
                          <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] leading-4 font-[700] text-[#4B4450]">SKU: {product.sku}</span>
                          {product.badge && (
                            <span className="rounded bg-[#E9DDFF] px-1 py-0.5 text-[12px] leading-4 font-[700] text-[#34005F]">
                              {product.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 truncate text-[20px] font-[700] leading-7 text-[#1B1B25]">{product.name}</h3>
                        <p className="mt-1 truncate text-[14px] font-[400] leading-5 text-[#4B4450]">{product.description}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-md bg-white px-2 py-1">
                      <span className="flex items-center gap-1.5 text-[12px] leading-4 font-[600] text-[#4B4450]">
                        Quantity:
                        <b className="rounded bg-[#E9DDFF] px-1 text-[13px] leading-5 font-[700] py-0.5 text-[#34005F]">
                          {qty} {unitOf(product)}
                        </b>
                      </span>
                      <span className="flex items-center gap-3 text-[12px] leading-4 font-[600]">
                        <Link to="/enquiryCart" className="flex items-center gap-1 text-[#4B4450] hover:text-[#34005F]">
                          <Pencil size={10} /> Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(product, qty)}
                          className="flex cursor-pointer items-center gap-1 text-[#BA1A1A] hover:text-red-700"
                        >
                          <Trash2 size={10} /> Remove
                        </button>
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              <div className="space-y-3 bg-[#F1EBFF] px-4 py-4">
                <div className="flex justify-between text-[14px] font-[600] leading-5 text-[#4B4450]">
                  <span>Total Catalog Items</span>
                  <b className="text-[#1B1B25] font-[700]">
                    {items.length} {items.length === 1 ? "Product" : "Products"}
                  </b>
                </div>
                <div className="flex items-center justify-between text-[14px] font-[600] leading-5 text-[#4B4450]">
                  <span>Combined Order Volume</span>
                  <b className="text-[20px] leading-7 font-[800] text-[#34005F]">{totalUnits} Units Total</b>
                </div>
                <Link
                  to="/enquiryCart"
                  className="flex items-center justify-center gap-1.5 rounded-md bg-[#E4DCF5] py-2 text-[13px] font-[700] text-[#34005F] hover:bg-[#D9CEEF]"
                >
                  <ArrowLeft size={12} /> Modify Cart Items
                </Link>
              </div>
            </aside>

            {/* ===== RIGHT: form ===== */}
            <section className="inter overflow-hidden rounded-[12px] bg-white shadow-sm">
              <div className="bg-[#F5F2FF] p-4 sm:p-6 lg:p-10">
                <h2 className="text-[24px] font-[800] leading-8 tracking-[-0.4px] text-[#34005F]">
                  Your Details &amp; Requirements
                </h2>
                <p className="mt-2 max-w-[600px] text-[14px] leading-5 font-[400] text-[#4B4450]">
                  Provide your contact and company details to receive the formal quotation with GST
                  breakout, lead time, and proforma credentials.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6 pt-6 pb-10 px-4 sm:px-10">
                <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
                  <Field label="Full Name" required error={errors.name}>
                    <div className={inputBox}>
                      <User size={14} className="shrink-0" />
                      <input className={inputText} placeholder="e.g. Rajesh Kumar" value={form.name} onChange={set("name")} />
                    </div>
                  </Field>

                  <Field label="Company / Business Name" required error={errors.company}>
                    <div className={inputBox}>
                      <Building2 size={14} className="shrink-0" />
                      <input className={inputText} placeholder="e.g. Apex Infrastructure Ltd" value={form.company} onChange={set("company")} />
                    </div>
                  </Field>

                  <Field label="Mobile Phone Number" required error={errors.phone}>
                    <div className="flex h-10 cursor-text overflow-hidden rounded-[6px] bg-[#F5F2FF] shadow-sm focus-within:ring-2 focus-within:ring-[#34005F]/30">
                      <span className="grid shrink-0 place-items-center bg-[#E9E1F8] px-4 text-[12px] font-[700] text-[#34005F]">
                        +91 (IND)
                      </span>
                      <input
                        className={`${inputText} h-full flex-1 px-3.5`}
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="98765 43210"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
                      />
                    </div>
                  </Field>

                  <Field label="Email Address (For Quote PDF)" required error={errors.email}>
                    <div className={inputBox}>
                      <Mail size={14} className="shrink-0" />
                      <input type="email" className={inputText} placeholder="procurement@apexinfra.com" value={form.email} onChange={set("email")} />
                    </div>
                  </Field>
                </div>

                <Field label="Delivery Location / City / State / Pincode" required error={errors.location}>
                  <div className={inputBox}>
                    <MapPin size={14} className="shrink-0" />
                    <input className={inputText} placeholder="e.g. Kakkanad Tech Site, Kochi, Kerala - Pin 682030" value={form.location} onChange={set("location")} />
                  </div>
                </Field>

                <div>
                  <div className="flex items-end justify-between">
                    <span className={labelCls}>Requirement Details &amp; Timeline Remarks</span>
                    <span className="inter mb-1.5 text-[12px] leading-4 font-[600] text-[#4B4450]">Optional</span>
                  </div>
                  <textarea
                    rows={3}
                    value={form.remarks}
                    onChange={set("remarks")}
                    placeholder="Specify target delivery timeline, required test certs, or customized batch requirements (e.g., Looking for bulk delivery to our Kakkanad site within 10 days. Need GST invoice and batch test certificates.)"
                    className="inter w-full resize-none shadow-sm rounded-[6px] bg-[#F1EBFF] px-4 py-[14px] text-[14px] leading-5 text-[#1B1B25] outline-none placeholder:text-[#9A93A0] focus:ring-2 focus:ring-[#34005F]/30"
                  />
                </div>

                <div className="!mt-7">
                  <span className={labelCls}>Preferred Response Channel:</span>
                  <div className="flex flex-wrap gap-2">
                    {CHANNELS.map(({ id, label, Icon }) => {
                      const active = form.channel === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setForm({ ...form, channel: id })}
                          aria-pressed={active}
                          className={`inter flex items-center cursor-pointer gap-1 rounded-full px-4 py-1 text-[12px] leading-4 font-[600] transition ${
                            active ? "bg-[#34005F] text-white" : "bg-[#EFECFB] text-[#1B1B25] hover:bg-[#E9DDFF]"
                          }`}
                        >
                          <span className={active ? "brightness-0 invert" : ""}>{Icon}</span>
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitError && (
                  <p className="!mt-7 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="disabled:cursor-not-allowed disabled:opacity-60 inter !mt-7 flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#34005F] text-[14px] font-[700] text-white transition hover:bg-[#4A0A85]"
                >
                  <Send size={16} />
                  {sending ? "Sending..." : "Submit Official Enquiry"}
                </button>

                <div className="!mt-7 rounded-lg bg-[#F5F2FF] p-4">
                  <p className="flex items-center gap-2 text-[12px] leading-4 font-[700] text-[#34005F]">
                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5.7 15.75L4.275 13.35L1.575 12.75L1.8375 9.975L0 7.875L1.8375 5.775L1.575 3L4.275 2.4L5.7 0L8.25 1.0875L10.8 0L12.225 2.4L14.925 3L14.6625 5.775L16.5 7.875L14.6625 9.975L14.925 12.75L12.225 13.35L10.8 15.75L8.25 14.6625L5.7 15.75V15.75M6.3375 13.8375L8.25 13.0125L10.2 13.8375L11.25 12.0375L13.3125 11.55L13.125 9.45L14.5125 7.875L13.125 6.2625L13.3125 4.1625L11.25 3.7125L10.1625 1.9125L8.25 2.7375L6.3 1.9125L5.25 3.7125L3.1875 4.1625L3.375 6.2625L1.9875 7.875L3.375 9.45L3.1875 11.5875L5.25 12.0375L6.3375 13.8375V13.8375M7.4625 10.5375L11.7 6.3L10.65 5.2125L7.4625 8.4L5.85 6.825L4.8 7.875L7.4625 10.5375V10.5375" fill="#34005F" />
                    </svg>
                    Your enquiry will be reviewed by our sales team. We will contact you shortly.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 text-[12px] leading-4 font-[600] text-[#4B4450]">
                    <span className="flex items-center gap-1.5 rounded bg-white px-2 py-1">
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.325 7.01458L0 3.68958L0.83125 2.85833L3.325 5.35208L8.67708 0L9.50833 0.83125L3.325 7.01458V7.01458" fill="#765B00" />
                      </svg>
                      100% Verified Quotation
                    </span>
                    <span className="flex items-center gap-1.5 rounded bg-white px-2 py-1">
                      <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.75 11.6667C1.26389 11.6667 0.850694 11.4965 0.510417 11.1562C0.170139 10.816 0 10.4028 0 9.91667V8.16667H1.75V0L2.625 0.875L3.5 0L4.375 0.875L5.25 0L6.125 0.875L7 0L7.875 0.875L8.75 0L9.625 0.875L10.5 0V9.91667C10.5 10.4028 10.3299 10.816 9.98958 11.1562C9.64931 11.4965 9.23611 11.6667 8.75 11.6667H1.75V11.6667M8.75 10.5C8.91528 10.5 9.05382 10.4441 9.16562 10.3323C9.27743 10.2205 9.33333 10.0819 9.33333 9.91667V1.75H2.91667V8.16667H8.16667V9.91667C8.16667 10.0819 8.22257 10.2205 8.33438 10.3323C8.44618 10.4441 8.58472 10.5 8.75 10.5V10.5M3.5 4.08333V2.91667H7V4.08333H3.5V4.08333M3.5 5.83333V4.66667H7V5.83333H3.5V5.83333M1.75 10.5H7V9.33333H1.16667V9.91667C1.16667 10.0819 1.22257 10.2205 1.33438 10.3323C1.44618 10.4441 1.58472 10.5 1.75 10.5V10.5" fill="#765B00" />
                      </svg>
                      GST Input Tax Credit Eligible
                    </span>
                    <span className="flex items-center gap-1.5 rounded bg-white px-2 py-1">
                      <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.91667 9.33333C2.43056 9.33333 2.01736 9.16319 1.67708 8.82292C1.33681 8.48264 1.16667 8.06944 1.16667 7.58333H0V1.16667C0 0.845833 0.114236 0.571181 0.342708 0.342708C0.571181 0.114236 0.845833 0 1.16667 0H9.33333V2.33333H11.0833L12.8333 4.66667V7.58333H11.6667C11.6667 8.06944 11.4965 8.48264 11.1562 8.82292C10.816 9.16319 10.4028 9.33333 9.91667 9.33333C9.43056 9.33333 9.01736 9.16319 8.67708 8.82292C8.33681 8.48264 8.16667 8.06944 8.16667 7.58333H4.66667C4.66667 8.06944 4.49653 8.48264 4.15625 8.82292C3.81597 9.16319 3.40278 9.33333 2.91667 9.33333V9.33333M2.91667 8.16667C3.08194 8.16667 3.22049 8.11076 3.33229 7.99896C3.4441 7.88715 3.5 7.74861 3.5 7.58333C3.5 7.41806 3.4441 7.27951 3.33229 7.16771C3.22049 7.0559 3.08194 7 2.91667 7C2.75139 7 2.61285 7.0559 2.50104 7.16771C2.38924 7.27951 2.33333 7.41806 2.33333 7.58333C2.33333 7.74861 2.38924 7.88715 2.50104 7.99896C2.61285 8.11076 2.75139 8.16667 2.91667 8.16667V8.16667M1.16667 6.41667H1.63333C1.79861 6.24167 1.98819 6.10069 2.20208 5.99375C2.41597 5.88681 2.65417 5.83333 2.91667 5.83333C3.17917 5.83333 3.41736 5.88681 3.63125 5.99375C3.84514 6.10069 4.03472 6.24167 4.2 6.41667H8.16667V1.16667H1.16667V6.41667M9.91667 8.16667C10.0819 8.16667 10.2205 8.11076 10.3323 7.99896C10.4441 7.88715 10.5 7.74861 10.5 7.58333C10.5 7.41806 10.4441 7.27951 10.3323 7.16771C10.2205 7.0559 10.0819 7 9.91667 7C9.75139 7 9.61285 7.0559 9.50104 7.16771C9.38924 7.27951 9.33333 7.41806 9.33333 7.58333C9.33333 7.74861 9.38924 7.88715 9.50104 7.99896C9.61285 8.11076 9.75139 8.16667 9.91667 8.16667V8.16667M9.33333 5.25H11.8125L10.5 3.5H9.33333V5.25V5.25" fill="#765B00" />
                      </svg>
                      Kerala &amp; Pan-India Dispatch
                    </span>
                  </div>
                </div>
              </form>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}

/* small helper: label + input + error text */
function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className={labelCls}>
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-[10px] font-[600] text-red-600">{error}</span>}
    </label>
  );
}