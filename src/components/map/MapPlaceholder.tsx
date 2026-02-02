"use client";

import { useRef, useEffect, useState } from "react";
import { useTheme } from "next-themes";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

export interface MapProps {
  overlayLabel?: string;
  variant?: "zoning" | "environmental" | "municipal" | "infrastructure";
}

// Approximate parcel boundary for 5264 001, Gwinnett County, GA
// Centered near Dacula/Auburn area
const PARCEL_CENTER: [number, number] = [-83.89, 33.98];
const PARCEL_ZOOM = 14;

const parcelBoundary: GeoJSON.Feature<GeoJSON.Polygon> = {
  type: "Feature",
  properties: {},
  geometry: {
    type: "Polygon",
    coordinates: [[
      [-83.8985, 33.9845],
      [-83.8935, 33.9870],
      [-83.8870, 33.9855],
      [-83.8840, 33.9825],
      [-83.8835, 33.9790],
      [-83.8850, 33.9755],
      [-83.8890, 33.9735],
      [-83.8940, 33.9740],
      [-83.8975, 33.9760],
      [-83.8995, 33.9800],
      [-83.8985, 33.9845],
    ]],
  },
};

// Simulated flood zone area (subset of parcel)
const floodZone: GeoJSON.Feature<GeoJSON.Polygon> = {
  type: "Feature",
  properties: { label: "FEMA Zone AE" },
  geometry: {
    type: "Polygon",
    coordinates: [[
      [-83.8960, 33.9840],
      [-83.8920, 33.9850],
      [-83.8885, 33.9830],
      [-83.8870, 33.9800],
      [-83.8880, 33.9775],
      [-83.8910, 33.9765],
      [-83.8945, 33.9780],
      [-83.8960, 33.9810],
      [-83.8960, 33.9840],
    ]],
  },
};

// Simulated steep slopes
const steepSlopes: GeoJSON.Feature<GeoJSON.Polygon> = {
  type: "Feature",
  properties: { label: "Severe Topography" },
  geometry: {
    type: "Polygon",
    coordinates: [[
      [-83.8850, 33.9755],
      [-83.8870, 33.9745],
      [-83.8900, 33.9745],
      [-83.8910, 33.9765],
      [-83.8890, 33.9775],
      [-83.8860, 33.9770],
      [-83.8850, 33.9755],
    ]],
  },
};

// Simulated stream/wetland corridor
const streamCorridor: GeoJSON.Feature<GeoJSON.LineString> = {
  type: "Feature",
  properties: { label: "Palm Creek" },
  geometry: {
    type: "LineString",
    coordinates: [
      [-83.8960, 33.9845],
      [-83.8940, 33.9820],
      [-83.8920, 33.9800],
      [-83.8900, 33.9785],
      [-83.8880, 33.9770],
      [-83.8860, 33.9755],
    ],
  },
};

// Simulated sewer line
const sewerLine: GeoJSON.Feature<GeoJSON.LineString> = {
  type: "Feature",
  properties: { label: "Sewer Main (12\")" },
  geometry: {
    type: "LineString",
    coordinates: [
      [-83.8835, 33.9790],
      [-83.8820, 33.9780],
      [-83.8810, 33.9760],
      [-83.8805, 33.9740],
    ],
  },
};

// Simulated water line
const waterLine: GeoJSON.Feature<GeoJSON.LineString> = {
  type: "Feature",
  properties: { label: "Water Main (12\")" },
  geometry: {
    type: "LineString",
    coordinates: [
      [-83.8975, 33.9760],
      [-83.8990, 33.9745],
      [-83.9005, 33.9730],
      [-83.9010, 33.9710],
    ],
  },
};

// Simulated utility easement
const utilityEasement: GeoJSON.Feature<GeoJSON.Polygon> = {
  type: "Feature",
  properties: { label: "Utility Easement (30')" },
  geometry: {
    type: "Polygon",
    coordinates: [[
      [-83.8997, 33.9800],
      [-83.8993, 33.9800],
      [-83.8988, 33.9755],
      [-83.8992, 33.9755],
      [-83.8997, 33.9800],
    ]],
  },
};

// Nearby rezoning pins for municipal view
const rezoningPins: Array<{ lng: number; lat: number; status: "approved" | "denied"; label: string }> = [
  { lng: -83.895, lat: 33.990, status: "approved", label: "R-100" },
  { lng: -83.882, lat: 33.988, status: "approved", label: "R-TH" },
  { lng: -83.878, lat: 33.982, status: "denied", label: "R-75" },
  { lng: -83.900, lat: 33.978, status: "approved", label: "R-100" },
  { lng: -83.886, lat: 33.972, status: "approved", label: "R-LL" },
  { lng: -83.875, lat: 33.975, status: "denied", label: "MUD" },
  { lng: -83.905, lat: 33.985, status: "approved", label: "R-100" },
];

