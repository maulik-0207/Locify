import React from 'react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { baseURL } from "@/utils/api";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { UserContext } from "@/context/UserContext";
import { useContext } from "react";
import { Button } from "../ui/button";
import { Link } from 'react-router';
import { Separator } from '../ui/separator';

const UserMenu = () => {

    const { user } = useContext(UserContext)

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button size="icon" variant="ghost" className="relative p-0 rounded-full overflow-hidden">
                    {user.profile_image ? (
                        <Avatar className="cursor-pointer">
                            <AvatarImage src={baseURL + user.profile_image} />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                    ) : (
                        <Avatar className="cursor-pointer">
                            <AvatarImage src={baseURL + '/static/images/unknown_user.jpg'} />
                            <AvatarFallback>NA</AvatarFallback>
                        </Avatar>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                {user.isAuthorized ? (
                    <>
                        {
                            user?.is_shop && (
                                <DropdownMenuItem>
                                    <Link to="/products/new" className="w-full">New Product</Link>
                                </DropdownMenuItem>
                            )
                        }
                        <DropdownMenuItem>
                            <Link to="/settings" className="w-full">Settings</Link>
                        </DropdownMenuItem>
                        <Separator />
                        <DropdownMenuItem>
                            <Link to="/logout" className="w-full">Logout</Link>
                        </DropdownMenuItem>
                    </>

                ) : (
                    <>
                        <DropdownMenuItem>
                            <Link to="/login" className="w-full">Login</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Link to="/register" className="w-full">Register</Link>
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default UserMenu
