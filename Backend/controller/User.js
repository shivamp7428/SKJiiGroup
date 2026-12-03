import User from "../model/User.js";
import bcrypt from 'bcrypt';
import validator from "validator"
import jwt from 'jsonwebtoken'

export const registerController = async(req , res)=>{
    try {
        const {name , email , password} = req.body;
        if(!name || !email || !password){
           return res.status(400).send({success:false , message:"Feild the all required"})
        }
        
        if(!validator.isEmail(email)){
            return res.status(401).send({success:false , message:"Invalid Email or password"})
        }

        const old = await User.findOne({email});
        if(old){
            return res.status(409).send({success:false , message:"User Already Exist"})
        }

        const pass = await bcrypt.hash(password , 10);
        const newUser = await User.create({name:name , email:email,password:pass});
        const user = newUser.toObject();
        delete user.password

        const token = jwt.sign({ id: newUser._id },process.env.JWT_SECRET,{ expiresIn: "1d" });

        return res.status(201).send({success:true , message:"Register Successfully" ,token , user})

    } catch (error) {
        console.log("Error on register" , error)
        return res.status(500).send({success:false , message:"Something went wrong"})
    }
}


export const loginController = async(req ,res)=>{
    try {
        const {email , password} = req.body;
        if(!email || !password){
           return res.status(400).send({success:false , message:"Feild the all required"})
        }
        if(!validator.isEmail(email)){
            return res.status(401).send({success:false , message:"Invalid Email or password"})
        }
        const exist  = await User.findOne({email});
        if(!exist){
            return res.status(404).send({success:false , message:"Invalid Email or password"}) 
        }
        const isMatch = await bcrypt.compare(password , exist.password);
        if(!isMatch){
            return res.status(401).send({success:false , message:"Invalid Email or password"})
        }
        const user = exist.toObject();
        delete user.password

        const token = jwt.sign({ id: user._id },process.env.JWT_SECRET,{ expiresIn: "1d" });

        return res.status(200).send({success:true , message:"Login Successfully" , token ,user})
    } catch (error) {
        console.log("Error in Login" , error)
        return res.status(500).send({success:false , message:"Something went wrong"})
    }
}