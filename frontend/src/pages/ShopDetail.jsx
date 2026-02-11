import { Button } from '@/components/ui/button'
import { MapPin } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { useParams } from 'react-router';
import { shopDetailURL } from '@/utils/api';
import ProductCard from './Products/ProductCard';

const ShopDetail = () => {

    const { username } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [shopData, setShopData] = useState({});
    const [images, setImages] = useState([]);
    const [products, setProducts] = useState([]);
    const [open, setOpen] = useState(false);
    const [openNum, setOpenNum] = useState(0);
    const [slides, setSlides] = useState(0);

    useEffect(() => {
        async function getShopData() {
            try {
                const res = await fetch(
                    shopDetailURL(username),
                    {
                        method: 'GET',
                    }
                )

                if (res.ok) {
                    const data = await res.json();
                    setImages(data.data.images);
                    const imageSlides = []
                    data.data?.images.map((image) => {
                        imageSlides.push({ src: `${image.image}` })
                    })
                    setSlides(imageSlides || [])
                    setProducts(data.data.products);
                    delete data.data.images;
                    delete data.data.products;
                    setShopData({ ...data.data })

                } else {
                    setError(`${res.status}: ${res.statusText}`)
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        getShopData()
    }, [])

    if (loading) {
        return <p className='text-center mt-5 text-4xl'>Loading...</p>
    }

    if (error) {
        return <p className='text-center mt-5 text-4xl text-red-500'>{error}</p>
    }

    return (
        <div>
            <div className="p-4 md:p-6 rounded-2xl shadow-md w-full flex flex-col md:flex-row md:items-center gap-6">

                {/* Profile Image */}
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-xl overflow-hidden border shadow-sm">
                    <img
                        src={shopData.shopDP}
                        alt="Shop"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Info Section */}
                <div className="flex-1">
                    <h1 className="text-2xl md:text-3xl font-semibold">{shopData.name}</h1>
                    <p className="text-gray-500 text-sm md:text-base">@{shopData.username}</p>
                    <p className="text-gray-600 text-sm md:text-base mt-1">
                        {shopData.address_line_1}, {shopData.address_line_2}, {shopData.address_area}, {shopData.address_city}, {shopData.address_state}, {shopData.address_country} - {shopData.address_pincode}
                    </p>
                </div>

                {/* Map Button */}
                <div className="self-start md:self-auto">
                    <Button className="flex gap-2" onClick={() =>
                        window.open(
                            `https://www.google.com/maps/search/?api=1&query=${shopData.latitude},${shopData.longitude}`,
                            '_blank'
                        )
                    }>
                        <MapPin className="w-4 h-4" />
                        Open in Maps
                    </Button>
                </div>
            </div>
            <Separator className='mb-5' />
            <div className='px-3'>
                <Tabs defaultValue="products" className="w-full">
                    <TabsList className="w-full">
                        <TabsTrigger className="cursor-pointer" value="products">Products</TabsTrigger>
                        <TabsTrigger className="cursor-pointer" value="gallery">Gallery</TabsTrigger>
                        <TabsTrigger className="cursor-pointer" value="bio">Bio</TabsTrigger>
                    </TabsList>
                    <TabsContent value="products">
                        {
                            products.length ? (
                                <>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 justify-items-center p-6">
                                        {products.map(product => (
                                            <ProductCard key={product.id} product={product} />
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p className='text-center mt-5 text-5xl'>No such products near by you.</p>
                                </>
                            )
                        }
                    </TabsContent>
                    <TabsContent value="gallery">
                        {images.length ? (
                            <>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 px-2 mt-4">
                                    {images.map((img, idx) => (
                                        <div key={idx} className="rounded-lg overflow-hidden cursor-pointer shadow-sm">
                                            <img
                                                src={img.image}
                                                alt={`Shop Photo ${idx}`}
                                                className="w-full aspect-square object-cover"
                                                onClick={() => { setOpenNum(idx); setOpen(true) }}
                                            />
                                        </div>
                                    ))}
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
                            </>
                        ) : (
                            <p className="text-center text-xl mt-10 text-red-500">No photos available for this shop.</p>
                        )}
                    </TabsContent>
                    <TabsContent value="bio">
                        <p className="whitespace-pre-wrap px-4 py-2">
                            {shopData.bio}
                        </p>
                    </TabsContent>
                </Tabs>

            </div>
        </div>
    )
}

export default ShopDetail
