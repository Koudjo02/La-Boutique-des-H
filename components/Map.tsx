"use client";

import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  ZoomControl,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Correction icône par défaut Leaflet
const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const centerCoords: [number, number] = [43.6438, -79.3888];
// Composant pour forcer le recalcul de taille Leaflet au montage
function MapResizeHandler() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 200);
  }, [map]);
  return null;
}

// Bouton de géolocalisation
function LocationButton() {
  const map = useMap();
  const handleLocate = () => {
    map.locate().on("locationfound", (e) => {
      map.flyTo(e.latlng, 15);
    });
  };

  return (
    <button
      type="button"
      onClick={handleLocate}
      className="bg-white hover:bg-neutral-50 text-neutral-800 text-xs font-medium px-3 py-1.5 rounded-md shadow-md border border-neutral-200 transition-colors"
    >
      📍 Me localiser
    </button>
  );
}

export default function StoreMap() {
  const [tileLayer, setTileLayer] = useState<"street" | "satellite">("street");

  return (
    <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[480px] rounded-2xl overflow-hidden shadow-sm border border-neutral-200/80 z-0">
      
      {/* Contrôle Satellite / Plan */}
      <div className="absolute top-3 right-3 z-[400]">
        <button
          type="button"
          onClick={() => setTileLayer(tileLayer === "street" ? "satellite" : "street")}
          className="bg-white/90 backdrop-blur-md hover:bg-white text-neutral-800 text-xs font-medium px-3 py-1.5 rounded-md shadow-sm border border-neutral-200 transition-colors"
        >
          🗺️ {tileLayer === "street" ? "Satellite" : "Plan"}
        </button>
      </div>

      <MapContainer
        center={centerCoords}
        zoom={13}
        zoomControl={false}
        scrollWheelZoom={false}
        className="w-full h-full z-0"
      >
        <MapResizeHandler />
        <ZoomControl position="topleft" />

        {tileLayer === "street" ? (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        ) : (
          <TileLayer
            attribution="Esri World Imagery"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        )}

        {/* Marqueur Boutique */}
        <Marker position={centerCoords} icon={customIcon}>
          <Popup>
            <div className="text-center font-sans">
              <strong className="block text-neutral-900 text-sm font-serif">
                La Boutique des H.
              </strong>
              <p className="text-xs text-neutral-500 m-0">C25 Nelson St, Toronto, Canada</p>
            </div>
          </Popup>
        </Marker>

        {/* Rayon de livraison */}
        <Circle
          center={centerCoords}
          radius={2500}
          pathOptions={{ color: "#C5A059", fillColor: "#C5A059", fillOpacity: 0.2 }}
        />

        <div className="leaflet-bottom leaflet-right m-3 z-[400] pointer-events-auto">
          <LocationButton />
        </div>
      </MapContainer>
    </div>
  );
}