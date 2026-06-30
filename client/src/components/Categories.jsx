import React from 'react'
import {  categories } from '../assets/assets'
import { useAppcontext } from '../context/Appcontext'

const Categories = () => {
    const {navigate} = useAppcontext()
  return (
    <div className='mt-16'>
      <p className='text-2xl md:text-3xl font-medium'>Categories</p>
      
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 mt-6 gap-3 md:gap-6'>
        
        {/* Category Item Card */}

        {categories.map((category, index)=>(
        <div key={index} className='group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center bg-green-50 hover:bg-green-100 transition-all duration-300'
         style={{backgroundColor: category.bgColor}}
         onClick={()=>{
              navigate (`/products/${category.path.toLowerCase()}`);
              scrollTo(0,0)
         }}>

          <img 
            src={category.image}  alt={category.text}
            className='group-hover:scale-110 transition-transform duration-300 max-w-28'/>
          <p className='text-sm font-medium'>{category.text}</p>
        </div>))}

      </div>
    </div>
  )
}

export default Categories