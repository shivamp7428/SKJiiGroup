import mongoose from "mongoose";

const userModel = new mongoose.Schema({
    name:{
        type:String,
        req:true
    },
    email:{
        type:String,
        req:true
    },
    password:{
        type:String,
        req:true
    }
},{
    timestamps:true
})


export default mongoose.model("UserSchema" , userModel);