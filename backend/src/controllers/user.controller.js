import blackListModel from '../models/blackListModel.js';
import userModel from '../models/user.models.js'

const registerUser= async (req,res)=>{
    const {name,email,password}=req.body;

    try {
        if(!name || !email || !password){
            return res.status(400).json({message:"Name, email, and password are required"});
        }

        const existingUser=await userModel.findOne({email});
        
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }
        else{
            const hashedPassword=await userModel.hashPassword(password);
            const newUser=await userModel.create({name,email,password:hashedPassword});
            const token=await newUser.generateAuthToken();
            res.status(201).json({
                message: "User registered successfully",
                token
            })
        }
    }
    catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}

const loginUser= async (req,res)=>{
    const {email,password}=req.body;

    try {
        if(!email || !password){
            return res.status(400).json({message:"Email and password are required"});
        }

        const user=await userModel.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const isMatch=await user.comparePassword(password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const token=await user.generateAuthToken();
        res.json({token});
    }
    catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}

const getUserProfile=(req,res,next)=>{
    res.status(200).json(req.user)
}

const logout=async(req,res,next)=>{
    res.clearCookie('token')
    const token = req.cookies?.token || req.header('authorization')?.split(' ')[1];
    if(token){
        await blackListModel.create({token})
    }
    res.status(200).json({message:"User logged out successfully"})
}


export {registerUser,loginUser,getUserProfile,logout}
