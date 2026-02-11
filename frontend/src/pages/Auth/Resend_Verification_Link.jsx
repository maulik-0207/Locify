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
import { resend_Verification_LinkURL } from '@/utils/api'
import Cookies from "js-cookie";
import { toast } from "sonner"

const Resend_Verification_Link = () => {

    const { user } = useContext(UserContext);
    let navigate = useNavigate();

    const [formEmail, setFormEmail] = useState("")

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [formEmailError, setFormEmailError] = useState("");
    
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
        setFormEmailError("")

        try {
            const res = await fetch(
                resend_Verification_LinkURL,
                {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        "X-CSRFToken": Cookies.get("csrftoken"),
                    },
                    credentials: "include",
                    body: JSON.stringify({ email: formEmail })
                }
            )

            const data = await res.json();

            if (res.ok) {
                toast.success("Verification link has been resent to you e-mail.")
                navigate("/login");
            }
            else if (res.status == 400) {
                if (data?.errors?.non_field) {
                    setError(data.errors.non_field);
                }
                if (data?.errors?.fields) {
                    setFormEmailError(data.errors.fields.email)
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
                            <CardTitle className="text-2xl">Resend Verification Link</CardTitle>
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
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="abcd@example.com"
                                            value={formEmail}
                                            onChange={(e) => { setFormEmail(e.target.value) }}
                                            required
                                        />
                                        {formEmailError && <span className='text-red-700 ms-1'>{formEmailError}</span>}
                                    </div>
                                    <Button type="submit" className="w-full cursor-pointer" disabled={loading}>
                                        Send Link
                                    </Button>
                                </div>
                                <div className="mt-4 text-center text-sm">
                                    Already have a verified account?{" "}
                                    <Link to="/login" className="underline underline-offset-4">
                                        Login
                                    </Link>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default Resend_Verification_Link
