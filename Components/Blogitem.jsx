'use-client'
import { assets, blog_data } from '@/Assets/assets'
import React from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
const Blogitem = ({title, description, category, image,id}) => {
  return (
    <div className='max-w-[330px] sm:max-w-[300px] bg-white border border-black hover:shadow-[-3px_3px_0px_0px_rgba(0,0,0,0.2)]'>
       <Link href={`/blogs/${id}`}><Image src={image}  alt='' width={400} height={400} className='border-b border-black'/></Link>
        <p className='ml-5 mt-5 inline-block bg-black text-white text-sm'>{category}</p>
        <div className="p-5">
            <h5 className='mb-2 text-lg font-medium tracking-tight text-gray-900'>{title}</h5>
            <p className='mb-3 text-sm tracking-tight text-gray-700'>{description}</p>
            <Link href={`/blogs/${id}`}><div className='inline-flex items-center py-2 font-semibold text-center'>Read More
                <ArrowRight className='ml-2' width={17} height={17}/>
            </div></Link>
        </div>
    </div>
  )
}

export default Blogitem