import jwt from "jsonwebtoken";
import User from "../models/user.js";

const protect=async(req,res,next)=>{
     const token = req.headers.authorization;
     if (!token) {
       return res
         .status(401)
         .json({ success: false, message: "Not authorized" });
     }
    try{
        const userId = jwt.verify(token, process.env.JWT_SECRET);
         if (!userId) {
           return res
             .status(401)
             .json({ success: false, message: "Not authorized" });
         }
         req.user=await User.findById(userId).select("-password");
        if(!req.user){
            return res.status(401).json({success:false,message:"User not found"});
        }
        next();
    }
    catch(e){
        res.status(401).json({success:false,message:"Not authorized, token failed"});
    }
}

export {protect};