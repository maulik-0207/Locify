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
import { baseURL, productImagesURL, productImageURL, shopImagesURL } from '@/utils/api'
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


const ProductImages = ({ prod_id, productImages }) => {

    const { user, setUser } = useContext(UserContext);
    let navigate = useNavigate();

    const [images, setImages] = useState(productImages || [])
    const formImage = useRef()
    const [formImageError, setFormImageError] = useState("");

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
        if (!formImage.current.files[0]) {
            setFormImageError("Please select a file to upload.");
            setLoading(false);
            return;
        }
        setError("")
        setFormImageError('')


        const form = new FormData();
        form.append("image", formImage.current.files[0]);

        try {
            const res = await fetch(
                productImagesURL(prod_id),
                {
                    method: "POST",
                    headers: {
                        "X-CSRFToken": Cookies.get("csrftoken"),
                    },
                    credentials: "include",
                    body: form,
                }
            )

            const data = await res.json();

            if (res.ok) {
                setImages((prev) => [...prev, data.data])
                formImage.current.value = "";
                toast.success("Successfully added new image.")
            } else if (res.status == 400) {
                if (data?.errors?.non_field) {
                    setError(data.errors.non_field);
                }
                if (data?.errors?.fields?.image) {
                    setFormImageError(data.errors.fields.image)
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
                productImageURL(prod_id, id),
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
                setImages((prev) => prev.filter((image) => image.id !== id));
                toast.success("Successfully deleted the image.")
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
                <CardTitle className="text-2xl">Product Images</CardTitle>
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
                        <p className='text-2xl font-bold text-center'>Add New Product Image</p>

                        <div>
                            <div className='flex justify-center items-center gap-5 mb-2'>
                                <Input
                                    id="image"
                                    ref={formImage}
                                    type="file"
                                    required
                                    accept="image/*"
                                />

                                <Button type="submit" className="w-fit cursor-pointer" disabled={loading}>
                                    <PlusIcon />
                                    Add
                                </Button>
                            </div>
                            {formImageError && <span className='text-red-700 ms-1'>{formImageError}</span>}
                        </div>
                    </div>
                </form>
                <Separator className="mt-4" decorative={true} />
                <Table className='mt-5'>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Number</TableHead>
                            <TableHead>Image</TableHead>
                            <TableHead>Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {images.length || null ? (
                            images.map((image, index) => {
                                return <TableRow key={index}>
                                    <TableCell className="font-medium">{index + 1}</TableCell>
                                    <TableCell><img src={`${baseURL}${image.image}`} width={200} /></TableCell>
                                    <TableCell><div>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="destructive" className="cursor-pointer" disabled={loading} ><Trash /> Delete</Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        This action cannot be undone. This will permanently delete this image from our servers.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
                                                    <AlertDialogAction className="cursor-pointer" onClick={() => { handleDelete(image.id) }}>Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>

                                    </div>
                                    </TableCell>
                                </TableRow>
                            })
                        ) : (

                            <TableRow>
                                <TableCell colspan={3} className="text-center">No Images.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>

            </CardContent>
        </Card >
    )
}

export default ProductImages
