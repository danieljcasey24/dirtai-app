"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

const tabs = [
  { id: "5264-001", label: "5264 001 (Gwinnett County)", active: true },
  { id: "5363-003", label: "5363 003 (Gwinnett County)" },
  { id: "5243-009", label: "5243 009 (Gwinnett County)" },
];

export function TopNav() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-4 h-12 shrink-0">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-emerald-500 rounded-sm flex items-center justify-center text-xs font-bold text-white">
            d
          </div>
          <span className="font-semibold text-sm">dirtai</span>
        </div>
        <div className="flex items-center gap-1 ml-4">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs cursor-pointer ${
                tab.active
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>{tab.label}</span>
              <button className="text-muted-foreground hover:text-foreground ml-1">
                &times;
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs">
          + New Site Analysis
        </Button>
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <Sun className="h-4 w-4 hidden dark:block" />
          <Moon className="h-4 w-4 block dark:hidden" />
        </button>
        <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-xs font-bold text-white">
          DC
        </div>
      </div>
    </header>
  );
}
