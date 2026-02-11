import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router';
import Cookies from "js-cookie";
import { verify_AccountURL } from '@/utils/api';
import { toast } from "sonner"

const Verify_Account = () => {
    const navigate = useNavigate()
    const {uuid} = useParams();


    useEffect(() => {
        async function verifyAccount() {
            try {
                const res = await fetch(
                    verify_AccountURL,
                    {
                        method: "POST",
                        headers: {
                            'Content-Type': 'application/json',
                            "X-CSRFToken": Cookies.get("csrftoken"),
                        },
                        credentials: "include",
                        body: JSON.stringify({ uuid: uuid })
                    }
                );

                if (res.ok) {
                    toast.success("Account verified successfully.")
                    navigate("/login");
                } else {
                    toast.error("Unable to verify account.")
                    navigate("/login");
                }
            }
            catch (err) {
                toast.error("Unable to verify account.")
                navigate("/login");
            }
        }

        verifyAccount();
    }, [])

    return (
        <p className='text-center text-3xl mt-3'>Verifying Account....</p>
    )
}

export default Verify_Account
