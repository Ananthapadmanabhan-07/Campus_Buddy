const studentRegister = require('../Model/studentSchema')

exports.studentRegisterControllernew = async(req,res)=>{
    console.log("inside the student register function");
    const {studentname,regnumber,admissionNumber,department,batch}=req.body
    console.log(studentname,regnumber,admissionNumber,department,batch);
    try{
        const existingStudent = await studentRegister.findOne({admissionNumber})
        console.log(existingStudent);
        if(existingStudent){
            res.status(406).json("user already exist")
        }else{
            const newStudentRegister= new studentRegister({
               studentname,regnumber,admissionNumber,department,batch
            })
            await newStudentRegister.save()
            res.status(201).json(newStudentRegister)
            console.log("new student added"); 
        }
        
    }catch(err){
        console.error("Error during registration:", err);
    }
}


// get all students

exports.getAllStudents = async (req, res) => {
  try {
    const students = await studentRegister.find();
    res.status(200).json(students);
  } catch (err) {
    console.error("Error fetching students:", err);
  }
};

// remove student 
exports.deleteStudent = async (req, res) => {
    console.log("inside delete function");
    const { Studentid } = req.params;
    try {
        const removeStudent = await studentRegister.findByIdAndDelete(Studentid);
        res.status(200).json(removeStudent);
    } catch (err) {
        res.status(401).json(err);
    }
};

// update Student

exports.updateStudent = async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  try {
    const updated = await studentRegister.findByIdAndUpdate(id, updatedData);
    if (!updated) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(updated);
  } catch (err) {
        res.status(401).json(err);
  }
};

