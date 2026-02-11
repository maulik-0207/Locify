import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

const ProductCard = ({ product }) => {
    
    let navigate = useNavigate();
    
    function goToProductPage(){
        navigate(`/products/${product.id}`)
    }
    
    return (
        <Card className="w-full max-w-[800px] flex flex-col lg:flex-row overflow-hidden py-0">

            <div className="w-full lg:w-1/3 aspect-square">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Details */}
            <CardContent className="flex flex-col justify-between flex-grow p-4">
                <div>
                    <h2 className="text-lg font-semibold line-clamp-2">{product.name}</h2>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {product.short_description}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                        <span className="text-green-600 font-bold text-base">
                            ₹{product.selling_price}
                        </span>
                        {product.mrp > product.selling_price && (
                            <span className="text-xs text-red-500 line-through">
                                ₹{product.mrp}
                            </span>
                        )}
                    </div>
                </div>

                {/* Bottom section */}
                <div className="flex justify-between items-center pt-3 border-t-2 mt-2">
                    <div className="flex items-center gap-2">
                        <img
                            src={product.shop.shop_image}
                            alt={product.shop.name}
                            className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="text-sm text-muted-foreground line-clamp-1">
                            {product.shop.name}
                        </span>
                    </div>
                    <Button size="sm" className="px-4 py-1 text-sm cursor-pointer" onClick={goToProductPage}>
                        View
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default ProductCard;
