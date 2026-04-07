"use client";

import { APIProvider, Map, AdvancedMarker, InfoWindow } from "@vis.gl/react-google-maps";
import { useState } from "react";
import { StarDisplay } from "./Stars";
import type { ShopWithRating } from "@/lib/types";

const WEST_LA_CENTER = { lat: 34.03, lng: -118.47 };

export default function MapView({
  shops,
  onRate,
}: {
  shops: ShopWithRating[];
  onRate: (shop: ShopWithRating) => void;
}) {
  const [selected, setSelected] = useState<ShopWithRating | null>(null);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!;

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={WEST_LA_CENTER}
        defaultZoom={13}
        mapId="matcha-map"
        className="h-[calc(100vh-180px)] w-full rounded-xl"
      >
        {shops.map((shop) => (
          <AdvancedMarker
            key={shop.id}
            position={{ lat: shop.lat, lng: shop.lng }}
            title={shop.name}
            onClick={() => setSelected(shop)}
          />
        ))}

        {selected && (
          <InfoWindow
            position={{ lat: selected.lat, lng: selected.lng }}
            onCloseClick={() => setSelected(null)}
          >
            <div className="max-w-xs p-1">
              <h3 className="font-semibold">{selected.name}</h3>
              <p className="text-xs text-stone-500">{selected.neighborhood} &middot; {selected.type}</p>
              <div className="mt-1">
                <StarDisplay rating={selected.avg_rating} count={selected.rating_count} />
              </div>
              <button
                onClick={() => onRate(selected)}
                className="mt-2 rounded bg-green-700 px-2 py-1 text-xs text-white hover:bg-green-800"
              >
                Rate
              </button>
            </div>
          </InfoWindow>
        )}
      </Map>
    </APIProvider>
  );
}
