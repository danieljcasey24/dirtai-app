"use client";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export function InfrastructurePanel() {
  return (
    <div className="flex flex-col gap-4 p-4 overflow-y-auto h-full">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-sm font-semibold">Infrastructure Analysis</h2>
          <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px]">Live Data</Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          The site is serviceable, with multiple access points offering strong
          connectivity and reliable water service from adjacent 12&quot; mains. Sewer access
          is available 40 ft from the southwest boundary, but the uphill condition will
          likely require a pump station. A 30&apos; utility easement along the western
          boundary encumbers ~5 acres, with a net yield loss of about 2.5 acres.
        </p>
      </div>

      <Separator />

      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-emerald-500">&#x25CF;</span>
          <h3 className="text-xs font-semibold">Site Access</h3>
          <span className="text-[10px] text-muted-foreground">&#x25BC; &#x25B2;</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          There is direct access to the western portion of the subject property
          via public right of way along Camp Chapel Road (Major Arterial). There
          are additional access points to the north along Growser Road (Major
          Arterial) and a small segment on the southeast along Lake Edwards
          Road (Major Arterial).
        </p>
        <p className="text-[10px] text-muted-foreground italic mt-2">
          Data source last updated: 01/24/2025, 12:01 PM
        </p>
      </div>

      <Separator />

      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-emerald-500">&#x25CF;</span>
          <h3 className="text-xs font-semibold">Sewer Analysis</h3>
          <span className="text-[10px] text-muted-foreground">&#x25BC; &#x25B2;</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3">
          The nearest sewer main is 40 ft off the property&apos;s boundary where the
          southeast portion of the parcel meets along Chapel Road. It is 12&quot; in
          diameter and 18&apos; deep. The site is uphill, so a pump station may be
          required.
        </p>
        <div className="space-y-2 text-xs">
          <InfraRow label="Distance to sewer" value="40 ft" />
          <InfraRow label="Size of main line" value="12 inch" />
          <InfraRow label="Depth to sewer" value="18 ft" />
          <InfraRow label="Pump station required" value="Recommended" highlight />
        </div>
      </div>

      <Separator />

      {/* Constraint legend chips */}
      <div className="flex flex-wrap gap-2">
        <ConstraintChip label="Stormwater Buffer" color="bg-cyan-500" value="~ 0 acres" />
        <ConstraintChip label="Utility Easements" color="bg-amber-500" value="~ 5 acres" />
        <ConstraintChip label="Water" color="bg-blue-500" value="available" />
        <ConstraintChip label="Sewer" color="bg-purple-500" value="available" />
        <ConstraintChip label="Net Constraints*" color="bg-rose-500" value="~ 5 acres" />
      </div>

      <div className="flex items-center gap-2 text-xs">
        <span className="text-muted-foreground">&#x25CF; Net Infrastructure Constraints</span>
        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-[1.7%] bg-emerald-500 rounded-full" />
        </div>
        <span className="text-muted-foreground">5 acres</span>
        <span className="font-medium">1.7%</span>
      </div>

      <Button variant="outline" size="sm" className="text-xs w-fit">
        See Full Calculation
      </Button>

      {/* Chat widget */}
      <div className="mt-auto pt-4">
        <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
          <span className="text-emerald-500 text-sm">&#x1F4AC;</span>
          <span className="text-xs text-muted-foreground">Ask a question about this site...</span>
        </div>
      </div>
    </div>
  );
}

function InfraRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-medium ${highlight ? "text-amber-500" : ""}`}>{value}</span>
    </div>
  );
}

function ConstraintChip({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-border text-[10px]">
      <span className={`w-2 h-2 rounded-full ${color}`} />
      <span className="font-medium">{label}</span>
      <span className="text-muted-foreground">{value}</span>
    </div>
  );
}
