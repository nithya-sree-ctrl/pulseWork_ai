import mongoose from "mongoose";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB Atlas connected successfully");
    }
    catch(error){
        console.log("MongoDB Atlas connection failed",error.message);
        throw error;
       

    }
}
export default connectDB;