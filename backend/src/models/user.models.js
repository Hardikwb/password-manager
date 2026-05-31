import mongoose, {Schema} from 'mongoose';
import bcrypt from 'bcrypt';
import {encode} from 'json-web-token';

const userSchema=new Schema({
    name:{
        type:String,
        required:true,
        minlength:[3,"First name should be of 3 character long"]
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

userSchema.methods.generateAuthToken= async function(){
    const secret = process.env.JWT_SECRET_KEY || process.env.JWT_SECRET
    const {error, value:token}=encode(secret, {
        _id:this._id.toString(),
        exp:Date.now() + 60 * 60 * 1000
    })
    if(error) throw error
    return token;
}

userSchema.methods.comparePassword=async function(password){
    return bcrypt.compare(password,this.password)
}

userSchema.statics.hashPassword=async function(password){
    return await bcrypt.hash(password,10)
}


const userModel=mongoose.model("user",userSchema)

export default userModel
