import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icons in Leaflet with React (otherwise they break)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Sample eco-points (you can change these later)
const ecoPoints = [
  { lat: 12.9716, lng: 77.5946, name: 'City E-Waste Center', type: 'E-Waste' },
  { lat: 12.9762, lng: 77.6033, name: 'Water Refill Station', type: 'Water' },
  { lat: 12.9650, lng: 77.5850, name: 'Green Recycling Depot', type: 'Recycling' },
  { lat: 12.9800, lng: 77.5900, name: 'Plastic Collection Point', type: 'Plastic' },
  { lat: 12.9550, lng: 77.6100, name: 'Community Compost Site', type: 'Compost' },
];

const Map = () => {
  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-yellow-600 mb-4">🗺️ Recycling & Eco Map</h2>
      <div className="h-96 rounded overflow-hidden shadow-md">
        <MapContainer
          center={[12.9716, 77.5946]}
          zoom={13}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {ecoPoints.map((point, idx) => (
            <Marker key={idx} position={[point.lat, point.lng]}>
              <Popup>
                <strong>{point.name}</strong><br />
                Type: {point.type}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      <p className="text-sm text-gray-500 mt-2">Sample points in Bangalore, India. You can change the data!</p>
    </div>
  );
};

export default Map;