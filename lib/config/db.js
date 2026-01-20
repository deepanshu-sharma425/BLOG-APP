import mongoose from "mongoose";
const connectDB=async()=>{
    // await mongoose.connect('mongodb+srv://deepanshu26:deepanshu26@jobportal.dtmtqnc.mongodb.net/blogpage')
    console.log('dbconnected');
}
export default connectDB;