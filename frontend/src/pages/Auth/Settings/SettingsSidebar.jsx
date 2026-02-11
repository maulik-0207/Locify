import React, { useContext, useEffect } from 'react'
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Link, useLocation } from 'react-router'
import { Box, Lock, Settings, Store, User, UserCog2Icon } from "lucide-react"
import { UserContext } from '@/context/UserContext'


const SettingsSidebar = () => {

    const { user, setUser } = useContext(UserContext);

    const location = useLocation();

    return (
        <Sidebar className="sticky" variant="floating">
            <SidebarContent className="p-1">
                <SidebarMenu>

                    <SidebarMenuItem>
                        <SidebarMenuButton asChild size='lg' isActive={location.pathname === '/settings' ? "true" : ""}>
                            <Link to='/settings'>
                                <User />
                                <span>Profile</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                        <SidebarMenuButton asChild size='lg' isActive={location.pathname === '/settings/account' ? "true" : ""}>
                            <Link to='/settings/account'>
                                <Settings />
                                <span>Account</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                    {
                        user.is_shop ? (
                            <>
                                <SidebarMenuItem>
                                    <SidebarMenuButton asChild size='lg' isActive={location.pathname === '/settings/shop' ? "true" : ""}>
                                        <Link to='/settings/shop'>
                                            <Store />
                                            <span>Shop</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton asChild size='lg' isActive={location.pathname === '/settings/products' ? "true" : ""}>
                                        <Link to='/settings/products'>
                                            <Box />
                                            <span>Products</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </>
                        ) : (
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild size='lg' isActive={location.pathname === '/settings/convert-to-shop' ? "true" : ""}>
                                    <Link to='/settings/convert-to-shop'>
                                        <UserCog2Icon />
                                        <span>Convert to Shop</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        )
                    }

                    <SidebarMenuItem>
                        <SidebarMenuButton asChild size='lg' isActive={location.pathname === '/settings/security' ? "true" : ""}>
                            <Link to='/settings/security'>
                                <Lock />
                                <span>Security</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
    )
}

export default SettingsSidebar
