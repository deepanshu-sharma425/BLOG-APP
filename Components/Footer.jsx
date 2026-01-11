import { assets } from '@/Assets/assets'
import Image from 'next/image'
import React from 'react'
import { Facebook,Twitter,Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <div className='flex justify-around flex-col gap-2 sm:gap-0 flex-row bg-black py-5 items-center'>
        <Image src={assets.logo_light} alt='' width={120} />
        <p className='text-white'>© 2026 BlogApp. All rights reserved.</p>
        <div className="flex">
            <Facebook className='bg-white rounded size-[20px]'/>
            <Twitter className='mx-4 bg-white rounded size-[20px]'/>
            <Linkedin className='bg-white rounded size-[20px]' />

        </div>
    </div>
  )
}

export default Footer