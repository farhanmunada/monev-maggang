"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function CustomSelect({
  value = "",
  onChange,
  options = [],
  placeholder = "Pilih opsi",
  ariaLabel = "Pilih opsi",
  className = "",
  triggerClassName = "",
  align = "right",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const normalizedOptions = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  const activeOption = normalizedOptions.find((o) => o.value === value);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex items-center justify-between gap-2 h-9 px-3.5 rounded-xl bg-white text-[#09090b] text-xs font-medium shadow-[0_2px_10px_rgba(9,9,11,0.06)] hover:shadow-[0_4px_14px_rgba(0,87,255,0.14)] hover:text-[#0057FF] focus:outline-none focus:ring-2 focus:ring-[#0057FF]/25 transition-[color,box-shadow] duration-150 cursor-pointer ${triggerClassName}`}
      >
        <span className="truncate">{activeOption ? activeOption.label : placeholder}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#71717a] shrink-0 transition-transform duration-150 ${
            isOpen ? "rotate-180 text-[#0057FF]" : ""
          }`}
          strokeWidth={1.5}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={`absolute top-full mt-2 ${
            align === "right" ? "left-0 sm:left-auto sm:right-0" : "left-0"
          } min-w-[240px] w-full sm:w-64 max-w-[calc(100vw-2.5rem)] max-h-72 overflow-y-auto rounded-2xl bg-white p-1.5 shadow-[0_16px_40px_rgba(9,9,11,0.14)] z-50`}
        >
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-[#2BFF75] text-[#09090b] font-semibold"
                    : "text-[#09090b] hover:bg-[#eff4ff] hover:text-[#0057FF]"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
