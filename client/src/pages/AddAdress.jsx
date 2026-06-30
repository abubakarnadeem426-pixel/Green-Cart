import React, { useState , useEffect } from 'react'
import { assets } from '../assets/assets'
import { useAppcontext } from '../context/Appcontext'
import toast from 'react-hot-toast'


//Input Field Comment
const InputField = ({type, placeholder, name, handleChange, address} )=>(
    <input 
        className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-primary transition'
        type={type}
        placeholder={placeholder}
        onChange={handleChange}
        name={name}
        value={address[name]}
        required
    />
)

const AddAddress = () => {

    const {axios , user , navigate} = useAppcontext();
    
    const [address, setAddress] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
})
      
     const handleChange = (e)=>{
       const{name , value} = e.target;


       setAddress ((prevAddress)=>({
             ...prevAddress,
            [name]: value,
       }))
     }


     const onSubmitHandler = async(e)=>{
        e.preventDefault();
        try {
            const {data}  = await axios.post('/api/address/add' , {address});
            if(data.success){
                toast.success(data.message || "Address saved successfully!")
                navigate('/cart')
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
     }

     useEffect(() => {
       if(!user){
        navigate('/cart')
       }
     }, [])
     

    return (
        <div className='mt-16 pb-16'>
            {/* Header Section */}
            <p className='text-2xl md:text-3xl text-gray-500'>
                Add Shipping <span className='font-semibold text-primary'>Address</span>
            </p>

            <div className='flex flex-col-reverse md:flex-row justify-between mt-10'>
                
                {/* Left Side: The Form */}
                <div className='flex-1 max-w-md'>
                    <form onSubmit={onSubmitHandler} className='flex flex-col gap-4 text-gray-600'>

                        {/* Name Row */}
                        <div className='grid grid-cols-2 gap-4'>
                            <InputField type="text" name="firstName" placeholder="First Name" 
                            handleChange={handleChange} address={address} />
                            <InputField type="text" name="lastName" placeholder="Last Name"
                             handleChange={handleChange} address={address} />
                        </div>

                        {/* Contact & Street */}
                        <InputField type="email" name="email" placeholder="Email address" 
                        handleChange={handleChange} address={address} />
                        <InputField type="text" name="street" placeholder="Street" 
                        handleChange={handleChange} address={address} />

                        {/* City & State */}
                        <div className='grid grid-cols-2 gap-4'>
                            <InputField type="text" name="city" placeholder="City" 
                            handleChange={handleChange} address={address} />
                            <InputField type="text" name="state" placeholder="State" 
                            handleChange={handleChange} address={address} />
                        </div>

                        {/* Zipcode & Country */}
                        <div className='grid grid-cols-2 gap-4'>
                            <InputField type="number" name="zipcode"
                             placeholder="Zipcode" handleChange={handleChange} address={address} />
                            <InputField type="text" name="country"
                             placeholder="Country" handleChange={handleChange} address={address} />
                        </div>

                        {/* Phone */}
                        <InputField type="number" name="phone" placeholder="Phone" 
                        handleChange={handleChange} address={address} />

                        <button type='submit' className='bg-primary text-white font-medium py-3
                         rounded-md mt-4 hover:bg-primary-dull cursor-pointer transition-all shadow-md'>
                            Save Address
                        </button>
                    </form>
                </div>

                {/* Right Side: The Image */}
                <div className='md:mr-16 mb-16 md:mt-0'>
                    <img 
                        className='max-w-[350px] w-full object-contain' 
                        src={assets.add_address_iamge} 
                        alt="Add Address" 
                    />
                </div>

            </div>
        </div>
    )
}

export default AddAddress