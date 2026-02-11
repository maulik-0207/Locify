import React from 'react'
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import SettingsSidebar from './SettingsSidebar'
import { Outlet } from 'react-router'
import { Separator } from '@/components/ui/separator'

const SettingsLayout = () => {
    return (
        <SidebarProvider>
            <SettingsSidebar />
            <main className='p-2 w-full'>
                <div className='p-1 mb-3 md:hidden'>
                    <SidebarTrigger className="cursor-pointer" />
                    <Separator />
                </div>
                <div className='w-full'>
                    <Outlet />
                </div>
            </main>
        </SidebarProvider>
    )
}

export default SettingsLayout
