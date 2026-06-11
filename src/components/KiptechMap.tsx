"use client";

import { useEffect, useRef } from "react";
import type { Map } from "leaflet";
import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import "leaflet/dist/leaflet.css";

export default function KiptechMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    let cancelled = false;

    import("leaflet").then((leaflet) => {
      if (cancelled || !mapRef.current) return;

      const L = leaflet.default;
      const { lat, lng } = siteConfig.address;

      const map = L.map(mapRef.current, {
        center: [lat, lng],
        zoom: 17,
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true,
      });

      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 20,
      }).addTo(map);

      const pin = document.createElement("div");
      pin.className = "kiptech-map-pin";
      pin.setAttribute("role", "img");
      pin.setAttribute("aria-label", "KIPTECH office location");
      pin.innerHTML =
        '<div class="kiptech-map-pin-head"><div class="kiptech-map-pin-logo" aria-hidden="true"></div></div><div class="kiptech-map-pin-point" aria-hidden="true"></div>';

      const icon = L.divIcon({
        className: "kiptech-map-marker-wrap",
        html: pin,
        iconSize: [32, 42],
        iconAnchor: [16, 42],
      });

      L.marker([lat, lng], { icon }).addTo(map);

      mapInstance.current = map;
    });

    return () => {
      cancelled = true;
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, []);

  return (
    <div className="relative">
      <a
        href={siteConfig.address.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 left-3 z-[1000] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-void/90 backdrop-blur-sm border border-magic/25 text-xs font-medium text-foreground hover:border-magic/50 transition-colors"
      >
        Open in Maps
        <ExternalLink size={12} />
      </a>
      <div ref={mapRef} className="w-full h-72 md:h-96 kiptech-map" />
    </div>
  );
}
