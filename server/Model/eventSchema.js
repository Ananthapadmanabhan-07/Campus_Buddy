const mongoose =require('mongoose')

const eventSchema = new mongoose.Schema({
    Eventdata:{
        type:String,
        required:true,
    }
})

const events = mongoose.model('newEvent',eventSchema)
module.exports=events