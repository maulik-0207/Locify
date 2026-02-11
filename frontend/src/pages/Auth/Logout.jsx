import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router';
import Cookies from "js-cookie";
import { UserContext } from '@/context/UserContext';
import { logoutURL } from '@/utils/api';
import { toast } from "sonner"

const Logout = () => {

    const { user, setUser } = useContext(UserContext);
    const navigate = useNavigate()

    useEffect(() => {
        async function logoutUser() {
            try {
                const res = await fetch(
                    logoutURL,
                    {
                        method: "POST",
                        headers: {
                            'Content-Type': 'application/json',
                            "X-CSRFToken": Cookies.get("csrftoken"),
                        },
                        credentials: "include",
                    }
                );

                const defaultUserContext = {
                    username: "",
                    email: "",
                    profile_image: ""
                }

                if (res.ok) {
                    setUser({ ...user, ...defaultUserContext, isAuthorized: false })
                    toast.success("Logged out successfully.")
                    navigate("/login")
                } else {
                    toast.error("Unable to logout.")
                    navigate("/")
                }
            }
            catch (err) {
                toast.error("Unable to logout.")
                navigate("/")
            }
        }

        logoutUser();

    }, [])
    return (
        <p className='text-center text-3xl mt-3'>Logging you out...</p>
    )
}

export default Logout