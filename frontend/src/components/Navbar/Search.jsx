import React, { useContext, useEffect, useState } from 'react'
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { UserContext } from '@/context/UserContext';
import { useNavigate, useSearchParams } from 'react-router';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"


const Search = () => {

    const [searchParams] = useSearchParams();
    const { user } = useContext(UserContext);
    const navigate = useNavigate();
    const [query, setQuery] = useState(searchParams.get('q') || '');
    const [range, setRange] = useState("10000");

    useEffect(() => {
        setQuery(searchParams.get('q') || '');
    }, [searchParams]);

    function onSubmitHandler(e) {
        e.preventDefault()
        if (query) {
            navigate(`/search?q=${encodeURIComponent(query)}&lon=${user.location.longitude}&lat=${user.location.latitude}&range=${range}`)
        }
    }

    return (
        <form onSubmit={onSubmitHandler}>
            <div className="flex">
                <Select 
                onValueChange={(e)=> {setRange(e)}} defaultValue={range}
                >
                    <SelectTrigger className="w-[100px] rounded-e-none text-md p-[19px]">
                        <SelectValue placeholder="Range" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="5000">5km</SelectItem>
                        <SelectItem value="10000">10km</SelectItem>
                        <SelectItem value="15000">15km</SelectItem>
                        <SelectItem value="20000">20km</SelectItem>
                        <SelectItem value="25000">25km</SelectItem>
                    </SelectContent>
                </Select>
                <div className="relative w-full">
                    <Input type={"search"} value={query} onChange={(e) => { setQuery(e.target.value) }} placeholder="Search" required className="rounded-s-none h-10" />
                    <Button type="submit" className="rounded-e-lg rounded-s-none absolute top-0 end-0 p-2.5 h-full cursor-pointer">
                        <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                        </svg>
                    </Button>
                </div>
            </div>
        </form>
    )
}

export default Search
