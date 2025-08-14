const Admins = require('../Model/userSchema')

const jwt =require('jsonwebtoken')

exports.AdminRegistration = async(req,res)=>{
    console.log("inside the admincontroller");
    const {username,email,password}=req.body
    console.log(username,email,password);

    try{
        const ExistingAdmin = await Admins.findOne({email})
        if(ExistingAdmin){
           res.status(406).json("user already exist")  ;  
        }else{
        const NewAdmin = new Admins({
            username,email,password
        })
        await NewAdmin.save()
            res.status(201).json(NewAdmin)
            console.log("new student added"); 
        }
    }catch(err){
        console.error("Error during registration:", err);
    }
}

// AdminLogin
exports.loginController=async (req,res)=>{
    console.log("inside Adminlogin function");
    const {email,password}=req.body
    try{
        const existingUser = await Admins.findOne({email,password})
        console.log(existingUser);
        if(existingUser){
           const token = jwt.sign({userId:existingUser._id},process.env.jwt_secret)
           res.status(200).json({existingUser,token})
        }else{
           res.status(406).json('invalid email or password')
             console.log('invalid email or password');
        }
        
    }catch(err){
        res.status(401).json(err)
    }
    
}