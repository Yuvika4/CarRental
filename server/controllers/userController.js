import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Car from "../models/car.js";

//generate JWT token

const generateToken=(userId)=>{
    const payload=userId;
    return jwt.sign(payload,process.env.JWT_SECRET);
}

//Register user
export const registerUser=async(req,res)=>{
    try{
        const {name,email,password}=req.body;
        if(!name || !email || !password || password.length<8){
            return res.status(400).json({success:false,message:"Please fill all the fields"});
        }
        const userExists=await User.findOne({email});
        if(userExists){
            return res.status(400).json({success:false,message:"User already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({name,email,password:hashedPassword});
        const token=generateToken(user._id.toString());
        res.status(201).json({success:true,message:"User registered successfully",token});
    }
    catch(e){
        res.status(500).json({message:"Server Error"});
    }
}

//Login User

export const loginUser=async(req,res)=>{
    try{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({success:false,message:"Please fill all the fields"});
    }
    const user=await User.findOne({email});
    if(!user){
        return res.status(400).json({success:false,message:"User not found"});
    }
    const isPasswordMatch=await bcrypt.compare(password,user.password);
    if(!isPasswordMatch){
        return res.status(400).json({success:false,message:"Invalid credentials"});
    }
    const token=generateToken(user._id.toString());
    res.status(200).json({success:true,message:"User logged in successfully",token});
    }
    catch(e){
        res.status(500).json({message:"Server Error"});
    }
}

//get user data by using token
export const getUserData=async(req,res)=>{
    try{
        const {user}=req;
        if(!user){
            return res.status(404).json({success:false,message:"User not found"});
        }       
        res.status(200).json({success:true,user});
    }       
    catch(e){       
        res.status(500).json({message:"Server Error"});
    }   
}

//get all cars for frontend

export const getCars=async(req,res)=>{
    try{
        const cars=await Car.find({isAvailable:true});
        res.status(200).json({success:true,cars});
    }
    catch(e){
        res.status(500).json({message:"Server Error"});
    }
}