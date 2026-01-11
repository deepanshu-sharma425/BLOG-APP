import { assets } from '@/Assets/assets'
import React from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'


const Header = () => {
  return (
    <div className='p-5 md:px-12 lg:px-28'>
        <div className="flex justify-between items-center">
            <Image src={assets.logo}  width={180} alt='' className='w-[130x] sm:w-auto'/>
            <button className="flex items-center gap-2 font-medium py-1 px-3 sm:py-1 sm:px-6 border border-black">Get Started <ArrowRight className="w-4 h-4"/></button>
        </div>
        <div className="text-center my-8">
            <h1 className='text-3xl sm:text-5xl font-medium'>Latest Blogs</h1>
            <p className='mt-10 max-w-[740px] m-auto text-xs sm:text-base'>this is the latest blogs </p>
            <form action="" className="flex justify-between max-w-[500px] scale-75 sm:scale-100 mx-auto mt-10 border border-black">
                <input type="email" placeholder='Enter your email ' className='pl-4 outline-none' />
                <button className='border border-black py-4 px-4 sm:px-8 active:bg-gray-600 active:text-white'>Subscribe Now</button>
            </form>
        </div>
    </div>
  )
}

export default Header