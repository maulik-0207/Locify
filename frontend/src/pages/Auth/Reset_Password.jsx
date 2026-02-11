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
import { Link, useNavigate, useParams } from 'react-router'
import { UserContext } from '@/context/UserContext'
import { resetPasswordURL } from '@/utils/api'
import Cookies from "js-cookie";
import { toast } from "sonner"

const Reset_Password = () => {

    const { user, setUser } = useContext(UserContext);
    let navigate = useNavigate();

    const {uuid} = useParams();

    const [formData, setFormData] = useState({
        password: "",
        confirm_password: "",
    })

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [formErrors, setFormErrors] = useState({
        password: "",
        confirm_password: "",
    });

    useEffect(() => {
        function checkAuth() {
            if (user.isAuthorized === true) {
                navigate("/")
            }
        }
        checkAuth();
    }, [])

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setError("")
        setFormErrors({
            password: "",
            confirm_password: "",
        })

        try {
            const res = await fetch(
                resetPasswordURL,
                {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        "X-CSRFToken": Cookies.get("csrftoken"),
                    },
                    credentials: "include",
                    body: JSON.stringify({ ...formData, uuid: uuid })
                }
            )

            const data = await res.json();

            if (res.ok) {
                toast.success("Password reset successfully.")
                navigate("/login");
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
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-2xl">Reset Password</CardTitle>
                            {error &&
                                <CardDescription className="text-red-700">
                                    {error}
                                </CardDescription>
                            }
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit}>
                                <div className="flex flex-col gap-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="password">Password</Label>
                                        <Input
                                            id="password"
                                            type="Password"
                                            value={formData.password}
                                            onChange={(e) => { setFormData({ ...formData, password: e.target.value }) }}
                                            required
                                        />
                                        {formErrors.password && <span className='text-red-700 ms-1'>{formErrors.password}</span>}
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="confirm_password">Confirm Password</Label>
                                        <Input
                                            id="confirm_password"
                                            type="Password"
                                            value={formData.confirm_password}
                                            onChange={(e) => { setFormData({ ...formData, confirm_password: e.target.value }) }}
                                            required
                                        />
                                        {formErrors.confirm_password && <span className='text-red-700 ms-1'>{formErrors.confirm_password}</span>}
                                    </div>
                                    <Button type="submit" className="w-full cursor-pointer" disabled={loading}>
                                        Reset Password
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

export default Reset_Password
