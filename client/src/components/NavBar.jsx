import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useAppcontext } from '../context/Appcontext'
import {toast} from 'react-hot-toast'

const NavBar = () => {
    const [open, setOpen] = React.useState(false)
    const {
        user,
        setUser,
        setShowUserLogin,
        navigate,
        searchQuery,
        setSearchQuery,
        getCartCount,
        axios
    } = useAppcontext();
    const logout = async () => {
       try {
        const {data} = await axios.get('/api/user/logout');
        if(data.success){
            toast.success(data.message|| "Logged out successfully")
            setUser(null)
           navigate('/')
        }else{
            toast.error(data.message)
           
        }
       } catch (error) {
        //    toast.error(error.message)
            console.error("Logout request error details:", error.message);
       }
    }
     
    useEffect(()=>{
        if(searchQuery.length>0){
            navigate('/products')
        }
    },[searchQuery])
    return (
        <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
            {/* LOGO */}
            <NavLink to="/" onClick={() => setOpen(false)}>
                <img src={assets.logo} alt="log" className="h-12 w-auto object-contain" />
            </NavLink>
            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/products">All Product</NavLink>
                <NavLink to="/">Contact</NavLink>
                {/* Search Box */}
                <div className="hidden lg:flex items-center text-sm gap-2 border
                 border-gray-300 px-3 rounded-full">
                    <input onChange={(e)=> setSearchQuery(e.target.value)}
                     className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" 
                     type="text" placeholder="Search products" />
                    <img src={assets.search_icon} alt='search' className='w-4 h-4' />
                </div>
                <div onClick={() => navigate('/cart')} className="relative cursor-pointer">
                    <img src={assets.nav_cart_icon} alt='cart' className='w-6 opacity-80' />
                    <button className="absolute -top-2 -right-3 text-xs text-white 
                    bg-primary w-[18px] h-[18px] rounded-full">{getCartCount()}</button>
                </div>
                {/* Login Button */}
                {!user ? (
                    <button onClick={() => setShowUserLogin(true)} className="px-8 py-2 bg-[var(--color-primary)]
                     hover:bg-[var(--color-primary-dull)] text-white rounded-full cursor-pointer">Login</button>
                ) : (
                    <div className='relative group'>
                        <img src={assets.profile_icon} alt="" className="w-10 cursor-pointer" />
                        <div className="absolute right-0 top-full pt-3 hidden group-hover:block z-50">
                            <ul className="bg-white shadow-xl rounded-md text-sm border border-gray-100 min-w-32
                             overflow-hidden">
                            <li onClick={() => navigate("/my-orders")} className="px-5 py-2.5 hover:bg-gray-100
                             cursor-pointer whitespace-nowrap transition-colors">My Orders</li>
                            <hr className="border-gray-50" />
                            <li onClick={logout} className="px-5 py-2.5 hover:bg-gray-100 cursor-pointer 
                            whitespace-nowrap transition-colors ">Logout</li>
                            </ul>
                        </div>
                    </div>
                )}
            </div>
            {/* Mobile Button */}
            <div className='flex items-center gap-6 sm:hidden'>
                <div onClick={() => navigate('/cart')} className="relative cursor-pointer">
                    <img src={assets.nav_cart_icon} alt='cart' className='w-6 opacity-80' />
                    <button className="absolute -top-2 -right-3 text-xs text-white 
                    bg-primary w-[18px] h-[18px] rounded-full">{getCartCount()}</button>
                </div> 
             <button onClick={() => setOpen(!open)} className="">
                <img src={assets.menu_icon} alt='menu' />
            </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className={`${open ? 'flex' : 'hidden'} absolute top-[60px] left-0 w-full 
                bg-white shadow-md py-4 flex-col px-5 text-sm md:hidden`}>
                    <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
                    <NavLink to="/products" onClick={() => setOpen(false)}>All Products</NavLink>
                    {user && <NavLink to="/products" onClick={() => setOpen(false)}>My Orders</NavLink>}
                    <NavLink to="/" onClick={() => setOpen(false)}>Contact</NavLink>
                    {!user ? (
                        <button onClick={() => { setOpen(false); setShowUserLogin(true); }} className="mt-4 
                        px-8 py-2bg-primary hover:bg-primary-dull text-white rounded-full">Login</button>
                    ) : (
                        <button onClick={logout} className="mt-4 px-8 py-2 bg-primary hover:bg-primary-dull
                         text-white rounded-full">Logout</button>
                    )}
                </div>
            )}
        </nav>
    )
}

export default NavBar