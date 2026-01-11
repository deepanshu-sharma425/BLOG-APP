"use client"
import { blog_data } from '@/Assets/assets'
import React from 'react'
import Blogitem from './Blogitem'
import  {useState}  from 'react'
const Bloglist = () => {
    const[menu,setmenu]=useState('All');
    const filteredblog=menu==='All'?blog_data:blog_data.filter((e)=>e.category===menu)
  return (
    <div>
        <div className='flex justify-center gap-6 my-10'>
            <button onClick={()=>setmenu('All')} className={menu==="All"?"bg-black text-white py-1 px-4 rounded-sm":''}>All</button>
            <button onClick={()=>setmenu('Technology')} className={menu==="Technology"?"bg-black text-white py-1 px-4 rounded-sm":''}>Technology</button>
            <button onClick={()=>setmenu('Startup')} className={menu==="Startup"?"bg-black text-white py-1 px-4 rounded-sm":''}     >Startup</button>
            <button onClick={()=>setmenu('Lifestyle')} className={menu==="Lifestyle"?"bg-black text-white py-1 px-4 rounded-sm":''}>Lifestyle</button>
        </div>
        <div className="flex flex-wrap justify-around gap-1 gap-y-10 mb-16 xl:mx-24">{filteredblog.map((item,index) => (
            <Blogitem key={index} id={item.id} title={item.title} description={item.description} category={item.category} image={item.image}/>
        ))}</div>
    </div>
  )
}

export default Bloglist