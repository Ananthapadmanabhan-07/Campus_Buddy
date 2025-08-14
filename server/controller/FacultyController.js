const Faculty = require('../Model/userSchema')

const jwt =require('jsonwebtoken')

exports.FacultyRegister = async(req,res)=>{
    console.log("Inside the FAculty controller");
    const{username,email,password}=req.body
      console.log(username,email,password);
    try{
        const existingFaculty = await Faculty.findOne({email})
    if(existingFaculty){
        res.status(406).json("faculty already exixt")
    }else{
        const NewFaculty = new Faculty({
            username,email,password
        })
        await NewFaculty.save()
        res.status(201).json(NewFaculty)
        console.log("new faculty registered");
        
    }
    }
      catch(err){
         console.error("Error during registration:", err);
    }
    
}

// facultylogin
exports.loginController=async (req,res)=>{
    console.log("inside facultylogin function");
    const {email,password}=req.body
    try{
        const existingUser = await Faculty.findOne({email,password})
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