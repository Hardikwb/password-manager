import mongoose from 'mongoose'

const connectDB=async()=>{
    try {
        const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI
        if(!mongoUri){
            console.log("MONGODB_URI is missing in .env")
            return
        }

        await mongoose.connect(mongoUri)
        console.log("Connected to database successfully")

    } catch (error) {
        console.log("Error while connecting to database",error)
    }
}

export default connectDB
