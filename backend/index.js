import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/db/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import dataRoutes from "./src/routes/data.routes.js";

dotenv.config()
const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

app.get('/',(req,res)=>{
    return res.send("Hello Password Manager")
})

app.use('/api/auth', authRoutes)
app.use('/api/data', dataRoutes)

connectDB()

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})
