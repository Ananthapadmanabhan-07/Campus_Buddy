const mongoose =require('mongoose')

const studentSchema = new mongoose.Schema({
    studentname:{
        type:String,
        required:true,
    },
      regnumber:{
        type:Number,
        required:true,
        unique:true
    },
      admissionNumber:{
        type:Number,
        required:true,
        unique:true
    },
    department:{
        type:String,
        required:true,
    },
    batch:{
        type:String,
        required:true,  
    },
})

const students = mongoose.model('students',studentSchema)
module.exports=students