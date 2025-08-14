const Events =require('../Model/eventSchema')

exports.eventControllers = async(req,res)=>{
    console.log("inside the event function");
    const{Eventdata}=req.body
    console.log(Eventdata);
    try{
        const newEvent = new Events({
            Eventdata
        })
        await newEvent.save()
        res.status(201).json(newEvent)
        console.log("new event has been added");
        
    }catch(err){
        console.log("error during registration",err);
        
    }
    
    
}



// GET all events
exports.getAllEvents = async (req, res) => {
  try {
    const allEvents = await Events.find();
    res.status(200).json(allEvents);
  } catch (err) {
    console.error("Error fetching events:", err);
  }
};
