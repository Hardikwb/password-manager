import {decode} from 'json-web-token';
import blackListModel from '../models/blackListModel.js';
import userModel from '../models/user.models.js'
import dotenv from 'dotenv';
dotenv.config();

const authUser = async (req,res,next)=>{
    const token = req.cookies?.token || req.header('authorization')?.split(' ')[1];
    
    if(!token)  return res.status(401).json({message: "Unauthorized - No token provided"});
    const isBlackListed = await blackListModel.findOne({token});
    if(isBlackListed)   return res.status(401).json({message: "Unauthorized - Token is blacklisted"})

    try {
        const secret = process.env.JWT_SECRET_KEY || process.env.JWT_SECRET
        const {error, value:decodedToken}=decode(secret, token)
        if(error || !decodedToken?._id){
            return res.status(401).json({message:"Unauthorized - Invalid token"})
        }

        if(decodedToken.exp && decodedToken.exp < Date.now()){
            return res.status(401).json({message:"Unauthorized - Token expired"})
        }

        const user = await userModel.findById(decodedToken._id)
        if(!user){
            return res.status(401).json({message:"Unauthorized - User not found"})
        }

        req.user=user
        return next()
    }
    catch (error) {
        res.status(401).json({message:"Unauthorized - Invalid token"})   
    }
}

export default authUser
