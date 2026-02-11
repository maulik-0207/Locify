import React, { useContext, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Search from '@/components/Navbar/Search'
import ProductCard from './Products/ProductCard'
import { nearByProductURL, nearByShopURL } from '@/utils/api'
import { useNavigate, useSearchParams } from 'react-router'
import { UserContext } from '@/context/UserContext'
import ShopCard from './Shops/ShopCard'
import { Separator } from '@radix-ui/react-dropdown-menu'

const Home = () => {

  const [products, setProducts] = useState([])
  const [shops, setShops] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useContext(UserContext);
  const navigate = useNavigate();


  useEffect(() => {
    async function getNearByProducts() {
      try {
        const res = await fetch(
          nearByProductURL + `?lon=${user.location.longitude}&lat=${user.location.latitude}`,
          {
            method: 'GET'
          }
        )

        if (res.ok) {
          const data = await res.json();
          setProducts(data.data || [])
        }
      } catch {

      } finally {
        setLoading(false);
      }
    }
    async function getNearByShops() {
      try {
        const res = await fetch(
          nearByShopURL + `?lon=${user.location.longitude}&lat=${user.location.latitude}`,
          {
            method: 'GET'
          }
        )

        if (res.ok) {
          const data = await res.json();
          setShops(data.data || [])
        }
      } catch {

      } finally {
        setLoading(false);
      }
    }
    getNearByProducts()
    getNearByShops()
  }, [])

  return (
    <div className="w-full max-w-screen mx-auto px-4">

      {/* 1. Hero Section */}
      <section className="text-center py-10 space-y-4">
        <h1 className="text-4xl font-bold">Discover What’s Around You</h1>
        <p className="text-gray-600">Find nearby products, shops, and services in real-time</p>
        <div className="max-w-2xl mx-auto">
          <Search />
        </div>
      </section>

      {/* 3. Nearby Products Carousel */}
      <section className="py-10">
        <h2 className="text-2xl font-semibold mb-4">Latest Products Near You</h2>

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
      </section>

      {/* 4. Nearby Shops Grid */}
      <section className="py-10">
        <h2 className="text-2xl font-semibold mb-4">Shops Near You</h2>
        <div className="flex gap-4 pb-2">
          {
            shops.length ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-items-center p-6">
                  {shops.map(shop => (
                    <ShopCard key={shop.id} shop={shop} />
                  ))}
                </div>
              </>
            ) : (
              <p className='text-center text-2xl'>No Shops Near by You.</p>
            )
          }
        </div>
      </section>

      {/* 5. Why Locify Section */}
      <section className="py-10 border rounded-xl px-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Why Choose Locify?</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {['Ease of Use', 'Nearby Shops', 'Search Products', 'Boost Local Business'].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-secondary shadow border">
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <Separator className='mb-5' />
      {/* 6. Call to Action */}
      <section className="py-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Are You a Shop Owner?</h2>
        <p className="text-gray-600 mb-4">Create your shop profile on Locify and reach more local customers.</p>
        <Button variant="default" size="lg" className="cursor-pointer" onClick={() => { navigate("/register") }}>Get Started</Button>
      </section>

    </div>
  )
}

export default Home
