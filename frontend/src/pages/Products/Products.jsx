import React, { useContext, useEffect, useRef, useState } from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Link, useNavigate } from 'react-router'
import { UserContext } from '@/context/UserContext'
import { ProductsURL } from '@/utils/api'
import Cookies from "js-cookie";
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { CircleCheck, CircleX, Pencil } from 'lucide-react'


const Products = () => {

    const { user, setUser } = useContext(UserContext);
    let navigate = useNavigate();

    const [dataLoading, setDataLoading] = useState(true);
    const [error, setError] = useState("");
    const [products, setProducts] = useState([]);

    useEffect(() => {
        function checkAuth() {
            if (user.isAuthorized === false || user?.is_shop === false) {
                navigate("/")
            }
        }
        async function getProductsData() {
            try {
                const res = await fetch(
                    ProductsURL,
                    {
                        method: "GET",
                        headers: {
                            "X-CSRFToken": Cookies.get("csrftoken"),
                            "Content-Type": "application/json",
                        },
                        credentials: "include"
                    }
                )

                if (res.ok) {
                    const data = await res.json();
                    setProducts(data.data)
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
        getProductsData();

    }, [])

    function formatDate(date) {
        var d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear();

        if (month.length < 2)
            month = '0' + month;
        if (day.length < 2)
            day = '0' + day;

        return [year, month, day].join('-');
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
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl">Products</CardTitle>
                <Separator />
                {
                    error &&
                    <CardDescription className="text-red-700">
                        {error}
                    </CardDescription>
                }
            </CardHeader>
            <CardContent>
                <Table>
                    <TableCaption>A list of your products.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead >No.</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Selling Price</TableHead>
                            <TableHead>Is available</TableHead>
                            <TableHead>Created On</TableHead>
                            <TableHead>Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.map((prod, index) => {
                            return (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{index + 1}</TableCell>
                                    <TableCell>
                                        {
                                            prod.is_available ?
                                                <Link to={`/products/${prod.id}`}>{prod.name}</Link>
                                                :
                                                <>{prod.name}</>
                                        }
                                    </TableCell>
                                    <TableCell>{prod.selling_price}</TableCell>
                                    <TableCell>{prod.is_available ? <CircleCheck color='green' /> : <CircleX color='red' />}</TableCell>
                                    <TableCell>{formatDate(prod.created_at)}</TableCell>
                                    <TableCell >
                                        <Button
                                            onClick={() => { navigate(`/settings/products/${prod.id}`) }}
                                            className="cursor-pointer"
                                        ><Pencil /></Button>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

export default Products
