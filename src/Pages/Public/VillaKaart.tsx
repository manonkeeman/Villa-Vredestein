import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const VILLA_POS: [number, number] = [52.0431, 5.287];

const villaCardIcon = L.divIcon({
    className: "",
    html: `<div style="background:#FCBC2D;border-radius:50%;width:22px;height:22px;border:3px solid rgba(255,255,255,0.75);box-shadow:0 2px 14px rgba(252,188,45,0.75);"></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
});

// Klein kaartje op de homepage (kaart "De Omgeving")
export default function VillaKaart({ label }: { label: string }) {
    return (
        <MapContainer
            center={VILLA_POS}
            zoom={13}
            zoomControl={false}
            dragging={false}
            scrollWheelZoom={false}
            doubleClickZoom={false}
            touchZoom={false}
            keyboard={false}
            style={{ width: "100%", height: "100%" }}
            attributionControl={false}
            aria-label={label}
        >
            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
            <Marker position={VILLA_POS} icon={villaCardIcon} />
        </MapContainer>
    );
}
