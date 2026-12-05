import mongoose from "mongoose";

async function connectDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.error("MOngoDB connection error:", error);
    })
}

export default connectDB;