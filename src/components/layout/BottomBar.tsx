"use client";

export function BottomBar() {
  return (
    <div className="flex items-center justify-between border-t border-border bg-card px-6 h-10 shrink-0 text-xs">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Proposed Development</span>
          <span className="text-foreground font-medium">&#x2714;</span>
        </div>
        <div>
          <span className="font-semibold">R-100</span>
          <span className="text-muted-foreground ml-1">Target Zoning</span>
        </div>
        <div>
          <span className="font-semibold">162 Acres</span>
          <span className="text-muted-foreground ml-1">Net Buildable Area</span>
        </div>
        <div>
          <span className="font-semibold">672 Lots</span>
          <span className="text-muted-foreground ml-1">@ 10,500 SF Lots</span>
        </div>
      </div>
      <div>
        <span className="font-semibold">Single Family Detached</span>
        <span className="text-muted-foreground ml-1">Target Product Type</span>
      </div>
    </div>
  );
}
