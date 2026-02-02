"use client";

import { Button } from "@/components/ui/button";

const sectionTabs = [
  "Overview",
  "Market",
  "Zoning",
  "Environmental",
  "Infrastructure",
  "Ownership",
  "Municipal Insights",
];

interface ParcelHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function ParcelHeader({ activeTab, onTabChange }: ParcelHeaderProps) {
  return (
    <div className="border-b border-border bg-card px-6 py-3 shrink-0">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-lg font-semibold">
            Parcel ID: 5264 001{" "}
            <span className="text-muted-foreground cursor-pointer">&#x1F517;</span>
          </h1>
          <p className="text-xs text-muted-foreground">Gwinnett County, GA</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="text-xs">
            Share Site
          </Button>
        </div>
      </div>
      <nav className="flex items-center gap-1">
        {sectionTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              activeTab === tab
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  );
}
