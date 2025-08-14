const students = require('../Model/userSchema')

const jwt=require('jsonwebtoken')

exports.studentController = async(req,res)=>{
    console.log("inside the register function");
    const {username,email,password}=req.body
    console.log(username,email,password);
    try{
        const existingStudent = await students.findOne({email})
        console.log(existingStudent);
        if(existingStudent){
            res.status(406).json("user already exist")
        }else{
            const newStudent= new students({
                username,email,password
            })
            await newStudent.save()
            res.status(201).json(newStudent)
            console.log("new student added"); 
        }
        
    }catch(err){
        console.error("Error during registration:", err);
    }
}

// userlogin
exports.loginController=async (req,res)=>{
    console.log("inside login function");
    const {email,password}=req.body

    try{
        const existingUser = await students.findOne({email,password})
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