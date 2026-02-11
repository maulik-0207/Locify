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
import { Link, useNavigate } from 'react-router'
import { UserContext } from '@/context/UserContext'
import { baseURL, profileURL } from '@/utils/api'
import Cookies from "js-cookie";
import { toast } from "sonner"
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@radix-ui/react-avatar'

const Security = () => {

  const { user, setUser } = useContext(UserContext);
  let navigate = useNavigate();

  const [formData, setFormData] = useState({
    // username: user.username,
    // profile_image: "",
  })
  const [formErrors, setFormErrors] = useState({
    // username: "",
    // profile_image: "",
  });
  // const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    function checkAuth() {
      if (user.isAuthorized === false) {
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
      // username: "",
      // profile_image: "",
    })

    const form = new FormData();
    // form.append("username", formData.username);

    // if (formData.profile_image) {
    //   form.append("profile_image", formData.profile_image);
    // }
    
    try {
      // const res = await fetch(
      //   profileURL,
      //   {
      //     method: "PUT",
      //     headers: {
      //       "X-CSRFToken": Cookies.get("csrftoken"),
      //     },
      //     credentials: "include",
      //     body: form,
      //   }
      // )

      // const data = await res.json();

      // console.log(data)

      // if (res.ok) {
      //   setUser({ ...user, ...data.data })
      //   fileInputRef.current.value = ""; 
      //   toast.success("Profile updated successfully.")
      // }
      // else if (res.status == 400) {
      //   if (data?.errors?.non_field) {
      //     setError(data.errors.non_field);
      //   }
      //   if (data?.errors?.fields) {
      //     setFormErrors({ ...data.errors.fields })
      //   }
      // }
      // else {
      //   setError(res.statusText)
      // }
    }
    catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Security</CardTitle>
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

            {/* <div className="grid gap-2">
              <Label htmlFor="username" className="mb-1">Username</Label>
              <Input
                id="username"
                type="text"
                maxLength={30}
                value={formData.username}
                onChange={(e) => { setFormData({ ...formData, username: e.target.value }) }}
                required
              />
              {formErrors?.username && <span className='text-red-700 ms-1'>{formErrors.username}</span>}
            </div> */}

            {/* <div className="grid gap-2">
              <Label htmlFor="profile_image" className="mb-1">Profile Image</Label>
              <Avatar >
                <AvatarImage className='w-80' src={baseURL + user.profile_image} />
                <AvatarFallback>Profile Image</AvatarFallback>
              </Avatar>
              <Input
                ref={fileInputRef}
                id="profile_image"
                type="file"
                onChange={(e) => { setFormData({ ...formData, profile_image: e.target.files[0] }) }}
                accept="image/*"
              />
              {formErrors?.profile_image && <span className='text-red-700 ms-1'>{formErrors.profile_image}</span>}
            </div> */}

            {/* <Button type="submit" className="w-fit cursor-pointer" disabled={loading}>
              Save
            </Button> */}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default Security
