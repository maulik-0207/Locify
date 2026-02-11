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
import { Link, useNavigate, useParams } from 'react-router'
import { UserContext } from '@/context/UserContext'
import { productURL, shopURL } from '@/utils/api'
import Cookies from "js-cookie";
import { toast } from "sonner"
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from "@/components/ui/checkbox"
import ProductImages from './ProductImages'
import Products from './Products'
import ProductFeatures from './ProductFeatures'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Eye, Trash } from 'lucide-react'

const EditProduct = () => {

    const { id } = useParams()
    const { user, setUser } = useContext(UserContext);
    let navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        short_description: "",
        long_description: "",
        mrp: "",
        selling_price: "",
        is_available: "",
    })
    const [formErrors, setFormErrors] = useState({
        name: "",
        short_description: "",
        long_description: "",
        mrp: "",
        selling_price: "",
        is_available: "",
    });

    const [dataLoading, setDataLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [images, setImages] = useState([]);
    const [features, setFeatures] = useState([]);

    useEffect(() => {
        function checkAuth() {
            if (user.isAuthorized === false || user?.is_shop === false) {
                navigate("/")
            }
        }

        async function getproductData() {
            try {
                const res = await fetch(
                    productURL(id),
                    {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            "X-CSRFToken": Cookies.get("csrftoken"),
                        },
                        credentials: "include",
                    }
                );

                if (res.ok) {
                    const data = await res.json();

                    setImages(data.data.images)
                    setFeatures(data.data.features)
                    delete data.data.images;
                    delete data.data.features;
                    setFormData({ ...data.data })
                } else {
                    setError(`${res.status} : ${res.statusText}.`);
                }

            } catch (err) {
                setError(err.message)
            } finally {
                setDataLoading(false);
            }
        }
        checkAuth();
        getproductData();

    }, [])

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true)
        setError("")
        setFormErrors({
            name: "",
            short_description: "",
            long_description: "",
            mrp: "",
            selling_price: "",
            is_available: "",
        })

        try {
            const res = await fetch(
                productURL(id),
                {
                    method: "PUT",
                    headers: {
                        "X-CSRFToken": Cookies.get("csrftoken"),
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ ...formData }),
                }
            )
            const data = await res.json();

            if (res.ok) {
                setFormData({ ...data.data })
                toast.success("Successfully saved.")
            } else if (res.status == 400) {
                if (data?.errors?.non_field) {
                    setError(data.errors.non_field);
                }
                if (data?.errors?.fields) {
                    setFormErrors({ ...data.errors.fields })
                }
            }
            else {
                setError(`${res.status}: ${res.statusText}`)
            }
        }
        catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        setLoading(true)
        setError("")
        try {
            const res = await fetch(
                productURL(id),
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": Cookies.get("csrftoken"),
                    },
                    credentials: "include"
                }
            )

            if (res.ok) {
                navigate("/settings/products")
                toast.success("Successfully deleted the product.")
            }
            else {
                setError(`${res.status}: ${res.statusText}`)
            }
        }
        catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    if (dataLoading === true) {
        return (
            <Card className="mt-5">
                <CardContent>
                    <p className='text-center text-3xl my-5'>Loading...</p>
                </CardContent>
            </Card >
        )
    }

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">
                        <div className='flex items-center justify-between'>
                        Product Details
                        {
                            formData.is_available &&
                            <Link className='text-blue-700' to={`/products/${formData.id}`}><Eye size={30} /></Link> 
                        }
                        </div>
                        </CardTitle>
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
                                <Label htmlFor="id" className="mb-1">ID</Label>
                                <Input
                                    id="id"
                                    type="text"
                                    value={formData.id}
                                    readOnly
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="name" className="mb-1">Name</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => { setFormData({ ...formData, name: e.target.value }) }}
                                    required
                                />
                                {formErrors?.name && <span className='text-red-700 ms-1'>{formErrors.name}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="short_description" className="mb-1">Short Description</Label>
                                <Input
                                    id="short_description"
                                    type="text"
                                    value={formData.short_description}
                                    onChange={(e) => { setFormData({ ...formData, short_description: e.target.value }) }}
                                    required
                                />
                                {formErrors?.short_description && <span className='text-red-700 ms-1'>{formErrors.short_description}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="long_description" className="mb-1">Long Description</Label>
                                <Textarea
                                    id="long_description"
                                    className="resize-none"
                                    value={formData.long_description || ""}
                                    onChange={(e) => { setFormData({ ...formData, long_description: e.target.value }) }}
                                />
                                {formErrors?.long_description && <span className='text-red-700 ms-1'>{formErrors.long_description}</span>}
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

                            <div className="flex">
                                <Checkbox
                                    id="is_available"
                                    checked={formData.is_available}
                                    onCheckedChange={(e) => { setFormData({ ...formData, is_available: !formData.is_available }) }}

                                />
                                <Label htmlFor="is_available" className="mb-1 ms-3">Is Available</Label>
                                {formErrors?.is_available && <span classis_available='text-red-700 ms-1'>{formErrors.name}</span>}
                            </div>

                            <div className='flex'>

                                <Button type="submit" className="w-fit cursor-pointer" disabled={loading}>
                                    Save
                                </Button>

                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="destructive" className="cursor-pointer ms-3 w-fit" disabled={loading} ><Trash /> Delete</Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete this product from our servers.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
                                            <AlertDialogAction className="cursor-pointer" onClick={() => { handleDelete(formData.id) }}>Delete</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </div>
                    </form>
                </CardContent>
            </Card>
            <ProductImages productImages={images} prod_id={formData.id} />
            <ProductFeatures productFeatures={features} prod_id={formData.id} />
        </>
    )
}

export default EditProduct
