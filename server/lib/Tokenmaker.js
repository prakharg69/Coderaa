import jwt from "jsonwebtoken";


export const tokenMaker =async(user,res)=>{
     const token = jwt.sign({id:user._id})
}