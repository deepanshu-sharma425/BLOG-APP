import { assets } from '@/Assets/assets'
import React from 'react'
import Image from 'next/image'

const Header = () => {
  return (
    <div className='p-5 md:px-12 lg:px-28'>
        <div className="flex justify-between items-center">
            <Image src={assets.logo}  width={180} alt='' className='w-[130x] sm:w-auto'/>
        </div>

    </div>
  )
}

export default Header