const mapStylesDark: Record<string, string> = {
  zoning: "mapbox://styles/mapbox/dark-v11",
  environmental: "mapbox://styles/mapbox/outdoors-v12",
  municipal: "mapbox://styles/mapbox/streets-v12",
  infrastructure: "mapbox://styles/mapbox/dark-v11",
};

const mapStylesLight: Record<string, string> = {
  zoning: "mapbox://styles/mapbox/light-v11",
  environmental: "mapbox://styles/mapbox/outdoors-v12",
  municipal: "mapbox://styles/mapbox/streets-v12",
  infrastructure: "mapbox://styles/mapbox/light-v11",
};

function getMapStyle(variant: string, theme: string | undefined) {
  const styles = theme === "light" ? mapStylesLight : mapStylesDark;
  return styles[variant];
}

// Legend configs per variant
const legendConfigs: Record<string, Array<{ label: string; color: string }>> = {
  zoning: [
    { label: "Parcel Boundary", color: "#10b981" },
    { label: "Flood Zone", color: "#f43f5e" },
    { label: "Stream Corridor", color: "#06b6d4" },
  ],
  environmental: [
    { label: "Parcel Boundary", color: "#10b981" },
    { label: "Flood Zone (AE)", color: "#f43f5e" },
    { label: "Severe Topography", color: "#f59e0b" },
    { label: "Streams/Wetlands", color: "#06b6d4" },
  ],
  municipal: [
    { label: "Parcel Boundary", color: "#10b981" },
    { label: "Approved Rezoning", color: "#10b981" },
    { label: "Denied Rezoning", color: "#f43f5e" },
  ],
  infrastructure: [
    { label: "Parcel Boundary", color: "#10b981" },
    { label: "Sewer Main", color: "#a855f7" },
    { label: "Water Main", color: "#3b82f6" },
    { label: "Utility Easement", color: "#f59e0b" },
  ],
};

