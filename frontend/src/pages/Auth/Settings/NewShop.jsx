import React, { useContext, useEffect, useRef, useState } from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useNavigate } from 'react-router'
import { UserContext } from '@/context/UserContext'
import { shopURL } from '@/utils/api'
import Cookies from "js-cookie";
import { toast } from "sonner"
import { Separator } from '@/components/ui/separator'
import { MapContainer, Marker, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css';

const NewShop = () => {

    const { user, setUser } = useContext(UserContext);
    let navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        address_line_1: "",
        address_line_2: "",
        address_area: "",
        address_city: "",
        address_state: "",
        address_country: "",
        address_pincode: "",
        longitude: "",
        latitude: "",
    })
    const [formErrors, setFormErrors] = useState({
        name: "",
        address_line_1: "",
        address_line_2: "",
        address_area: "",
        address_city: "",
        address_state: "",
        address_country: "",
        address_pincode: "",
        longitude: "",
        latitude: "",
    });

    const [showMap, setShowMap] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const markerRef = useRef(null);

    useEffect(() => {
        function checkAuth() {
            if (user.isAuthorized === false || user?.is_shop === true) {
                navigate("/")
            }
        }
        checkAuth();
    }, [])

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true)
        setError("")
        setFormErrors({
            name: "",
            address_line_1: "",
            address_line_2: "",
            address_area: "",
            address_city: "",
            address_state: "",
            address_country: "",
            address_pincode: "",
            longitude: "",
            latitude: "",
        })

        try {
            const res = await fetch(
                shopURL,
                {
                    method: "POST",
                    headers: {
                        "X-CSRFToken": Cookies.get("csrftoken"),
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({ ...formData }),
                }
            )

            const data = await res.json();

            if (res.ok) {
                setUser({ ...user, is_shop: true })
                toast.success("Successfully converted to Shop Account.")
                navigate("/settings/shop")
            } else if (res.status == 400) {
                if (data?.errors?.non_field) {
                    setError(data.errors.non_field);
                }
                if (data?.errors?.fields) {
                    setFormErrors({ ...data.errors.fields })
                }
            }
            else {
                setError(res.statusText)
            }
        }
        catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleshowMap() {
        if (showMap === true) {
            setShowMap(false);
            return;
        }

        if (formData.latitude && formData.longitude) {
            setShowMap(true);
            return;
        }

        setFormErrors({
            address_line_1: "",
            address_line_2: "",
            address_area: "",
            address_city: "",
            address_state: "",
            address_country: "",
            address_pincode: "",
            longitude: "",
            latitude: "",
        })

        const requiredFields = ['address_line_1', 'address_area', 'address_city', 'address_state', 'address_country', 'address_pincode'];

        let hasError = false;
        const updatedErrors = {};

        requiredFields.forEach((field) => {
            if (!formData[field]) {
                updatedErrors[field] = "This field is required.";
                hasError = true;
            }
        });

        if (hasError) {
            setFormErrors(prev => ({ ...prev, ...updatedErrors }));
            return;
        }

        // DOCS : https://nominatim.org/release-docs/develop/api/Search/#structured-query

        const addressLink = `https://nominatim.openstreetmap.org/search?city=${formData.address_city}&state=${formData.address_state}&country=${formData.address_country}&postalcode=${formData.address_pincode}&format=json`

        try {
            const res = await fetch(
                addressLink,
                {
                    method: "GET",
                }
            )

            if (res.ok) {
                const data = await res.json();
                if (data[0]) {
                    setFormData({
                        ...formData,
                        latitude: parseFloat(data[0].lat),
                        longitude: parseFloat(data[0].lon)
                    })
                } else {
                    setFormData({
                        ...formData,
                        latitude: 23.0215374,
                        longitude: 72.5800568
                    })
                }
            } else {
                setError(`${res.status}: ${res.statusText}.`)
            }
        } catch (err) {
            setError(err.message);
            setFormData({
                ...formData,
                latitude: 23.0215374,
                longitude: 72.5800568
            })
        } finally {
            setShowMap(true)
        }
    }

    function dragMarker() {
        const marker = markerRef.current
        if (marker) {
            const position = marker.getLatLng();
            setFormData({ ...formData, latitude: position.lat, longitude: position.lng })
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl">Convert to Shop Account</CardTitle>
                <Separator />
                {
                    error &&
                    <CardDescription className="text-red-700">
                        {error}
                    </CardDescription>
                }
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-6">

                        <div className="grid gap-2">
                            <Label htmlFor="name" className="mb-1">Shop Name</Label>
                            <Input
                                id="name"
                                type="text"
                                value={formData.name}
                                onChange={(e) => { setFormData({ ...formData, name: e.target.value }) }}
                                required
                            />
                            {formErrors?.name && <span className='text-red-700 ms-1'>{formErrors.name}</span>}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            <div className="grid gap-2">
                                <Label htmlFor="address_line_1" className="mb-1">Address Line 1</Label>
                                <Input
                                    id="address_line_1"
                                    type="text"
                                    value={formData.address_line_1}
                                    onChange={(e) => { setFormData({ ...formData, address_line_1: e.target.value }) }}
                                    required
                                />
                                {formErrors?.address_line_1 && <span className='text-red-700 ms-1'>{formErrors.address_line_1}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="address_line_2" className="mb-1">Address Line 2</Label>
                                <Input
                                    id="address_line_2"
                                    type="text"
                                    value={formData.address_line_2}
                                    onChange={(e) => { setFormData({ ...formData, address_line_2: e.target.value }) }}
                                    required
                                />
                                {formErrors?.address_line_2 && <span className='text-red-700 ms-1'>{formErrors.address_line_2}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="address_area" className="mb-1">Area</Label>
                                <Input
                                    id="address_area"
                                    type="text"
                                    value={formData.address_area}
                                    onChange={(e) => { setFormData({ ...formData, address_area: e.target.value }) }}
                                    required
                                />
                                {formErrors?.address_area && <span className='text-red-700 ms-1'>{formErrors.address_area}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="address_city" className="mb-1">City</Label>
                                <Input
                                    id="address_city"
                                    type="text"
                                    value={formData.address_city}
                                    onChange={(e) => { setFormData({ ...formData, address_city: e.target.value }) }}
                                    required
                                />
                                {formErrors?.address_city && <span className='text-red-700 ms-1'>{formErrors.address_city}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="address_state" className="mb-1">State</Label>
                                <Input
                                    id="address_state"
                                    type="text"
                                    value={formData.address_state}
                                    onChange={(e) => { setFormData({ ...formData, address_state: e.target.value }) }}
                                    required
                                />
                                {formErrors?.address_state && <span className='text-red-700 ms-1'>{formErrors.address_state}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="address_country" className="mb-1">Country</Label>
                                <Input
                                    id="address_country"
                                    type="text"
                                    value={formData.address_country}
                                    onChange={(e) => { setFormData({ ...formData, address_country: e.target.value }) }}
                                    required
                                />
                                {formErrors?.address_country && <span className='text-red-700 ms-1'>{formErrors.address_country}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="address_pincode" className="mb-1">Pincode</Label>
                                <Input
                                    id="address_pincode"
                                    type="text"
                                    value={formData.address_pincode}
                                    onChange={(e) => { setFormData({ ...formData, address_pincode: e.target.value }) }}
                                    required
                                />
                                {formErrors?.address_pincode && <span className='text-red-700 ms-1'>{formErrors.address_pincode}</span>}
                            </div>
                        </div>

                        {showMap && (
                            <>
                                <div className="h-[400px] w-full mt-4 rounded overflow-hidden">
                                    <MapContainer
                                        center={[formData.latitude, formData.longitude]}
                                        zoom={15}
                                        scrollWheelZoom={true}
                                        className="h-full w-full z-10"
                                    >
                                        <TileLayer
                                            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        />
                                        <Marker draggable={true} eventHandlers={{ dragend: dragMarker }} position={[formData.latitude, formData.longitude]} ref={markerRef} />
                                    </MapContainer>
                                </div>
                                <div>
                                    <p className='text-red-700'> **Proper Latitude & Longitude will help our algorithms to promote your shop effectively.</p>
                                    <p className='text-red-700 mt-2'>So, kindly locate your shop properly on map.</p>
                                </div>
                            </>
                        )}


                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleshowMap}
                            className="cursor-pointer"
                        >
                            {showMap ? "Close Map" : "Locate on Map"}
                        </Button>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            <div className="grid gap-2">
                                <Label htmlFor="latitude" className="mb-1">Latitude</Label>
                                <Input
                                    id="latitude"
                                    type="text"
                                    value={formData.latitude}
                                    readOnly
                                />
                                {formErrors?.latitude && <span className='text-red-700 ms-1'>{formErrors.latitude}</span>}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="longitude" className="mb-1">Longitude</Label>
                                <Input
                                    id="longitude"
                                    type="text"
                                    value={formData.longitude}
                                    readOnly
                                />
                                {formErrors?.longitude && <span className='text-red-700 ms-1'>{formErrors.longitude}</span>}
                            </div>
                        </div>

                        <Button type="submit" className="w-fit cursor-pointer" disabled={loading || !formData.latitude || !formData.longitude}>
                            Save
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}

export default NewShop
