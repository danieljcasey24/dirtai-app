"use client";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export function EnvironmentalPanel() {
  return (
    <div className="flex flex-col gap-4 p-4 overflow-y-auto h-full">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-sm font-semibold">Environmental Analysis</h2>
          <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px]">Auto-Generated</Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          ~264 ac with 200 ac developable and a strong buildable core roughly 70-
          75% +15% slope, 5-8% at 20-31%, and ~20%, 25% constrained on the SW/
          SE edges. Palm Creek + near tributaries with firm FEMA/E marks along
          channels. FEMA Zone AE spans ~8-12% with BFEs ~901-908 ft. Place open
          space, stormwater, and crossings around All-stream corridors and steep
          edges to preserve yield.
        </p>
      </div>

      <Separator />

      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-rose-500">&#x25CF;</span>
          <h3 className="text-xs font-semibold">Flood Zone</h3>
          <span className="text-[10px] text-muted-foreground">&#x25BC; &#x25B2;</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          FEMA Zone AE follows Palm Creek and two tributaries through the
          tract separating the area into three distinct subareas/ons. 6.5% of the
          parcel lies in the mapped 1% annual-chance floodplain, which
          prohibits new construction or requires the lowest floor of a home to
          be &gt; 3 ft above BFE.
        </p>
      </div>

      <div className="space-y-2 text-xs">
        <FloodRow label="Restricted flood zone 1" value="AE" />
        <FloodRow label="Flood zone 1 buffer" value="Not required in zoning" note />
        <FloodRow label="Flood zone 1 area with buffer" value="4 ac" />
        <FloodRow label="Restricted flood zone 2" value="0" />
        <FloodRow label="Flood zone 2 buffer" value="Not required in zoning" note />
        <FloodRow label="Flood zone 2 area with buffer" value="3 ac" />
        <FloodRow label="Floodway" value="" />
        <FloodRow label="Base flood elevation" value="895 to 908 ft" />
        <FloodRow label="Floodplain overlay" value="None found" />
      </div>

      <p className="text-[10px] text-muted-foreground italic">
        Data source last updated: 10/24/2025, 12:01 PM
      </p>

      <Separator />

      {/* Constraint legend chips */}
      <div className="flex flex-wrap gap-2">
        <ConstraintChip label="Wetlands + Streams" value="~80 acres" color="bg-cyan-500" />
        <ConstraintChip label="Flood Plain" value="~ 26.4 acres" color="bg-rose-500" />
        <ConstraintChip label="Severe Topography" value="~ 17.6 acres" color="bg-amber-500" />
        <ConstraintChip label="Net Constraints*" value="~ 96 acres*" color="bg-purple-500" />
      </div>

      <div className="flex items-center gap-2 text-xs">
        <span className="text-muted-foreground">&#x25CF; Net Environmental Constraints</span>
        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-[12%] bg-rose-500/50 rounded-full" />
        </div>
        <span className="text-muted-foreground">96 acres</span>
        <span className="font-medium">12.4%</span>
      </div>

      <Button variant="outline" size="sm" className="text-xs w-fit">
        See Full Buildable Area Calculation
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

function FloodRow({ label, value, note }: { label: string; value: string; note?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-medium ${note ? "text-emerald-500" : ""}`}>{value || "—"}</span>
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
