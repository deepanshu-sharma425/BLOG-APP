'use client'
import { assets, blog_data } from '@/Assets/assets';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState,useEffect, use } from 'react'
import { ArrowRight } from 'lucide-react';
import { Facebook,Twitter,Linkedin } from 'lucide-react';
import Footer from '@/Components/Footer';
export default  function Page({ params }) {
    const [data,setdata]=useState(null);
    const {id} = use(params); // this is the way to get the id in the dynamic way 
    function fetchblogData(){
        for(let i=0;i<blog_data.length;i++){
            if(Number(id)===blog_data[i].id){
                setdata(blog_data[i]);
                
                console.log('data has been fetched');
                break;
            }
    }}
    useEffect(()=>{
        fetchblogData();
    },[])
    console.log(data);

  return (data?<>
    <div className="bg-gray-200 py-5 md:px-12 lg:px-28>">
        <div className="flex justify-between items-center">
            <Link href='/'><Image src={assets.logo} alt="logo"  className="w-[130px] sm:w-auto"/></Link>
            <button className="flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black">Get Started <ArrowRight className="ml-2 w-4 h-4"/>
            </button>
        </div>
        <div className="text-center my-24">
            
            <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto'>{data.title}</h1>
            <Image src={data.author_img} width={60} height={60} alt='' className='mx-auto mt-6 border border-white rounded-full'/>
            <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{data.author}</p>
        </div>
   
    </div>
    <div className='mx-5 max-w-[800px] md:mx-auto  mb-10'>
        <Image src={data.image} alt='' width={1280 } height={720} className='border -4 border-white' />
        <h1 className='my-8 text-[26px] font-semibold'>Introduction </h1>
        <p className=''>{data.description}</p>
        <h3 className='my-5 text-[18px] font-semibold'>Step 1:Self reflectiona dn Goal Setting</h3>
        <p className="my-3">before you manage othere manage lalala </p>  
        {/* dummt text here  */}
        <p className="my-3">before you manage othere manage lalala </p>  
        <h3 className='my-5 text-[18px] font-semibold'>Step 2:Self reflectiona dn Goal Setting</h3>
        <p className="my-3">before you manage othere manage lalala </p>  
        {/* dummt text here  */}
        <p className="my-3">before you manage othere manage lalala </p>  
        <h3 className='my-5 text-[18px] font-semibold'>Step 3:Self reflectiona dn Goal Setting</h3>
        <p className="my-3">before you manage othere manage lalala </p>  
        {/* dummt text here  */}
        <p className="my-3">before you manage othere manage lalala </p> 
         <h3 className='my-5 text-[18px] font-semibold'>Conclusion</h3>
        <p className="my-3">before you manage othere manage lalala </p>  
        {/* dummt text here  */}
        <div className='my-24'>
            <p className='text-black font-semibold my-4'>share this article on social media</p>
            <div className='flex'>
                <Facebook className=' mr-4 cursor-pointer'/>
                <Twitter className=' mr-4 cursor-pointer'/>
                <Linkedin className=' mr-4 cursor-pointer'/> 
            </div>
        </div>


    </div>
    <Footer/>
    </>:<div>Loading...</div>
  );
}
