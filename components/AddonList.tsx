"use client";
import { useState } from "react";

const PREVIEW = 5; // rows shown on phones before "Show all"

/** Add-ons list. On phones only the first rows show, the rest sit behind a button. */
export default function AddonList({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="addons" data-reveal>
      <div className={`list${open ? "" : " collapsed"}`} id="addon-rows">
        {items.map(([name, price]) => (
          <div className="row" key={name}><span>{name}</span><span>{price}</span></div>
        ))}
      </div>
      {items.length > PREVIEW && (
        <button type="button" className="more-btn" aria-expanded={open} aria-controls="addon-rows" onClick={() => setOpen((o) => !o)}>
          {open ? "Show fewer add-ons" : `Show all ${items.length} add-ons`}
        </button>
      )}
    </div>
  );
}
