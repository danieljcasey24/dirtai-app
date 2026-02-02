"use client";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function MunicipalPanel() {
  return (
    <div className="flex flex-col gap-4 p-4 overflow-y-auto h-full">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-sm font-semibold">Municipal Insights</h2>
          <Badge className="bg-emerald-500/20 text-emerald-400 text-[10px]">Live Data</Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          This municipality is developer-friendly for disciplined applicants. The board
          likes growth, but only where infrastructure and mitigation match. Projects
          framed as partnerships (i.e. adding turn lanes, buffers, or workforce housing)
          are less likely to encounter as much friction. However, pure density increases
          in established low-density neighborhoods still receive substantial pushback.
        </p>
      </div>

      <Separator />

      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-500">&#x25CF;</span>
            <h3 className="text-xs font-semibold">Rezoning Outcomes (Past 6 Months)</h3>
          </div>
          <span className="text-[10px] text-muted-foreground">&#x25BC; &#x25B2;</span>
        </div>
        <div className="flex items-center gap-4">
          <div>
            <span className="text-3xl font-bold">81%</span>
          </div>
          <div className="text-[10px] text-muted-foreground space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-emerald-500 font-medium">13 Approved</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-rose-500 font-medium">3 Denied</span>
            </div>
          </div>
        </div>
        <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 rounded-full" style={{ width: "81%" }} />
        </div>
        <p className="text-[10px] text-muted-foreground italic mt-1">
          Data source last updated: 11/01/2025, 12:51 PM
        </p>
      </div>

      <Separator />

      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-emerald-500">&#x25CF;</span>
            <h3 className="text-xs font-semibold">Approvals by Board Member (Past 6 Months)</h3>
          </div>
          <span className="text-[10px] text-muted-foreground">&#x25BC; &#x25B2;</span>
        </div>
        <div className="space-y-3">
          <BoardMember name="Nicole Love Hendrickson (D)" role="Chairwoman, Board of Commissioners" rate={75} votes="10 / 4" />
          <BoardMember name="Kirkland Carden (D)" role="District 1 Commissioner" rate={63} votes="10 / 6" />
          <BoardMember name="Ben Ku (D)" role="District 2 Commissioner" rate={89} votes="10 / 1" />
          <BoardMember name="Jasper Watkins III (D)" role="District 3 Commissioner" rate={75} votes="9 / 3" />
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

function BoardMember({ name, role, rate, votes }: { name: string; role: string; rate: number; votes: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
        {name.split(" ").map(n => n[0]).slice(0, 2).join("")}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium truncate">{name}</div>
        <div className="text-[10px] text-muted-foreground">{role}</div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold">{rate}%</span>
        <span className="text-[10px] text-muted-foreground">{votes}</span>
        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${rate}%` }} />
        </div>
      </div>
    </div>
  );
}
