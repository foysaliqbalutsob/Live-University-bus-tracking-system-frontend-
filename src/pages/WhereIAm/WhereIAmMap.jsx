import React from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

import appIconImg from "../../../src/assets/app_icon.png";

// ======================================================
// RECENTER MAP
// ======================================================

const RecenterMap = ({
  center,
  enabled,
}) => {
  const map = useMap();

  React.useEffect(() => {
    if (
      enabled &&
      center &&
      Array.isArray(center) &&
      center.length === 2 &&
      center[0] !== 0 &&
      center[1] !== 0
    ) {
      map.flyTo(
        center,
        map.getZoom(),
        {
          animate: true,
        }
      );
    }
  }, [
    center,
    enabled,
    map,
  ]);

  return null;
};

// ======================================================
// CUSTOM BUS MARKER
// ======================================================

const createCustomMarker = (
  isLive,
  locationName,
  busId
) =>
  L.divIcon({
    html: `
      <div class="relative flex flex-col items-center justify-center">

        <div class="mb-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 backdrop-blur-md text-white border ${
          isLive
            ? "border-emerald-500/40"
            : "border-slate-600"
        } shadow-lg text-[11px] font-bold whitespace-nowrap flex items-center gap-1">

          <span class="w-1.5 h-1.5 rounded-full ${
            isLive
              ? "bg-emerald-400"
              : "bg-rose-500"
          }"></span>

          <span>
            ${busId || "HSTU BUS"}
          </span>

        </div>

        <div class="relative flex items-center justify-center">

          ${
            isLive
              ? `
                <div class="absolute inset-0 bg-emerald-500 opacity-30 rounded-full w-12 h-12 -mt-1 -ml-1 animate-ping"></div>
              `
              : ""
          }

          <div class="relative w-10 h-10 rounded-full bg-slate-900/90 backdrop-blur-md p-1 border-2 ${
            isLive
              ? "border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.6)]"
              : "border-slate-600 opacity-75"
          } overflow-hidden shadow-2xl flex items-center justify-center">

            <img
              src="${appIconImg}"
              alt="Bus Icon"
              class="w-full h-full object-cover rounded-full"
            />

          </div>

        </div>

        <div class="mt-1 px-2 py-0.5 rounded bg-slate-900/80 text-[9px] text-slate-300 whitespace-nowrap">

          ${
            locationName ||
            "Location unavailable"
          }

        </div>

      </div>
    `,

    className:
      "custom-bus-marker-wrapper",

    iconSize: [
      140,
      100,
    ],

    iconAnchor: [
      70,
      60,
    ],
  });

// ======================================================
// MAP COMPONENT
// ======================================================

const WhereIAmMap = ({
  currentPosition,
  isLive,
  busData,
  locationName,
  activeBuses = [],
}) => {
  return (
    <div className="grow relative bg-slate-950 border border-white/10 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.37)]">

      <MapContainer
        center={
          currentPosition
        }
        zoom={15}
        zoomControl={false}
        scrollWheelZoom={true}
        className="h-full w-full z-10"
      >

        {/* ==================================================
            MAP TILES
        ================================================== */}

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* ==================================================
            RECENTER
        ================================================== */}

        {isLive && (
          <RecenterMap
            center={
              currentPosition
            }
            enabled={
              true
            }
          />
        )}

        {/* ==================================================
            ACTIVE BUS MARKER
        ================================================== */}

        {busData &&
          isLive &&
          busData.lat &&
          busData.lng && (
            <Marker
              position={[
                busData.lat,
                busData.lng,
              ]}
              icon={createCustomMarker(
                true,
                locationName,
                busData.busId
              )}
            >

              <Popup>

                <div className="p-2 min-w-[200px] bg-slate-900 text-slate-100 rounded-lg">

                  <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-2">

                    <p className="font-bold text-xs">
                      🚌{" "}
                      {busData.busId}
                    </p>

                    <span className="text-[9px] px-2 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                      ACTIVE
                    </span>

                  </div>

                  <div className="text-[11px] space-y-2">

                    <p>
                      📍{" "}
                      {locationName}
                    </p>

                    <p className="text-amber-400">
                      Speed:{" "}
                      {busData.speed ||
                        0}{" "}
                      km/h
                    </p>

                    <p className="text-slate-400">
                      Host:{" "}
                      {busData.hostName ||
                        "Unknown"}
                    </p>

                    <p className="text-slate-500">
                      Updated:{" "}
                      {busData.lastUpdate
                        ? new Date(
                            busData.lastUpdate
                          ).toLocaleTimeString()
                        : "---"}
                    </p>

                  </div>

                </div>

              </Popup>

            </Marker>
          )}

        {/* ==================================================
            NO ACTIVE BUS MESSAGE
        ================================================== */}

        {!isLive && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000]">

            <div className="px-4 py-2 bg-slate-900/90 backdrop-blur-md border border-rose-500/30 rounded-full shadow-xl">

              <p className="text-xs text-rose-300 font-semibold">
                🔴 বর্তমানে কোনো Active Bus নেই
              </p>

            </div>

          </div>
        )}

      </MapContainer>

      {/* ==================================================
          ACTIVE BUS COUNTER
      ================================================== */}

      <div className="absolute bottom-4 right-4 z-[1000]">

        <div className="px-3 py-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/10 shadow-xl">

          <p className="text-[10px] text-slate-400">
            Active Buses
          </p>

          <p className="text-lg font-bold text-emerald-400">
            {activeBuses.length}
          </p>

        </div>

      </div>
    </div>
  );
};

export default WhereIAmMap;