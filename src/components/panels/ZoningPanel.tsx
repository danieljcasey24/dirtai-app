"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function ZoningPanel() {
  return (
    <div className="flex flex-col gap-4 p-4 overflow-y-auto h-full">
      <div>
        <h2 className="text-sm font-semibold mb-1">Proposed Development</h2>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl font-bold">R-100</span>
          <Badge variant="outline" className="text-[10px]">Target Zoning</Badge>
        </div>
        <button className="text-xs text-emerald-500 hover:underline">Compare Zoning</button>
      </div>

      <Separator />

      <div className="grid grid-cols-2 gap-3">
        <StatCard icon="📐" value="162 Buildable Acres" sub="181 Gross Acres" />
        <StatCard icon="🏠" value="Single Family Homes" sub="Target Product Type" />
        <StatCard icon="📊" value="672 Lots" sub="Estimated Lots" />
        <StatCard icon="📏" value="4.1 Units / Buildable Acre" sub="Est Gross / Buildable Acre" />
      </div>

      <Separator />

      <div>
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-xs font-semibold">Top Risks</h3>
          <Badge variant="destructive" className="text-[10px]">3</Badge>
          <h3 className="text-xs font-semibold ml-2">Top Opportunities</h3>
          <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px]">2</Badge>
        </div>

        <div className="flex flex-col gap-2">
          <RiskItem
            severity="warning"
            title="In-Stream Crossings Found"
            description="3 roadway area in departure across 4 yards increasing wet creek crossing"
          />
          <RiskItem
            severity="warning"
            title="Severe Topography"
            description="~8% of total buildable topography with grades >15%"
          />
          <RiskItem
            severity="error"
            title="Flood Zone"
            description="FEMA Zone AE affects portions of the site"
          />
        </div>
      </div>

      <Separator />

      {/* Stats table */}
      <div className="text-xs space-y-1.5">
        <StatRow label="Gross Acreage" value="206 acres" bar={100} />
        <StatRow label="Net Environmental Constraints" value="86°" bar={37} accent="rose" />
        <StatRow label="Wetlands" value="4.1 ac" bar={8} accent="cyan" />
        <StatRow label="Streams" value="1.3 ac" bar={5} accent="cyan" />
        <StatRow label="Setback Buffer" value="18.4 ac" bar={15} accent="amber" />
        <StatRow label="Steep Slopes" value="0 ac" bar={0} />
        <StatRow label="Flood Plain FEMA" value="70.6 ac" bar={34} accent="rose" />
        <StatRow label="Property Setbacks" value="41.6 ac" bar={20} accent="amber" />
        <StatRow label="Min. Open Space Req" value="41.6 ac" bar={20} accent="emerald" />
        <StatRow label="Infrastructure Constraints" value="M/I" bar={5} accent="purple" />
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

function StatCard({ icon, value, sub }: { icon: string; value: string; sub: string }) {
  return (
    <Card className="bg-muted/50 border-border">
      <CardContent className="p-3">
        <div className="text-lg mb-1">{icon}</div>
        <div className="text-xs font-semibold">{value}</div>
        <div className="text-[10px] text-muted-foreground">{sub}</div>
      </CardContent>
    </Card>
  );
}

function RiskItem({ severity, title, description }: { severity: "warning" | "error"; title: string; description: string }) {
  return (
    <div className="flex items-start gap-2 text-xs">
      <span className={severity === "error" ? "text-rose-500" : "text-amber-500"}>&#x26A0;</span>
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-muted-foreground">{description}</div>
      </div>
    </div>
  );
}

function StatRow({ label, value, bar, accent = "foreground" }: { label: string; value: string; bar: number; accent?: string }) {
  const colorMap: Record<string, string> = {
    foreground: "bg-foreground/30",
    rose: "bg-rose-500/50",
    cyan: "bg-cyan-500/50",
    amber: "bg-amber-500/50",
    emerald: "bg-emerald-500/50",
    purple: "bg-purple-500/50",
  };
  return (
    <div className="flex items-center gap-2">
      <span className="w-40 text-muted-foreground truncate">{label}</span>
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${colorMap[accent]}`} style={{ width: `${bar}%` }} />
      </div>
      <span className="w-16 text-right font-medium">{value}</span>
    </div>
  );
}
