
import { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  Layers,
} from "lucide-react";

import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getAllBrands,
  createBrand,
  updateBrand,
  deleteBrand,
} from "../../../Api/adminApi";

const BRASS = "#C9A04A";
const INK = "#0D141B";
const FONT =
  "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

const inp =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#C9A04A] focus:ring-4 focus:ring-[#C9A04A]/15";

/* ───────── Shared modal shell ───────── */

function Modal({ title, onClose, onSubmit, submitLabel, children }) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">{children}</div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg cursor-pointer border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            className="rounded-lg px-5 py-2.5 text-sm cursor-pointer font-bold"
            style={{ background: BRASS, color: INK }}
          >
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ───────── Shared row actions ───────── */

function RowActions({
  id,
  name,
  confirmId,
  setConfirmId,
  onEdit,
  onDelete,
}) {
  if (confirmId === id) {
    return (
      <div className="flex items-center justify-end gap-1">
        <button
          onClick={() => onDelete(id)}
          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white"
        >
          Delete
        </button>

        <button
          onClick={() => setConfirmId(null)}
          className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        onClick={onEdit}
        aria-label={`Edit ${name}`}
        className="rounded-lg p-2 cursor-pointer text-slate-500 hover:bg-slate-100 hover:text-slate-900"
      >
        <Pencil size={16} />
      </button>

      <button
        onClick={() => setConfirmId(id)}
        aria-label={`Delete ${name}`}
        className="rounded-lg p-2 cursor-pointer text-slate-500 hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

/* ───────── Shared toolbar ───────── */

function Toolbar({ q, setQ, label, onAdd }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1 sm:max-w-sm">
        <Search
          size={16}
          className="absolute left-3.5 top-3 text-slate-400"
        />

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${label}s`}
          aria-label={`Search ${label}s`}
          className={inp + " pl-10"}
        />
      </div>

      <button
        onClick={onAdd}
        className="flex items-center cursor-pointer justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-white sm:ml-auto"
        style={{ background: INK }}
      >
        <Plus size={16} color={BRASS} />
        Add {label}
      </button>
    </div>
  );
}

/* ───────── Categories: name + image ───────── */

function CategoryModal({ initial, onSave, onClose }) {
  const [f, setF] = useState(initial);

  const pick = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const r = new FileReader();

    r.onload = () => setF((p) => ({ ...p, image: r.result }));

    r.readAsDataURL(file);
  };

  return (
    <Modal
      title={initial._id ? "Edit category" : "Add category"}
      submitLabel={initial._id ? "Save changes" : "Add category"}
      onClose={onClose}
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ ...f, name: f.name.trim() });
      }}
    >
      <label className="flex cursor-pointer items-center gap-4 rounded-lg border border-dashed border-slate-300 p-3 hover:border-[#C9A04A]">
        <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100 text-slate-400">
          {f.image ? (
            <img
              src={f.image}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus size={22} />
          )}
        </span>

        <span className="text-sm">
          <b className="font-semibold">Category image</b>
          <br />
          <span className="text-slate-500">
            Click to upload (JPG or PNG)
          </span>
        </span>

        <input
          type="file"
          accept="image/*"
          onChange={pick}
          className="hidden"
        />
      </label>

      <div>
        <label
          htmlFor="cn"
          className="mb-1.5 block text-sm font-semibold"
        >
          Category name
        </label>

        <input
          id="cn"
          required
          autoFocus
          value={f.name}
          onChange={(e) => setF({ ...f, name: e.target.value })}
          className={inp}
        />
      </div>
    </Modal>
  );
}

function CategoriesContent() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const fetchCategories = async () => {
    try {
      const data = await getAllCategories();
      setItems(data);
    } catch (error) {
      alert("Failed to load categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const list = items.filter((x) =>
    x.name.toLowerCase().includes(q.toLowerCase())
  );

  const save = async (x) => {
    try {
      if (x._id) {
        await updateCategory(x._id, {
          name: x.name,
          image: x.image,
        });
      } else {
        await createCategory({
          name: x.name,
          image: x.image,
        });
      }

      await fetchCategories();
      setModal(null);
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to save category"
      );
    }
  };

  const remove = async (id) => {
    try {
      await deleteCategory(id);
      await fetchCategories();
      setConfirmId(null);
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to delete category"
      );
    }
  };

  return (
    <div className="w-full">
      <Toolbar
        q={q}
        setQ={setQ}
        label="category"
        onAdd={() => setModal({ name: "", image: "" })}
      />

      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-5">
        {list.map((x) => (
          <div
            key={x._id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
           <div className="relative h-36 w-full overflow-hidden bg-slate-100 text-slate-300">
  {x.image ? (
    <img
      src={x.image}
      alt={x.name}
      className="absolute inset-0 h-full w-full object-cover"
    />
  ) : (
    <div className="grid h-full place-items-center">
      <Layers size={34} />
    </div>
  )}
</div>

            <div className="flex items-center gap-2 p-4">
              <p className="min-w-0 flex-1 truncate font-bold">
                {x.name}
              </p>

              <RowActions
                id={x._id}
                name={x.name}
                confirmId={confirmId}
                setConfirmId={setConfirmId}
                onEdit={() => setModal(x)}
                onDelete={remove}
              />
            </div>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <p className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No categories found.
        </p>
      )}

      {modal && (
        <CategoryModal
          initial={modal}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

/* ───────── Brands: name only ───────── */

function BrandsContent() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const fetchBrands = async () => {
    try {
      const data = await getAllBrands();
      setItems(data);
    } catch (error) {
      alert("Failed to load brands");
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const list = items.filter((x) =>
    x.name.toLowerCase().includes(q.toLowerCase())
  );

  const save = async (x) => {
    try {
      if (x._id) {
        await updateBrand(x._id, {
          name: x.name,
        });
      } else {
        await createBrand({
          name: x.name,
        });
      }

      await fetchBrands();
      setModal(null);
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to save brand"
      );
    }
  };

  const remove = async (id) => {
    try {
      await deleteBrand(id);
      await fetchBrands();
      setConfirmId(null);
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to delete brand"
      );
    }
  };

  return (
    <div className="w-full">
      <Toolbar
        q={q}
        setQ={setQ}
        label="brand"
        onAdd={() => setModal({ name: "" })}
      />

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <ul className="divide-y divide-slate-100">
          {list.map((x) => (
            <li
              key={x._id}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/60"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-sm font-extrabold text-slate-500">
                {x.name[0]}
              </span>

              <p className="min-w-0 flex-1 truncate text-sm font-semibold">
                {x.name}
              </p>

              <RowActions
                id={x._id}
                name={x.name}
                confirmId={confirmId}
                setConfirmId={setConfirmId}
                onEdit={() => setModal(x)}
                onDelete={remove}
              />
            </li>
          ))}
        </ul>

        {list.length === 0 && (
          <p className="p-10 text-center text-sm text-slate-500">
            No brands found.
          </p>
        )}
      </div>

      {modal && (
        <BrandModal
          initial={modal}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

/* ───────── Brand modal ───────── */

function BrandModal({ initial, onSave, onClose }) {
  const [name, setName] = useState(initial.name);

  return (
    <Modal
      title={initial._id ? "Edit brand" : "Add brand"}
      submitLabel={initial._id ? "Save changes" : "Add brand"}
      onClose={onClose}
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ ...initial, name: name.trim() });
      }}
    >
      <div>
        <label
          htmlFor="bn"
          className="mb-1.5 block text-sm font-semibold"
        >
          Brand name
        </label>

        <input
          id="bn"
          required
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inp}
        />
      </div>
    </Modal>
  );
}

/* ───────── Page ───────── */

export default function AdminBrandsCategories() {
  const [tab, setTab] = useState("categories");

  return (
    <div
      className="flex min-h-screen bg-[#F6F4EF] text-slate-900"
      style={{ fontFamily: FONT }}
    >
      <Sidebar />

      <div className="mb-24 min-w-0 flex-1 px-4 py-4 sm:px-8 lg:mb-0 lg:py-5">
        <div className="mt-6 w-full">
          <div className="mb-5">
            <h1 className="text-2xl font-bold tracking-tight">
              Brands &amp; Categories
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Organise your products by category and manage the brands you stock.
            </p>
          </div>

          <div className="mb-6 inline-flex gap-1 rounded-lg border border-slate-200 bg-white p-1">
            {[["categories", "Categories"], ["brands", "Brands"]].map(
              ([id, label]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`rounded-md px-5 py-2 cursor-pointer text-sm font-semibold transition ${
                    tab === id
                      ? "bg-[#0D141B] text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {label}
                </button>
              )
            )}
          </div>

          {/* Both stay mounted so changes are kept when switching tabs */}
          <div className={tab === "categories" ? "" : "hidden"}>
            <CategoriesContent />
          </div>

          <div className={tab === "brands" ? "" : "hidden"}>
            <BrandsContent />
          </div>
        </div>
      </div>
    </div>
  );
}
