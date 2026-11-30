import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import { useMap } from "react-leaflet";
import { useEffect, useState } from "react";
import useGetFromServer from "../../../../../../../../shared/hooks/api/useGetFromServer";

const AutoLocate = ({ onSelect }) => {
  const map = useMap();
  const [position, setPosition] = useState(null);
  const { getFromServer } = useGetFromServer(
    "https://nominatim.openstreetmap.org",
  );

  const getAddress = async (lat, lng) => {
    const response = await getFromServer(
      `/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
    );
    const data = response?.data;
    return data?.display_name || "";
  };

  const handleLocation = async (cord) => {
    setPosition(cord);

    const address = await getAddress(cord.lat, cord.lng);

    onSelect({
      lat: cord.lat,
      lng: cord.lng,
      address,
    });
  };
  const locateMe = () => {
    map.locate({
      setView: true,
      maxZoom: 16,
    });
  };

  useMapEvents({
    locationfound(e) {
      handleLocation(e.latlng);
    },
    click(e) {
      handleLocation(e.latlng);
    },
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          zIndex: 1000,
          backgroundColor: "white",
          padding: "8px",
          borderRadius: "10px",
        }}
      >
        <button type="button" onClick={locateMe}>
          Locate Me
        </button>
      </div>

      {position !== null && (
        <Marker position={position}>
          <Popup>You are here!</Popup>
        </Marker>
      )}
    </>
  );
};

const LocationPicker = ({ onSelect }) => {
  return (
    <MapContainer
      center={[59.3293, 18.0686]}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <AutoLocate onSelect={onSelect} />
    </MapContainer>
  );
};

export default LocationPicker;
