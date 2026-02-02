"use client";

import { useState } from "react";
import { TopNav } from "@/components/layout/TopNav";
import { ParcelHeader } from "@/components/layout/ParcelHeader";
import { BottomBar } from "@/components/layout/BottomBar";
import { MapPlaceholder } from "@/components/map/MapPlaceholder";
import { ZoningPanel } from "@/components/panels/ZoningPanel";
import { ZoningAnalysisPanel } from "@/components/panels/ZoningAnalysisPanel";
import { EnvironmentalPanel } from "@/components/panels/EnvironmentalPanel";
import { MunicipalPanel } from "@/components/panels/MunicipalPanel";
import { InfrastructurePanel } from "@/components/panels/InfrastructurePanel";

const tabConfig: Record<string, { panel: React.ReactNode; mapVariant: "zoning" | "environmental" | "municipal" | "infrastructure"; mapLabel: string }> = {
  Overview: { panel: <ZoningPanel />, mapVariant: "zoning", mapLabel: "Overview Map" },
  Market: { panel: <ZoningPanel />, mapVariant: "zoning", mapLabel: "Market Map" },
  Zoning: { panel: <ZoningAnalysisPanel />, mapVariant: "zoning", mapLabel: "Zoning Overlay Map" },
  Environmental: { panel: <EnvironmentalPanel />, mapVariant: "environmental", mapLabel: "Environmental Constraints Map" },
  Infrastructure: { panel: <InfrastructurePanel />, mapVariant: "infrastructure", mapLabel: "Infrastructure Map" },
  Ownership: { panel: <ZoningPanel />, mapVariant: "zoning", mapLabel: "Ownership Map" },
  "Municipal Insights": { panel: <MunicipalPanel />, mapVariant: "municipal", mapLabel: "Municipal Insights Map" },
};

export default function Home() {
  const [activeTab, setActiveTab] = useState("Zoning");
  const config = tabConfig[activeTab];

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <TopNav />
      <ParcelHeader activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex flex-1 min-h-0">
        {/* Left panel */}
        <div className="w-[420px] shrink-0 border-r border-border overflow-hidden">
          {config.panel}
        </div>
        {/* Map area */}
        <div className="flex-1 p-2">
          <MapPlaceholder variant={config.mapVariant} overlayLabel={config.mapLabel} />
        </div>
      </div>
      <BottomBar />
    </div>
  );
}
