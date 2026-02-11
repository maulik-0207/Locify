import { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { userURL } from "@/utils/api";

export const UserContext = createContext();

export const UserContextProvider = ({ children }) => {

    const [user, setUser] = useState({
        isAuthorized: false,
        location: {
            display_name: "Ahmedabad, Gujarat, India, 382418",
            latitude: 22.999880,
            longitude: 72.660614,
        }
    });
    const [loading, setLoading] = useState(true);

    function changeLocation(display_name, latitude, longitude) {
        localStorage.setItem('location', JSON.stringify({
            display_name: display_name,
            latitude: latitude,
            longitude: longitude,
        }))
        setUser({
            ...user, location: {
                display_name: display_name,
                latitude: latitude,
                longitude: longitude,
            }
        })
    }

    function getLocation() {
        const localLocation = localStorage.getItem('location')
        let locationData = {
            display_name: "Ahmedabad, Gujarat, India, 382418",
            latitude: 22.999880,
            longitude: 72.660614,
        }
        if (localLocation) {
            locationData = JSON.parse(localStorage.getItem('location'))
        }
        return locationData;
    }

    useEffect(() => {
        async function fetchUser() {
            try {
                const res = await fetch(
                    userURL,
                    {
                        method: "GET",
                        headers: {
                            'Content-Type': 'application/json',
                            "X-CSRFToken": Cookies.get("csrftoken"),
                        },
                        credentials: "include",
                    }
                );
                if (res.ok) {
                    const data = await res.json();
                    setUser({ ...user, ...data.data, isAuthorized: true, location: getLocation() })
                } else {
                    setUser({ ...user, location: getLocation() })
                }
            } catch (err) {
                setUser({ ...user, location: getLocation() })
            } finally {
                setLoading(false);
            }
        }
        fetchUser()
    }, [])

    if (loading) {
        return (
            <p>Loading...</p>
        )
    }

    return (
        <UserContext.Provider value={{ user, loading, setUser, changeLocation }}>
            {children}
        </UserContext.Provider>
    );
};