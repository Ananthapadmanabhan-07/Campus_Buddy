const mongoose =require('mongoose')

const examSchema = new mongoose.Schema({
    studentname:{
        type:String,
        required:true,
    },
      regnumber:{
        type:Number,
        required:true,
        unique:true
    },
      oops:{
        type:Number,
        required:true,
    },
    dbms:{
        type:String,
        required:true,
    },
    ds:{
        type:String,
        required:true,  
    },
    java:{
        type:String,
        required:true,  
    },
})

const exams = mongoose.model('exams',examSchema)
module.exports=exams