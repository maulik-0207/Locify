import React, { useContext, useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import { useNavigate, useSearchParams } from 'react-router';
import { UserContext } from '@/context/UserContext';
import { productSearchURL } from '@/utils/api';

const Search = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const { user } = useContext(UserContext);
    let navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        async function getProductData() {
            try {
                const res = await fetch(
                    productSearchURL + `?q=${encodeURIComponent(searchParams.get('q'))}&lon=${searchParams.get('lon')}&lat=${searchParams.get('lat')}&range=${searchParams.get('range')}`,
                    {
                        method: 'GET',
                    }
                )

                if (res.ok) {
                    const data = await res.json()
                    setProducts( data.data  || [])
                } else {
                    setError(`${res.status}: ${res.statusText}`)
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false)
            }
        }
        getProductData();
    }, [searchParams])

    if (loading) {
        return <p className='text-center text-5xl mt-5'>Loading...</p>
    }

    if (error) {
        return <p className='text-center text-5xl text-red-500 mt-5'>{error}</p>
    }

    return (
        <>
            {
                products.length ? (
                    <>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 justify-items-center p-6">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </>
                ) : (
                    <>
                    <p className='text-center mt-5 text-5xl'>No such products near by you.</p>
                    </>
                )
            }
        </>
    )
}

export default Search
