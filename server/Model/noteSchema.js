const mongoose =require('mongoose')

const pdfSchema = new mongoose.Schema({
    subjectName:{
        type:String,
        required:true,
    },
     pdfFile: {
    type: String, 
    required: true,
  }
})

const pdf = mongoose.model('pdf',pdfSchema)
module.exports=pdf