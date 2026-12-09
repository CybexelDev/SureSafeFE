
import { SlidersHorizontal, X } from "lucide-react";

/**
 * Desktop (lg+): sticky sidebar.
 * Below lg: slide-in drawer controlled by `open` / `onClose`.
 */
export default function FilterSidebar({
  filters = {},
  groups = [],
  open,
  onClose,
  onToggle,
  onApply,
  onClear,
  onReset,
}) {
  return (
    <>
      {/* Overlay (mobile / tablet only) */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="Product filters"
        className={`fixed inset-y-0 left-0 pb-6 z-50 w-[85%] max-w-[320px] bg-white shadow-xl transition-transform duration-200
          lg:sticky lg:top-4 lg:z-auto lg:max-h-auto lg:w-[325px] lg:max-w-none lg:shrink-0 lg:translate-x-0 lg:self-start lg:rounded-[12px] lg:shadow-sm
          ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center bg-[#F5F2FF99] pt-6 pb-2 px-6 justify-between">
          <h2 className="flex items-center inter gap-1 text-[20px] font-[600] leading-7 text-[#34005F]">
            <SlidersHorizontal size={15} />
            Filter Products
          </h2>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onReset}
              className="text-[12px] font-[600] inter leading-4 text-[#4B4450] hover:underline"
            >
              Reset
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="grid h-7 w-7 place-items-center rounded-full bg-gray-100 lg:hidden"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Groups */}
        {groups.map((group) => (
          <fieldset key={group.key} className="px-6 py-4">
            <legend className="float-left mb-2 inter leading-5 w-full text-[14px] font-[600] uppercase tracking-[0.7px] text-[#1B1B25]">
              {group.label}
            </legend>

            <ul className="clear-both space-y-1">
              {(Array.isArray(group.options) ? group.options : []).map(
                (opt) => {
                  const optionValue =
                    typeof opt === "object" && opt !== null
                      ? opt.id
                      : opt;

                  const optionLabel =
                    typeof opt === "object" && opt !== null
                      ? opt.name
                      : opt;

                  const id = `${group.key}-${optionValue}`;
                  const selectedValues = filters[group.key] || [];

                  return (
                    <li key={optionValue}>
                      <label
                        htmlFor={id}
                        className="flex cursor-pointer items-center inter gap-2 leading-5 text-[14px] text-[#4B4450]"
                      >
                        <input
                          id={id}
                          type="checkbox"
                          checked={selectedValues.includes(optionValue)}
                          onChange={() =>
                            onToggle(group.key, optionValue)
                          }
                          className="h-4 w-4 rounded-[2.5px] border-[#767676] accent-[#4B0082]"
                        />
                        {optionLabel}
                      </label>
                    </li>
                  );
                }
              )}
            </ul>
          </fieldset>
        ))}

        {/* Actions */}
        <div className="mt-5 px-6 inter space-y-2">
          <button
            type="button"
            onClick={onApply}
            className="h-9 w-full cursor-pointer rounded-[8px] bg-[#34005F] leading-5 text-[14px] font-[500] text-white transition hover:bg-[#4B0082]"
          >
            Apply Filters
          </button>

          <button
            type="button"
            onClick={onClear}
            className="h-9 w-full rounded-[8px] cursor-pointer bg-[#F1EBFF] text-[14px] font-[600] leading-5 text-[#1B1B25] transition hover:bg-[#E4D8FF]"
          >
            Clear All
          </button>
        </div>
      </aside>
    </>
  );
}
