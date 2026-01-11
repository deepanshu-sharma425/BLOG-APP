import connectDB from "@/lib/config/db";
import {writeFile} from "fs/promises";
const { NextResponse } = require("next/server");

const LoadDB=async()=>{
    await connectDB()
}

LoadDB()


export async function GET(request){
    
    return NextResponse.json({message:'Api working'})
}
export async function POST(request){
    const formData=await request.formdata()
    const timestamp=Date.now()
    const image=formData.get('image')
    const imageByteData=await image.arrayBuffer();
    const buffer=Buffer.from(imageByteData)
    const path=`./public/${timestamp}_${image.name}`
    await writeFile(path,buffer)
    const imgUrl=`/${timestamp}_${image.name}`
    console.log(imgUrl);
    return NextResponse.json({imgUrl})


}