export function MapPlaceholder({ variant = "zoning" }: MapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const { resolvedTheme } = useTheme();

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: getMapStyle(variant, resolvedTheme),
      center: PARCEL_CENTER,
      zoom: PARCEL_ZOOM,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    map.on("load", () => {
      // Gwinnett County parcel outlines via ArcGIS FeatureServer
      map.addSource("county-parcels", {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] },
      });
      map.addLayer({
        id: "county-parcels-outline",
        type: "line",
        source: "county-parcels",
        paint: {
          "line-color": "#ffffff",
          "line-opacity": 0.35,
          "line-width": [
            "interpolate", ["linear"], ["zoom"],
            13, 0.3,
            15, 0.7,
            18, 1.2,
          ],
        },
        minzoom: 13,
      });
      map.addLayer({
        id: "county-parcels-fill",
        type: "fill",
        source: "county-parcels",
        paint: {
          "fill-color": "#ffffff",
          "fill-opacity": 0,
        },
        minzoom: 13,
      });

      // Click handler for parcel info
      map.on("click", "county-parcels-fill", (e) => {
        if (!e.features || e.features.length === 0) return;
        const props = e.features[0].properties || {};
        const html = [
          props.Owner1 && `<strong>${props.Owner1}</strong>`,
          props.PAN && `<div style="font-size:11px;color:#888;">Parcel: ${props.PAN}</div>`,
        ].filter(Boolean).join("");
        if (html) {
          new mapboxgl.Popup({ offset: 12, maxWidth: "260px" })
            .setLngLat(e.lngLat)
            .setHTML(`<div style="padding:4px 6px;">${html}</div>`)
            .addTo(map);
        }
      });
      map.on("mouseenter", "county-parcels-fill", () => {
        map.getCanvas().style.cursor = "pointer";
      });
      map.on("mouseleave", "county-parcels-fill", () => {
        map.getCanvas().style.cursor = "";
      });

      // Load parcels on move
      const loadParcels = async () => {
        if (map.getZoom() < 13) return;
        const bounds = map.getBounds()!;
        const bbox = `${bounds.getWest()},${bounds.getSouth()},${bounds.getEast()},${bounds.getNorth()}`;
        const url = `https://services.arcgis.com/f4rR7WnIfGBdVYFd/arcgis/rest/services/Tax_Parcels/FeatureServer/0/query?where=1%3D1&geometryType=esriGeometryEnvelope&geometry=${encodeURIComponent(bbox)}&inSR=4326&outSR=4326&spatialRel=esriSpatialRelIntersects&f=geojson&outFields=PAN,Owner1&returnGeometry=true&resultRecordCount=1000`;
        try {
          const res = await fetch(url);
          const data = await res.json();
          if (data.features && data.features.length > 0) {
            (map.getSource("county-parcels") as mapboxgl.GeoJSONSource).setData(data);
          }
        } catch {
          // silently ignore fetch errors
        }
      };

      map.on("moveend", loadParcels);
      loadParcels();

      // Subject parcel boundary (always visible)
      map.addSource("parcel", {
        type: "geojson",
        data: parcelBoundary,
      });
      map.addLayer({
        id: "parcel-fill",
        type: "fill",
        source: "parcel",
        paint: { "fill-color": "#10b981", "fill-opacity": 0.08 },
      });
      map.addLayer({
        id: "parcel-outline",
        type: "line",
        source: "parcel",
        paint: { "line-color": "#10b981", "line-width": 2.5 },
      });

      // Flood zone
      map.addSource("flood-zone", { type: "geojson", data: floodZone });
      map.addLayer({
        id: "flood-zone-fill",
        type: "fill",
        source: "flood-zone",
        paint: { "fill-color": "#f43f5e", "fill-opacity": 0.25 },
        layout: { visibility: "none" },
      });
      map.addLayer({
        id: "flood-zone-outline",
        type: "line",
        source: "flood-zone",
        paint: { "line-color": "#f43f5e", "line-width": 1.5, "line-dasharray": [3, 2] },
        layout: { visibility: "none" },
      });

      // Steep slopes
      map.addSource("steep-slopes", { type: "geojson", data: steepSlopes });
      map.addLayer({
        id: "steep-slopes-fill",
        type: "fill",
        source: "steep-slopes",
        paint: { "fill-color": "#f59e0b", "fill-opacity": 0.25 },
        layout: { visibility: "none" },
      });

      // Stream corridor
      map.addSource("stream", { type: "geojson", data: streamCorridor });
      map.addLayer({
        id: "stream-line",
        type: "line",
        source: "stream",
        paint: { "line-color": "#06b6d4", "line-width": 3 },
        layout: { visibility: "none" },
      });

      // Sewer line
      map.addSource("sewer", { type: "geojson", data: sewerLine });
      map.addLayer({
        id: "sewer-line",
        type: "line",
        source: "sewer",
        paint: { "line-color": "#a855f7", "line-width": 3 },
        layout: { visibility: "none" },
      });

      // Water line
      map.addSource("water", { type: "geojson", data: waterLine });
      map.addLayer({
        id: "water-line",
        type: "line",
        source: "water",
        paint: { "line-color": "#3b82f6", "line-width": 3 },
        layout: { visibility: "none" },
      });

      // Utility easement
      map.addSource("easement", { type: "geojson", data: utilityEasement });
      map.addLayer({
        id: "easement-fill",
        type: "fill",
        source: "easement",
        paint: { "fill-color": "#f59e0b", "fill-opacity": 0.3 },
        layout: { visibility: "none" },
      });
      map.addLayer({
        id: "easement-outline",
        type: "line",
        source: "easement",
        paint: { "line-color": "#f59e0b", "line-width": 1.5, "line-dasharray": [4, 2] },
        layout: { visibility: "none" },
      });

      setMapLoaded(true);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch map base style when theme changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    const newStyle = getMapStyle(variant, resolvedTheme);
    const currentStyle = map.getStyle();
    if (currentStyle?.sprite && typeof currentStyle.sprite === "string" && newStyle.includes(currentStyle.sprite.split("/").pop()?.replace("sprite", "").replace(/-$/, "") || "")) return;

    const center = map.getCenter();
    const zoom = map.getZoom();

    map.setStyle(newStyle);

    map.once("style.load", () => {
      map.setCenter(center);
      map.setZoom(zoom);

      // Re-add all sources and layers
      map.addSource("county-parcels", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      map.addLayer({ id: "county-parcels-outline", type: "line", source: "county-parcels", paint: { "line-color": "#ffffff", "line-opacity": 0.35, "line-width": ["interpolate", ["linear"], ["zoom"], 13, 0.3, 15, 0.7, 18, 1.2] }, minzoom: 13 });
      map.addLayer({ id: "county-parcels-fill", type: "fill", source: "county-parcels", paint: { "fill-color": "#ffffff", "fill-opacity": 0 }, minzoom: 13 });

      map.addSource("parcel", { type: "geojson", data: parcelBoundary });
      map.addLayer({ id: "parcel-fill", type: "fill", source: "parcel", paint: { "fill-color": "#10b981", "fill-opacity": 0.08 } });
      map.addLayer({ id: "parcel-outline", type: "line", source: "parcel", paint: { "line-color": "#10b981", "line-width": 2.5 } });

      map.addSource("flood-zone", { type: "geojson", data: floodZone });
      map.addLayer({ id: "flood-zone-fill", type: "fill", source: "flood-zone", paint: { "fill-color": "#f43f5e", "fill-opacity": 0.25 }, layout: { visibility: "none" } });
      map.addLayer({ id: "flood-zone-outline", type: "line", source: "flood-zone", paint: { "line-color": "#f43f5e", "line-width": 1.5, "line-dasharray": [3, 2] }, layout: { visibility: "none" } });

      map.addSource("steep-slopes", { type: "geojson", data: steepSlopes });
      map.addLayer({ id: "steep-slopes-fill", type: "fill", source: "steep-slopes", paint: { "fill-color": "#f59e0b", "fill-opacity": 0.25 }, layout: { visibility: "none" } });

      map.addSource("stream", { type: "geojson", data: streamCorridor });
      map.addLayer({ id: "stream-line", type: "line", source: "stream", paint: { "line-color": "#06b6d4", "line-width": 3 }, layout: { visibility: "none" } });

      map.addSource("sewer", { type: "geojson", data: sewerLine });
      map.addLayer({ id: "sewer-line", type: "line", source: "sewer", paint: { "line-color": "#a855f7", "line-width": 3 }, layout: { visibility: "none" } });

      map.addSource("water", { type: "geojson", data: waterLine });
      map.addLayer({ id: "water-line", type: "line", source: "water", paint: { "line-color": "#3b82f6", "line-width": 3 }, layout: { visibility: "none" } });

      map.addSource("easement", { type: "geojson", data: utilityEasement });
      map.addLayer({ id: "easement-fill", type: "fill", source: "easement", paint: { "fill-color": "#f59e0b", "fill-opacity": 0.3 }, layout: { visibility: "none" } });
      map.addLayer({ id: "easement-outline", type: "line", source: "easement", paint: { "line-color": "#f59e0b", "line-width": 1.5, "line-dasharray": [4, 2] }, layout: { visibility: "none" } });

      setMapLoaded(true);
    });

    setMapLoaded(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedTheme]);

  // Switch style + layers when variant changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    // Clear markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const hide = (ids: string[]) => ids.forEach((id) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", "none");
    });
    const show = (ids: string[]) => ids.forEach((id) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", "visible");
    });

    const allOverlays = [
      "flood-zone-fill", "flood-zone-outline",
      "steep-slopes-fill",
      "stream-line",
      "sewer-line", "water-line",
      "easement-fill", "easement-outline",
    ];

    hide(allOverlays);

    switch (variant) {
      case "zoning":
        show(["flood-zone-fill", "flood-zone-outline", "stream-line"]);
        break;
      case "environmental":
        show(["flood-zone-fill", "flood-zone-outline", "steep-slopes-fill", "stream-line"]);
        break;
      case "municipal":
        // Add rezoning markers
        rezoningPins.forEach((pin) => {
          const el = document.createElement("div");
          el.className = "rezoning-marker";
          el.style.cssText = `
            width: 28px; height: 28px; border-radius: 50%;
            background: ${pin.status === "approved" ? "#10b981" : "#f43f5e"};
            display: flex; align-items: center; justify-content: center;
            font-size: 9px; font-weight: 700; color: white;
            border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            cursor: pointer;
          `;
          el.textContent = pin.label;
          const marker = new mapboxgl.Marker(el)
            .setLngLat([pin.lng, pin.lat])
            .setPopup(new mapboxgl.Popup({ offset: 12 }).setHTML(
              `<div style="padding:4px 8px;font-size:12px;"><strong>${pin.label}</strong><br/>${pin.status === "approved" ? "Approved" : "Denied"}</div>`
            ))
            .addTo(map);
          markersRef.current.push(marker);
        });
        break;
      case "infrastructure":
        show(["sewer-line", "water-line", "easement-fill", "easement-outline"]);
        break;
    }
  }, [variant, mapLoaded]);

  const legend = legendConfigs[variant];

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden">
      <div ref={mapContainer} className="w-full h-full" />

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex items-center gap-2">
        {legend.map((item) => (
          <div
            key={item.label}
            className="bg-card/80 backdrop-blur border border-border rounded-full px-3 py-1 text-[10px] flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
