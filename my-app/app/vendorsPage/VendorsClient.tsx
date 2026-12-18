"use client";
import { useState } from "react";
import type { vendors as vendorsTable } from "@/app/db/schema";
import type { InferSelectModel } from "drizzle-orm";

type Vendors = InferSelectModel<typeof vendorsTable>

type VendorsProps = {
  vendors: Vendors[]
};
export default function VendorsClient({ vendors }: VendorsProps) {
  
  const [regions] = useState(["All", "Americas", "Europe", "Asia", "MENA"]);
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [searchedVendor, setSearchedVendor] = useState("");

  // Corrected parameter name and type
  const handleSelectRegion = (region: string) => {
    setSelectedRegion((prev) => (prev === region ? "All" : region));
  };

  const filtered = vendors.filter((v) => {
    const matchesRegion = selectedRegion === "All" || v.region === selectedRegion;
    const query = searchedVendor.toLowerCase();
    const matchesSearch =
      v.name.toLowerCase().includes(query) ||
      v.description.toLowerCase().includes(query) ||
      v.country.toLowerCase().includes(query);
    return matchesRegion && matchesSearch;
  });

  function getInitials(name: string, maxInitials = 2): string {
    if (!name) return "";
    return name
      .trim()
      .split(/\s+/)
      .map((word) => word[0]?.toUpperCase())
      .filter(Boolean)
      .slice(0, maxInitials)
      .join("");
  }
  return (
    <div className="col-span-full min-w-0 flex flex-col gap-6 lg:col-start-4 lg:col-end-9 xl:col-start-4 xl:col-end-13">
      <div className="flex flex-wrap gap-2">
        {regions.map((r) => {
          const active = selectedRegion === r;
          return (
            <button
              key={r}
              onClick={() => handleSelectRegion(r)}
              className={`py-1.5 px-4 rounded-2xl text-xs ${active
                ? "bg-foreground text-background ring-1 ring-foreground font-semibold"
                : "bg-surface text-muted-foreground hover:text-foreground ring-1 ring-border"
                }`}
            >
              {r}
            </button>
          );
        })}
      </div>

      <div className="relative w-full">
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          width="16"
          height="16"
          className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.45 4.39l3.08 3.08a.75.75 0 11-1.06 1.06l-3.08-3.08A7 7 0 012 9z"
            clipRule="evenodd"
          />
        </svg>
        <input
          id="search-vendor"
          aria-label="Search Vendors"
          className="bg-surface text-foreground placeholder:text-muted-foreground rounded-2xl w-full py-3 pl-9 pr-3 text-sm focus:outline-none ring-1 ring-border"
          type="text"
          value={searchedVendor}
          onChange={(e) => setSearchedVendor(e.target.value)}
          placeholder="Search vendors"
        />
      </div>

      <div className="bg-surface overflow-x-auto rounded-2xl overflow-hidden min-w-0 ring-1 ring-border">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface border-b border-border text-xs uppercase tracking-wider text-muted-foreground font-medium">
              <th className="py-4 px-4">VENDOR</th>
              <th className="py-4 px-4">COUNTRY</th>
              <th className="py-4 px-4">PAYMENT</th>
              <th className="py-4 px-4">TRUST</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-sm">
            {filtered.map((v) => (
              <tr key={v.name} className="hover:bg-surface-elevated/50 transition-colors">
                <td className="py-4 px-4 min-w-70 max-w-xs">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center bg-surface-elevated text-xs font-semibold text-white ring-1 ring-border">
                      {getInitials(v.name)}
                    </span>
                    <div className="flex flex-col">
                      <div className="font-medium text-foreground">{v.name}</div>
                      <div className="text-xs text-muted-foreground">{v.description}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-muted-foreground whitespace-nowrap">{v.country}</td>
                <td className="py-4 px-4 text-muted-foreground whitespace-nowrap">{v.paymentMethods}</td>
                <td className="py-4 px-4 text-left whitespace-nowrap">
                  <span className={`inline-block text-xs border border-border px-2.5 py-1 rounded-md font-medium ${v.trustTier === "Trusted" ? "bg-background text-gold" : "bg-background text-muted-foreground"
                    }`}>
                    {v.trustTier}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="py-8 text-center text-xs whitespace-nowrap">
                  No vendors match your search criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}