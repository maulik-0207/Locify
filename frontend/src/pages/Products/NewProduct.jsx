import React, { useContext, useEffect, useState } from 'react'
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
import { Link, useNavigate } from 'react-router'
import { UserContext } from '@/context/UserContext'
import { ProductsURL } from '@/utils/api'
import Cookies from "js-cookie";
import { toast } from "sonner"
import { Textarea } from '@/components/ui/textarea'

const NewProduct = () => {

    const { user } = useContext(UserContext);
    let navigate = useNavigate();

    const [formData, setFormData] = useState({})
    const [formErrors, setFormErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        function checkAuth() {
            if (user.isAuthorized === false || user?.is_shop === false) {
                navigate("/")
            }
        }
        checkAuth();
    }, [])

    async function handleRegisterSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setError("")
        setFormErrors({})

        try {
            const res = await fetch(
                ProductsURL,
                {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        "X-CSRFToken": Cookies.get("csrftoken"),
                    },
                    credentials: "include",
                    body: JSON.stringify({ ...formData })
                }
            )

            const data = await res.json();

            if (res.ok) {
                toast.success("Product Created Successfully")
                navigate(`/settings/products/${data.data.id}`);
            }
            else if (res.status == 400) {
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

    return (
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-md">
                <div className="flex flex-col gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-3xl">Add New Product</CardTitle>
                            {error &&
                                <CardDescription className="text-red-700">
                                    {error}
                                </CardDescription>
                            }
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleRegisterSubmit}>
                                <div className="flex flex-col gap-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Name</Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => { setFormData({ ...formData, name: e.target.value }) }}
                                            required
                                        />
                                        {formErrors.name && <span className='text-red-700 ms-1'>{formErrors.name}</span>}
                                    </div>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        <div className="grid gap-2">
                                            <Label htmlFor="mrp" className="mb-1">MRP</Label>
                                            <Input
                                                id="mrp"
                                                type="text"
                                                value={formData.mrp}
                                                onChange={(e) => { setFormData({ ...formData, mrp: e.target.value }) }}
                                                required
                                            />
                                            {formErrors?.mrp && <span className='text-red-700 ms-1'>{formErrors.mrp}</span>}
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="selling_price" className="mb-1">Selling Price</Label>
                                            <Input
                                                id="selling_price"
                                                type="text"
                                                value={formData.selling_price}
                                                onChange={(e) => { setFormData({ ...formData, selling_price: e.target.value }) }}
                                                required
                                            />
                                            {formErrors?.selling_price && <span className='text-red-700 ms-1'>{formErrors.selling_price}</span>}
                                        </div>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="short_description">Short Description</Label>
                                        <Input
                                            id="short_description"
                                            type="text"
                                            maxLength={500}
                                            value={formData.short_description}
                                            onChange={(e) => { setFormData({ ...formData, short_description: e.target.value }) }}
                                            required
                                        />
                                        {formErrors.short_description && <span className='text-red-700 ms-1'>{formErrors.short_description}</span>}
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="long_description">Long Description</Label>

                                        <Textarea
                                            id="long_description"
                                            required
                                            onChange={(e) => { setFormData({ ...formData, long_description: e.target.value }) }}
                                        >{formData.long_description}</Textarea>
                                        {formErrors.long_description && <span className='text-red-700 ms-1'>{formErrors.long_description}</span>}
                                    </div>
                                    <Button type="submit" className="w-full cursor-pointer" disabled={loading}>
                                        Add
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default NewProduct
