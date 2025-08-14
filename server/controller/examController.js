const ExamRegister =require('../Model/examSchema')

exports.examRegistration = async(req,res)=>{
    console.log("inside the student register function");
    const {studentname,regnumber,oops,dbms,ds,java}=req.body
    console.log(studentname,regnumber,oops,dbms,ds,java);
    try{
        const existingStudent = await ExamRegister.findOne({regnumber})
        console.log(existingStudent);
        if(existingStudent){
            res.status(406).json("user already exist")
        }else{
            const newRegister= new ExamRegister({
               studentname,regnumber,oops,dbms,ds,java
            })
            await newRegister.save()
            res.status(201).json(newRegister)
            console.log("new student added"); 
        }
        
    }catch(err){
        console.error("Error during registration:", err);
    }
}

// get all students result

exports.getAllStudentResult = async (req, res) => {
  try {
    const examsstatus = await ExamRegister.find();
    res.status(200).json(examsstatus);
  } catch (err) {
    console.error("Error fetching students:", err);
  }
};

// get one student Student

exports.getOneStudent = async (req, res) => {
  const { regnumber } = req.body;
  try {
    const StudentDetails = await ExamRegister.findOne({regnumber})
    if (!StudentDetails) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(StudentDetails);
  } catch (err) {
        res.status(401).json(err);
  }
};

