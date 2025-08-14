const express = require('express')
const router = express.Router()
const userController =  require('../controller/userController')
const jwtMiddleware = require('../Middleware/jwtMiddleware')
const AdminController = require('../controller/AdminController')
const FacultyController = require('../controller/FacultyController')
const eventController = require('../controller/eventController')
const newstudentController =require('../controller/newstudentController')
const examController = require('../controller/examController')
const multerConfig = require('../Middleware/multerMiddleware')
const pdfController = require('../controller/pdfController')
const PaymentController=require('../controller/PaymentController')

// studentRegister
router.post('/user/studentRegister',userController.studentController)
// studentLogin
router.post('/user/studentLogin',userController.loginController)

// AdminRegistration
router.post('/admin/adminRegistration',AdminController.AdminRegistration)
// Adminlogin
router.post('/Admin/Adminlogin',AdminController.loginController)

// FacultyRegistration
router.post('/faculty/FacultyRegistration',FacultyController.FacultyRegister)

// facultylogin
router.post('/faculty/facultylogin',FacultyController.loginController)


// Addevent
router.post('/new/Even',eventController.eventControllers)

// addstudentregistration
router.post('/newstudentsreg',newstudentController.studentRegisterControllernew)

// getevent
router.get('/events', eventController.getAllEvents);

// getAllStudents
router.get('/getstudentdetails', newstudentController.getAllStudents);

// examRegisration
router.post('/examRegisrration',examController.examRegistration)

// deletestudent

router.delete('/newstudents/:Studentid/delete',newstudentController.deleteStudent)

// update student
router.put('/newstudents/:id/update',newstudentController.updateStudent);


// getAllStudentsResult
router.get('/getAllStudentsResult', examController.getAllStudentResult);

// upload notes

router.post('/uploadnotes',multerConfig.single('pdfFile'),pdfController.uploadPdf)

// get All pdf
router.get('/notes', pdfController.getAllPdfs);

// get one student
router.get('/studentdetails',examController.getOneStudent)
// // payment
// router.post('/createpayment',PaymentController.Payments)

module.exports = router