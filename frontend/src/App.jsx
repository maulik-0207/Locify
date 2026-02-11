import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/Home'
import Login from './pages/Auth/Login'
import Navbar from './components/Navbar/Navbar'
import { ThemeProvider } from './components/theme-provider'
import { UserContextProvider } from './context/UserContext'
import Logout from './pages/Auth/Logout'
import Register from './pages/Auth/Register'
import Resend_Verification_Link from './pages/Auth/Resend_Verification_Link'
import Verify_Account from './pages/Auth/Verify_Account'
import { Toaster } from "@/components/ui/sonner"
import Forgot_Password from './pages/Auth/Forgot_Password'
import Reset_Password from './pages/Auth/Reset_Password'
import Profile from './pages/Auth/Settings/Profile'
import SettingsLayout from './pages/Auth/Settings/SettingsLayout'
import Account from './pages/Auth/Settings/Account'
import Security from './pages/Auth/Settings/Security'
import NewShop from './pages/Auth/Settings/NewShop'
import Shop from './pages/Auth/Settings/Shop'
import ProductDetail from './pages/Products/ProductDetail'
import NewProduct from './pages/Products/NewProduct'
import Products from './pages/Products/Products'
import EditProduct from './pages/Products/EditProduct'
import Search from './pages/Products/Search'
import Footer from './components/Footer'
import ShopDetail from './pages/ShopDetail'

function App() {

  return (
    <BrowserRouter>

      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <UserContextProvider>

          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />

            {/* Auth Routes */}
            <Route path='/login' element={<Login />} />
            <Route path='/logout' element={<Logout />} />
            <Route path='/register' element={<Register />} />
            <Route path='/verify-account/:uuid' element={<Verify_Account />} />
            <Route path='/resend-verification-link' element={<Resend_Verification_Link />} />
            <Route path='/forgot-password' element={<Forgot_Password />} />
            <Route path='/reset-password/:uuid' element={<Reset_Password />} />

            <Route element={<SettingsLayout />} >
              <Route path='/settings' element={<Profile />} />
              <Route path='/settings/account' element={<Account />} />
              <Route path='/settings/security' element={<Security />} />
              <Route path='/settings/convert-to-shop' element={<NewShop />} />
              <Route path='/settings/shop' element={<Shop />} />
              <Route path='/settings/products' element={<Products />} />
              <Route path='/settings/products/:id' element={<EditProduct />} />
            </Route>

            <Route path='/products/:id' element={<ProductDetail />} />
            <Route path='/shops/:username' element={<ShopDetail />} />
            <Route path='/products/new' element={<NewProduct />} />
            <Route path='/search' element={<Search />} />

          </Routes>
          <Footer />
        </UserContextProvider>
        <Toaster position="bottom-left" richColors={true} />
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
