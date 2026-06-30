import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const MainBar = () => {
  return (
    <div className='relative'>
      <img src={assets.main_banner_bg} alt='banner' className='w-full hidden md:block'/>
      <img src={assets.main_banner_bg_sm} alt='banner' className='w-full md:hidden'/>
      <div className='absolute top-1/2 left-6 md:left-16 -translate-y-1/2 max-w-2xl text-white space-y-4'>
        <h1 className='text-3xl md:text-5xl font-extrabold leading-tight text-gray-900'>Freshness You Can Trust, Savings You Will Love!</h1>
        <div className='flex items-center mt-6 font-medium'>
          <Link to={'/products'} className='group flex items-center gap-2 px-7 md:px-9 py-3 bg-primary hover:bg-primary-dull transition rounded text-white cursor-pointer'>
            Shop Now
            <img className='md:hidden transition group:focus:translate-x-1' src={assets.white_arrow_icon} alt='arrow'/>
          </Link>
          <Link to={'/products'} className='group hidden md:flex items-center text-gray-900 gap-2 px-9 py-3 cursor-pointer'>
            Explore Deals
            <img className='transition group-hover:translate-x-1' src={assets.black_arrow_icon} alt='arrow'/>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default MainBar