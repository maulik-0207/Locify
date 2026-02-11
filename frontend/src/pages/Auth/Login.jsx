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
import { loginURL } from '@/utils/api'
import Cookies from "js-cookie";
import { toast } from "sonner"


const Login = () => {

  const { user, setUser } = useContext(UserContext);
  let navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formErrors, setFormErrors] = useState({
    username: "",
    password: "",
  });

  useEffect(() => {
    function checkAuth() {
      if (user.isAuthorized === true) {
        navigate("/")
      }
    }
    checkAuth();
  }, [])

  async function handleLoginSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setFormErrors({
      username: "",
      password: "",
    })

    try {
      const res = await fetch(
        loginURL,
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
        setUser({ ...user, ...data.data, isAuthorized: true })
        toast.success("Logged in successfully.")
        navigate("/");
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
              <CardTitle className="text-2xl">Login</CardTitle>
              {error &&
                <CardDescription className="text-red-700">
                  {error}
                </CardDescription>
              }
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLoginSubmit}>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="abcd"
                      value={formData.username}
                      onChange={(e) => { setFormData({ ...formData, username: e.target.value }) }}
                      required
                    />
                    {formErrors.username && <span className='text-red-700 ms-1'>{formErrors.username}</span>}
                  </div>
                  <div className="grid gap-2">
                    <div className="flex items-center">
                      <Label htmlFor="password">Password</Label>
                      <Link
                        to="/forgot-password"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </Link>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => { setFormData({ ...formData, password: e.target.value }) }}
                    />
                    {formErrors.password && <span className='text-red-700 ms-1'>{formErrors.password}</span>}
                  </div>
                  <Button type="submit" className="w-full cursor-pointer" disabled={loading}>
                    Login
                  </Button>
                </div>
                <div className="mt-4 text-center text-sm">
                  Don&apos;t have an account?{" "}
                  <Link to="/register" className="underline underline-offset-4">
                    Register
                  </Link>
                </div>
                <div className="mt-4 text-center text-sm">
                  Didn&apos;t receive verification link?{" "}
                  <Link to="/resend-verification-link" className="underline underline-offset-4">
                    Resend Link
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

export default Login
