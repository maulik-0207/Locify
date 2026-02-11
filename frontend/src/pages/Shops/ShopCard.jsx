import { Button } from '@/components/ui/button'
import React from 'react'
import { Link } from 'react-router'

const ShopCard = ({ shop }) => {
    return (
        <div className="rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden w-full max-w-sm border">
            {/* Shop Image */}
            <div className="w-full aspect-square overflow-hidden">
                <img
                    src={shop.image}
                    alt="Shop Cover"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content */}
            <div className="p-4">
                {/* Shop Profile and Handle */}
                <div className="flex items-center gap-4 mb-3">
                    <div className="w-14 h-14 rounded-full overflow-hidden border">
                        <img
                            src={shop.shopDP}
                            alt="Shop Logo"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <p className="font-semibold text-lg ">{shop.name}</p>
                        <p className="text-sm text-gray-500 ">@{shop.username}</p>
                    </div>
                </div>

                {/* Address */}
                <p className="text-sm  mb-4">{shop.address_line_1}, {shop.address_line_2}, {shop.address_area}</p>

                {/* Button */}
                <Link to={`/shops/${shop.username}`}>
                    <Button className="w-full cursor-pointer">View Shop</Button>
                </Link>
            </div>
        </div>
    )
}

export default ShopCard
