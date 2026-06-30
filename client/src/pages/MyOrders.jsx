import React, { useEffect, useState } from 'react'
import { useAppcontext } from '../context/Appcontext'
import { assets, dummyOrders } from '../assets/assets';

const MyOrders = () => {
    // Destructure necessary data from context
    const { currency , axios , user } = useAppcontext();
    const [myOrders, setMyOrders] = useState([]);

    const fetchMyOrders = async ()=>{
        try {
            const {data} = await axios.get('/api/order/user');
            if (data.success) {
                setMyOrders(data.orders)
            }
            }
         catch (error) {
            console.log(error)
        }
    }  

     useEffect(()=>{
        if (user) {
            
            fetchMyOrders()
        }
     }, [user])

    return (
        <div className='mt-16 pb-16'>
            {/* Header with Underline */}
            <div className='flex flex-col items-start w-max mb-8'>
                <p className='text-2xl font-medium uppercase'>My orders</p>
                <div className='w-16 h-0.5 bg-primary rounded-full'></div>
            </div>

            {/* Orders List Mapping */}
            {myOrders.map((order, index) => (
                <div key={index} className='border border-gray-300 rounded-lg mb-10 p-4 py-5 max-w-4xl'>
                    <p className='flex justify-between md:items-center text-gray-400 md:font-medium max-md:flex-col gap-2'>
                        <span>OrderId : <span className='text-gray-600'>{order._id}</span></span>
                        <span>Payment : <span className='text-gray-600'>{order.paymentType}</span></span>
                        <span>Total Amount : <span className='text-gray-600'>{currency}{order.amount}</span></span>
                    </p>
                    
                  {order.items.map((item , index)=>(
                   <div key={index} className='className={`relative bg-white text-gray-500/70 ${
                         order.items.length !== index + 1 && "border-b"} 
                         border-gray-300 flex flex-col md:flex-row md:items-center 
                         justify-between p-4 py-5 md:gap-16 w-full max-w-4xl`}'>
                    <div className=' flex items-center mb-4 md:mb-0'>
                        <div className='bg-primary/10 p-4 rounded-lg'>
                            <img src={item.product.image[0]} alt='' className='w-16 h-16' />
                        </div>
                     <div className='ml-4'>
                        <h2 className='text-xl font-medium text-gray-800'>
                            {item.product.name}
                        </h2>
                        <p className='text-primary text-lg font-medium'>
                            Category : {item.product.category}
                        </p>
                     </div>
                    </div>

                    <div className='flex flex-col justify-center md:ml-8 mb-4 md:mb-0'>
                     <p>Quantity: {item.quantity || "1"}</p>
                     <p>Status: {item.status}</p>
                     <p>Date: {new Date (order.createdAt).toLocaleDateString()}</p> 
                    </div>
                       <p className='text-primary text-lg font-medium'>
                        Amount: {currency} {item.product.offerPrice * item.quantity}
                       </p>
                   </div>
                  ))}


                </div>
            ))}
        </div>
    )
}

export default MyOrders