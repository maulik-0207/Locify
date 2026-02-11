import React, { useContext, useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Hospital, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { baseURL, getProductURL } from "@/utils/api";
import { Link, useParams } from "react-router";
import Cookies from "js-cookie";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { MapContainer, Marker, TileLayer, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';
import { UserContext } from "@/context/UserContext";

const housingIcon = new Icon({
    iconUrl: 'https://img.icons8.com/plasticine/100/exterior.png',
    iconSize: [38, 45], // size of the icon
})

export default function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [dataLoading, setDataLoading] = useState(true);
    const [error, setError] = useState("");
    const [open, setOpen] = useState(false);
    const [openNum, setOpenNum] = useState(0);
    const [slides, setSlides] = useState(0);

    const { user } = useContext(UserContext);

    useEffect(() => {
        async function getProductData() {
            try {
                const res = await fetch(
                    getProductURL(id),
                    {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            "X-CSRFToken": Cookies.get("csrftoken"),
                        },
                        credentials: "include"
                    }
                )

                if (res.ok) {
                    const data = await res.json();
                    setProduct(data.data)
                    const imageSlides = []
                    data.data?.images.map((image) => {
                        imageSlides.push({ src: `${baseURL}${image.image}` })
                    })
                    setSlides(imageSlides || [])
                } else {
                    setError(`${res.status} : ${res.statusText}.`);
                }

            } catch (err) {
                setError(err.message)
            } finally {
                setDataLoading(false);
            }
        }
        getProductData();
    }, [id]);

    if (dataLoading) return <div className="text-center text-3xl my-5">Loading...</div>;
    if (error) return <div className="text-center text-3xl my-5 text-red-700">{error}</div>;

    return (
        <div className="max-w-7xl mx-auto p-4 border my-4 rounded-2xl">
            <div className="grid md:grid-cols-2 gap-4">
                <div>
                    <Carousel>
                        <CarouselContent>
                            {product.images?.map((img, index) => (
                                <CarouselItem key={index}>
                                    <img
                                        src={`${baseURL}${img.image}`}
                                        alt="Product Image"
                                        className="rounded-2xl shadow-md cursor-pointer aspect-square w-full"
                                        onClick={() => { setOpenNum(index); setOpen(true) }}
                                    />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="left-2 cursor-pointer" variant="secondary" />
                        <CarouselNext className="right-2 cursor-pointer" variant="secondary" />
                    </Carousel>
                </div>

                <div className="flex flex-col gap-4 p-1">
                    <motion.h1
                        className="text-3xl font-bold"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {product.name}
                    </motion.h1>
                    <Separator />
                    <p className="text-sm">
                        {product.short_description}
                    </p>

                    <div className="flex items-center gap-4">
                        <span className="text-4xl font-semibold text-green-600">
                            ₹{product.selling_price}
                        </span>
                        <span className="line-through text-red-400">
                            ₹{product.mrp}
                        </span>
                    </div>

                    <div className="mt-2">
                        <h2 className="font-semibold text-lg mb-2">Features:</h2>
                        <ul className="list-disc pl-5">
                            {product.features.map((f, index) => (
                                <li key={index}>
                                    <span className="font-medium">{f.title}:</span> {f.value}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Card className="mt-1 bg-muted/40 border-none shadow-sm">
                        <CardContent className="space-y-4">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h2 className="text-lg font-semibold">{product.shop.name}</h2>
                                    <p className="text-sm text-muted-foreground">
                                        {product.shop.address_line_1}, {product.shop.address_line_2},<br />
                                        {product.shop.address_area}, {product.shop.address_city},<br />
                                        {product.shop.address_state} - {product.shop.address_pincode}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <img
                                        src={`${baseURL}${product.shop.user.profile_image}`}
                                        alt="Shop Owner"
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                    <span className="font-medium text-sm">
                                        <Link to={`/shops/${product.shop.user.username}`}>
                                        @{product.shop.user.username}
                                        </Link>
                                        </span>
                                </div>
                            </div>
                            <Button
                                className="w-full flex items-center gap-2 cursor-pointer"
                                onClick={() =>
                                    window.open(
                                        `https://www.google.com/maps/search/?api=1&query=${product?.shop?.latitude},${product?.shop?.longitude}`,
                                        '_blank'
                                    )
                                }
                            >
                                <MapPin className="h-4 w-4" />
                                Go to Shop
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div className="mt-10">
                <Tabs defaultValue="details" className="w-full">
                    <TabsList className="w-full">
                        <TabsTrigger className="cursor-pointer" value="details">Details</TabsTrigger>
                        <TabsTrigger className="cursor-pointer" value="map">Shop on Map</TabsTrigger>
                        <TabsTrigger className="cursor-pointer" value="reviews">Reviews</TabsTrigger>
                        <TabsTrigger className="cursor-pointer" value="purchase-links">Links to Purchase</TabsTrigger>
                    </TabsList>
                    <TabsContent value="details">
                        <p className="whitespace-pre-wrap">
                            {product.long_description}
                        </p>
                    </TabsContent>
                    <TabsContent value="map">
                        <div className="h-[400px] w-full mt-4 rounded overflow-hidden">
                            <MapContainer
                                center={[product?.shop?.latitude, product?.shop?.longitude]}
                                zoom={14}
                                scrollWheelZoom={true}
                                className="h-full w-full z-10"
                            >
                                <TileLayer
                                    attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <Marker position={[product?.shop?.latitude, product?.shop?.longitude]}>
                                    <Popup>
                                        Shop Location
                                    </Popup>
                                </Marker>
                                <Marker icon={housingIcon} position={[user?.location?.latitude, user?.location?.longitude]}>
                                    <Popup>
                                        Home
                                    </Popup>
                                </Marker>
                            </MapContainer>
                        </div>
                    </TabsContent>
                    <TabsContent value="reviews">
                        <p className="h-64 text-center text-5xl">
                            "Reviews" feature will be available soon.
                        </p>
                    </TabsContent>
                    <TabsContent value="purchase-links">
                        <p className="h-64 text-center text-5xl">
                            "Purchase Links" feature will be available soon.
                        </p>
                    </TabsContent>
                </Tabs>
            </div>
            <Lightbox
                open={open}
                plugins={[Zoom]}
                index={openNum}
                close={() => setOpen(false)}
                slides={slides}
                zoom={{
                    maxZoomPixelRatio: 8,
                }}
            />
        </div>

    );
}
