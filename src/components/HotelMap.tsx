"use client";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { motion } from "framer-motion";

const mapContainerStyle = {
  width: "100%",
  height: "400px",
};

const center = {
  lat: 48.8566,
  lng: 2.3522,
};

const containerStyle = {
  width: "100%",
  height: "100%",
};

export function HotelMap({
  hotels,
}: {
  hotels: Array<{ name: string; lat: number; lng: number }>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-3xl overflow-hidden shadow-2xl"
    >
      <LoadScript
        googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}
      >
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={12}
          options={{
            styles: [
              {
                featureType: "all",
                elementType: "geometry.fill",
                stylers: [{ weight: "2.00" }],
              },
              {
                featureType: "all",
                elementType: "geometry.stroke",
                stylers: [{ color: "#9c9c9c" }],
              },
            ],
          }}
        >
          {hotels.map((hotel, i) => (
            <Marker
              key={i}
              position={{ lat: hotel.lat, lng: hotel.lng }}
              title={hotel.name}
            />
          ))}
        </GoogleMap>
      </LoadScript>
    </motion.div>
  );
}
