'use client';

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

type incidentMapProps = {
    incidents: {
        id: number,
        title: string,
        status: string,
        latitude: string | null,
        longitude: string | null
    }[];
};

export default function IncidentMap({ incidents }: incidentMapProps) {
    // Centre par défaut (N'Djamena)
    const defaultCenter: [number, number] = [12.1131, 15.0491];

    return (
        <div className="w-full border border-neutral-300 z-0 relative h-[400px]">
            <MapContainer
                center={defaultCenter}
                zoom={12}
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%', zIndex: 10 }}
            >
                {/* le fond de carte OpenStreetMap */}
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.pngt"
                    className="grayscale"
                />

                {incidents.map((incident) => {
                    if (!incident.latitude || !incident.longitude) return null;

                    return (
                        <Marker
                            key={incident.id}
                            position={[parseFloat(incident.latitude), parseFloat(incident.longitude)]}
                        >
                            <Popup>
                                <div className="font-sans">
                                    <strong>{incident.title}</strong>
                                    <br />
                                    <span className="text-xs uppercase">{incident.status}</span>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
}