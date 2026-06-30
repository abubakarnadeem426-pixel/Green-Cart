import React from 'react'

const Newsletter = () => {
  return (
    // Added 'w-full' and 'block' to ensure margins have room to push
    <div className="flex flex-col items-center justify-center text-center mt-24 pb-14 w-full">
        <h1 className="md:text-4xl text-2xl font-semibold text-gray-800">Never Miss a Deal!</h1>
        <p className="md:text-lg text-gray-500/70 pb-8 mt-2">
            Subscribe to get the latest offers, new arrivals, and exclusive discounts
        </p>
        
        <form className="flex items-center justify-center max-w-2xl w-full md:h-13 h-12 px-4">
            <input
                className="border border-gray-300 rounded-l-md h-full outline-none w-full px-4 text-gray-600 focus:border-emerald-500"
                type="email"
                placeholder="Enter your email id"
                required
            />
            <button 
                type="submit" 
                className="md:px-12 px-8 h-full text-white bg-[#49b48b] hover:bg-[#3e9a77] transition-all cursor-pointer rounded-r-md whitespace-nowrap"
            >
                Subscribe
            </button>
        </form>
    </div>
  )
}

export default Newsletter