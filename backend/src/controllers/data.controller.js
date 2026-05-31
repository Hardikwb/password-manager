import passwordDataModel from "../models/passwordData.models.js";

const addEntry=async(req,res)=>{
    const {webSiteName,username,email,password}=req.body

    try {
        if(!webSiteName || !password || (!username && !email)){
            return res.status(400).json({message:"webSiteName, password, and username or email are required"})
        }

        const duplicateQuery = {
            userId: req.user._id,
            webSiteName,
            password
        }

        if(email) duplicateQuery.email = email
        if(username) duplicateQuery.username = username

        const dataPassword = await passwordDataModel.findOne(duplicateQuery)  

        if(dataPassword) return res.status(409).json({message:"Data already exists"})

        const newData = await passwordDataModel.create({
            userId:req.user._id,
            webSiteName,
            email,
            username,
            password
        })

        if(newData){
            return res.status(201).json({message:"Password saved successfully", data:newData})
        }

        return res.status(500).json({message:"Internal server error"})
    } 
    catch (error) {    
        res.status(500).json({message:"Internal server error", error:error.message});
    }
}


const updateEntry=async(req,res)=>{
    const {id}=req.params
    const {webSiteName,username,email,password}=req.body

    try {
        if(!webSiteName && !username && !email && !password){
            return res.status(400).json({message:"At least one field is required"})
        }

        const updateData = {}
        if(webSiteName) updateData.webSiteName = webSiteName
        if(email) updateData.email = email
        if(username) updateData.username = username
        if(password) updateData.password = password

        const updatedData = await passwordDataModel.findOneAndUpdate(
            {_id:id, userId:req.user._id},
            updateData,
            {new:true, runValidators:true}
        )

        if(updatedData){
            return res.status(200).json({message:"Password updated successfully", data:updatedData})
        }

        return res.status(404).json({message:"Password entry not found"})
    } 
    catch (error) {    
        res.status(500).json({message:"Internal server error", error:error.message});
    }
}

const deleteEntry=async(req,res)=>{
    const {id}=req.params

    try {
        const deletedData = await passwordDataModel.findOneAndDelete({
            _id:id,
            userId:req.user._id
        })  

        if(deletedData){
            return res.status(200).json({message:"Password deleted successfully"})
        }

        return res.status(404).json({message:"Password entry not found"})
    } 
    catch (error) {    
        res.status(500).json({message:"Internal server error", error:error.message});
    }
}

export {addEntry, updateEntry, deleteEntry}
