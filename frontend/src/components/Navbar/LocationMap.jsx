import React, { useContext, useEffect, useRef, useState } from 'react'
import { Button } from '../ui/button'
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css';
import { UserContext } from '@/context/UserContext'
import { useIsMobile } from '@/hooks/use-mobile'

const MapCenterUpdater = ({ latitude, longitude }) => {
    const map = useMap();
    useEffect(() => {
        map.setView([latitude, longitude]);
    }, [latitude, longitude, map]);
    return null;
};

const LocationMap = ({setOpen}) => {


    const markerRef = useRef(null);
    const { user, setUser, changeLocation } = useContext(UserContext);
    const [loading, setLoading] = useState(false)

    async function handleDragEnd() {
        const marker = markerRef.current
        if (marker) {
            const position = marker.getLatLng();
            const search_query = `https://nominatim.openstreetmap.org/reverse.php?lat=${position.lat}&lon=${position.lng}&zoom=10&format=jsonv2`
            setLoading(true)

            try {
                const res = await fetch(
                    search_query,
                    {
                        method: "GET",
                    }
                )
                const data = await res.json();

                if (res.ok && data.place_id) {
                    changeLocation(data.display_name, position.lat, position.lng)
                } else {
                    changeLocation("", position.lat, position.lng)
                }
            } catch {
                changeLocation("", position.lat, position.lng)
            } finally {
                setLoading(false)
            }
        }
    }

    const detectMyLocation = async () => {
        setLoading(true);
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser.");
            setLoading(false);
            return;
        }

        try {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;

                const search_query = `https://nominatim.openstreetmap.org/reverse.php?lat=${latitude}&lon=${longitude}&zoom=10&format=jsonv2`

                try {
                    const res = await fetch(
                        search_query,
                        {
                            method: "GET",
                        }
                    )
                    const data = await res.json();

                    if (res.ok && data.place_id) {
                        changeLocation(data.display_name, latitude, longitude)
                    } else {
                        changeLocation("", latitude, longitude)
                    }
                } catch {
                    changeLocation("", latitude, longitude)
                } finally {
                    setLoading(false)
                }

            }, (error) => {
                alert("Failed to get location: " + error.message);
                setLoading(false);
            });
        } catch (err) {
            alert("Failed to get location: " + err.message);
            setLoading(false);
        }
    };

    return (
        <>
            <div className="h-[400px] w-full mt-4 rounded overflow-hidden">
                <MapContainer
                    center={[user.location.latitude, user.location.longitude]}
                    zoom={15}
                    scrollWheelZoom
                    className="h-full w-full z-10"
                >
                    <TileLayer
                        attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <MapCenterUpdater
                        latitude={user.location.latitude}
                        longitude={user.location.longitude}
                    />
                    <Marker
                        draggable
                        eventHandlers={{ dragend: handleDragEnd }}
                        position={[user.location.latitude, user.location.longitude]}
                        ref={markerRef}
                    />
                </MapContainer>
            </div>
            <p>Lat : {user.location.latitude} , Lon : {user.location.longitude}</p>
            <Button className="mt-4 w-full cursor-pointer" onClick={detectMyLocation} disabled={loading}>{loading ? "Detecting..." : "Detect My Location"}</Button>
            <Button className="mt-4 w-full cursor-pointer" onClick={() => { setOpen(false) }} disabled={loading}>Save</Button>
        </>
    )
}

export default LocationMap
