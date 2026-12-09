import mongoose from "mongoose";

export const connectTestDB = async () => {
    await mongoose.connect("mongodb://localhost:27017/sms");
    console.log("Test DB connected");
}

export const clearTestDB = async()=>{
    await mongoose.connection.dropDatabase();
} 

export const closeTestDB = async()=>{
    await mongoose.connection.close();
    console.log("Test DB disconnected");
}