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
import { baseURL, productFeaturesURL, productFeatureURL, productImagesURL, productImageURL, shopImagesURL } from '@/utils/api'
import Cookies from "js-cookie";
import { toast } from "sonner"
import { Separator } from '@/components/ui/separator'
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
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
import { PlusIcon, Trash } from 'lucide-react'


const ProductFeatures = ({ prod_id, productFeatures }) => {

    const { user, setUser } = useContext(UserContext);
    let navigate = useNavigate();
    
    const [features, setFeatures] = useState(productFeatures)
    const [formData, setFormData] = useState({
        title: "",
        value: "",
    })
    const [formErrors, setFormErrors] = useState({
        title: "",
        value: "",
    });
    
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

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true)
        setError("")
        setFormErrors({
            title: "",
            value: "",
        })

        try {
            const res = await fetch(
                productFeaturesURL(prod_id),
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": Cookies.get("csrftoken"),
                    },
                    credentials: "include",
                    body: JSON.stringify({...formData}),
                }
            )

            const data = await res.json();

            if (res.ok) {
                setFeatures((prev) => [...prev, data.data])
                setFormData({
                    title: "",
                    value: "",
                })
                toast.success("Successfully added new feature.")
            } else if (res.status == 400) {
                if (data?.errors?.non_field) {
                    setError(data.errors.non_field);
                }
                if (data?.errors?.fields?.image) {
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

    async function handleDelete(id) {
        setLoading(true)
        setError("")
        try {
            const res = await fetch(
                productFeatureURL(prod_id, id),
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
                setFeatures((prev) => prev.filter((image) => image.id !== id));
                toast.success("Successfully deleted the feature.")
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

    return (
        <Card className="mt-5">
            <CardHeader>
                <CardTitle className="text-2xl">Product Features</CardTitle>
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
                        <p className='text-2xl font-bold text-center'>Add New Product Feature</p>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="title" className="mb-1">Title</Label>
                                <Input
                                    id="title"
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => { setFormData({ ...formData, title: e.target.value }) }}
                                    required
                                />
                                {formErrors?.title && <span className='text-red-700 ms-1'>{formErrors.title}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="value" className="mb-1">Value</Label>
                                <Input
                                    id="value"
                                    type="text"
                                    value={formData.value}
                                    onChange={(e) => { setFormData({ ...formData, value: e.target.value }) }}
                                    required
                                />
                                {formErrors?.value && <span className='text-red-700 ms-1'>{formErrors.value}</span>}
                            </div>
                        </div>
                            <Button type="submit" className="w-full cursor-pointer" disabled={loading}>
                                <PlusIcon />
                                Add
                            </Button>
                    </div>
                </form>
                <Separator className="mt-4" decorative={true} />
                <Table className='mt-5'>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Number</TableHead>
                            <TableHead>Title</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead>Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {features.length || null ? (
                            features.map((feature, index) => {
                                return <TableRow key={index}>
                                    <TableCell className="font-medium">{index + 1}</TableCell>
                                    <TableCell>{feature.title}</TableCell>
                                    <TableCell>{feature.value}</TableCell>
                                    <TableCell><div>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="destructive" className="cursor-pointer" disabled={loading} ><Trash /> Delete</Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        This action cannot be undone. This will permanently delete this feature from our servers.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
                                                    <AlertDialogAction className="cursor-pointer" onClick={() => { handleDelete(feature.id) }}>Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>

                                    </div>
                                    </TableCell>
                                </TableRow>
                            })
                        ) : (

                            <TableRow>
                                <TableCell colspan={4} className="text-center">No Features.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>

            </CardContent>
        </Card >
    )
}

export default ProductFeatures
