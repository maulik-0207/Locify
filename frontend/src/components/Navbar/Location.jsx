import React, { useContext, useEffect, useRef, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from "@/components/ui/command"
import { UserContext } from '@/context/UserContext'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useIsMobile } from '@/hooks/use-mobile'
import LocationMap from './LocationMap'

const MapCenterUpdater = ({ latitude, longitude }) => {
    const map = useMap();
    useEffect(() => {
        map.setView([latitude, longitude]);
    }, [latitude, longitude, map]);
    return null;
};

const Location = () => {

    const isMobile = useIsMobile()
    const [searchQuery, setSearchQuery] = useState("");
    const { user, setUser, changeLocation } = useContext(UserContext);
    const [open, setOpen] = useState(false)
    const [locations, setLocations] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        async function getLocationData() {
            const search_query = `https://nominatim.openstreetmap.org/search.php?q=Delhi,India&dedupe=0&accept-language=english&limit=15&format=json`
            setLoading(true)

            try {
                const res = await fetch(
                    search_query,
                    {
                        method: "GET",
                    }
                )

                if (res.ok) {
                    const data = await res.json();
                    const res_locations = [];
                    for (let i = 0; i < data.length; i++) {
                        const res_loc = {
                            display_name: data[i].display_name,
                            latitude: data[i].lat,
                            longitude: data[i].lon,
                        }
                        res_locations.push(res_loc);
                    }
                    setLocations(res_locations)
                } else {
                    setLocations([])
                }
            } catch {
                setLocations([])
            } finally {
                setLoading(false)
            }
        }
        getLocationData()
    }, [])

    function changeSLocation(display_name, latitude, longitude) {
        changeLocation(display_name, latitude, longitude)
        setOpen(false);
    }

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (searchQuery.trim().length > 2) {
                searchLocation(searchQuery);
            }
        }, 500); // 500ms debounce

        return () => clearTimeout(delayDebounce);
    }, [searchQuery]);

    async function searchLocation(query) {
        const search_query = `https://nominatim.openstreetmap.org/search.php?q=${query}&dedupe=0&accept-language=english&limit=15&format=json`
        setLoading(true)

        try {
            const res = await fetch(
                search_query,
                {
                    method: "GET",
                }
            )

            if (res.ok) {
                const data = await res.json();
                const res_locations = [];
                for (let i = 0; i < data.length; i++) {
                    const res_loc = {
                        display_name: data[i].display_name,
                        latitude: data[i].lat,
                        longitude: data[i].lon,
                    }
                    res_locations.push(res_loc);
                }
                setLocations(res_locations)

            } else {
                setLocations([])
            }
        } catch {
            setLocations([])
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <div className="w-full h-15 cursor-pointer text-center bg-slate-100 rounded-2xl flex justify-center items-center dark:bg-gray-700 p-3">
                    {
                        user.location.display_name ? (
                            <>
                                {
                                    isMobile ? (
                                        String(user.location.display_name).slice(0, 35)

                                    ) : (
                                        String(user.location.display_name).slice(0, 50)
                                    )
                                }
                            </>

                        ) : (
                            <>
                                Lat: {user.location.latitude} <br />
                                Lon : {user.location.longitude}
                            </>
                        )
                    }
                </div>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Current Location:</DialogTitle>
                    <DialogDescription>
                        {
                            user.location.display_name ? (
                                <>
                                    {user.location.display_name}
                                </>

                            ) : (
                                <>
                                    <b>Lat: </b> {user.location.latitude} &nbsp;&nbsp;&nbsp;
                                    <b>Lon : </b>{user.location.longitude}
                                </>
                            )
                        }
                    </DialogDescription>
                </DialogHeader>
                <Tabs defaultValue="map-location" className="w-full">
                    <TabsList className="w-full mb-3">
                        <TabsTrigger className="cursor-pointer" value="map-location">Map</TabsTrigger>
                        <TabsTrigger className="cursor-pointer" value="search-location">Search</TabsTrigger>
                    </TabsList>
                    <TabsContent value="map-location">
                        <LocationMap setOpen={setOpen} />
                    </TabsContent>
                    <TabsContent value="search-location">
                        <Command>
                            <CommandInput placeholder="Search Location" value={searchQuery} onValueChange={setSearchQuery} />
                            <CommandList>

                                {
                                    locations.length ? (
                                        <>
                                            <CommandEmpty>No results found.</CommandEmpty>
                                            {locations.map((location, index) => (
                                                <CommandItem
                                                key={index}
                                                className="cursor-pointer"
                                                onSelect={() =>
                                                    changeSLocation(
                                                        location.display_name,
                                                        location.latitude,
                                                        location.longitude
                                                    )
                                                }
                                                >
                                                    {location.display_name}
                                                </CommandItem>
                                            ))}
                                        </>
                                    ) : (
                                        <>
                                        
                                        {
                                            loading && <CommandEmpty>Loading...</CommandEmpty>
                                        }
                                        </>
                                    )
                                }

                                <CommandSeparator />
                            </CommandList>
                        </Command>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    )
}

export default Location
