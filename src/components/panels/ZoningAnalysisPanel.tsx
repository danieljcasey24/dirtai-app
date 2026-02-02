"use client";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function ZoningAnalysisPanel() {
  return (
    <div className="flex flex-col gap-4 p-4 overflow-y-auto h-full">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-sm font-semibold">Zoning Analysis</h2>
          <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px]">Auto</Badge>
        </div>
        <p className="text-xs text-muted-foreground">Target Zoning</p>
        <div className="mt-2 px-3 py-2 bg-muted rounded-md text-xs text-muted-foreground">
          Compare multiple options on the chart to the right, and select your
          target to refine the proposed development analysis.
        </div>
      </div>

      <Separator />

      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold">Current Zoning</h3>
          <button className="text-[10px] text-muted-foreground">&#x25BC;</button>
        </div>
        <div className="mt-1.5 text-sm font-semibold">R-200 <span className="font-normal text-muted-foreground">Rural Agricultural</span></div>
        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
          The property was zoned R-200 (rural agricultural) in 1992. The intent
          of this zoning is to preserve rural character by supporting agriculture,
          and estate-style residential lots of 2+ ac. R-200 restricts commercial
          development that requires public utilities.
        </p>
        <p className="text-[10px] text-muted-foreground mt-2 italic">
          Data source last updated: 01/25/2025, 12:51 PM
        </p>
      </div>

      <Separator />

      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold">Existing Overlays (1)</h3>
          <button className="text-[10px] text-muted-foreground">&#x25BC; &#x25B2;</button>
        </div>
        <div className="mt-3 space-y-3">
          <OverlayItem
            title="Scenic Corridor Overlay"
            description="The subject property is impacted by a Scenic Corridor Overlay, with additional design and setback requirements."
          />
          <OverlayItem
            title="Buffer & Landscaping"
            description="A 100-foot landscape buffer shall be maintained along SR (M), measured from the right-of-way line."
          />
          <OverlayItem
            title="Building Setbacks & Orientation"
            description=""
          />
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-xs font-semibold mb-3">Rezoning Options</h3>
        <div className="text-[10px] text-muted-foreground mb-2 flex items-center gap-4">
          <span>Top Options (4)</span>
          <span>All Options</span>
        </div>
        <div className="text-[10px] text-muted-foreground mb-3">&#x25BC; Likelihood Factors</div>
        <div className="flex gap-2">
          {["R-100", "R-TH", "R-LL", "R-75"].map((zone) => (
            <div
              key={zone}
              className="flex-1 px-3 py-2 rounded-md border border-border text-center text-xs font-semibold hover:border-emerald-500 cursor-pointer transition-colors"
            >
              {zone}
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-1.5 text-[10px]">
          <FactorRow label="Adjacent Conditions" value="Matching" />
          <FactorRow label="Neighboring Parcels of this code" value="High" />
          <FactorRow label="Property Setbacks" value="Moderate" />
          <FactorRow label="Buffer Requirements" value="Standard" />
        </div>
      </div>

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

function OverlayItem({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="text-rose-500 text-xs">&#x25CF;</span>
        <span className="text-xs font-medium">{title}</span>
      </div>
      {description && (
        <p className="text-[10px] text-muted-foreground mt-1 ml-4">{description}</p>
      )}
    </div>
  );
}

function FactorRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
