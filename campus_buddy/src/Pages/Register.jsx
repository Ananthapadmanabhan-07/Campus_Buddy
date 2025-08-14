import React from 'react'
import { useState } from 'react'
import { Form } from 'react-bootstrap'
import {  Link, useNavigate } from 'react-router-dom'
import { UserRegisterAPI } from '../Service/allAPI'


function Register() {

    const navigate = useNavigate()
    const [student,setStudent]=useState({
        username:"",email:"",password:""
    })
    
    const StudentRegistration = async (e)=>{
       e.preventDefault();
        console.log(student);
    
        const {username,email,password}=student
    
        if(!username|| !email|| !password){
            alert("please fill all the fields")
        }else{
            try{
                const result = await  UserRegisterAPI(student)
                console.log(result);
                if(result.status === 200 || result.status === 201 ){
                     alert(`${result.data.username} has successfully registered`);
                    navigate('/login')
                    setStudent({username:'',email:'',password:""})
                }else{
                    alert(result.response.data)
                }
                
            } catch (err) {
  console.error("Full error:", err);
}
        }
        
    }

  return (
   <div className=" d-flex  card-show p-5 mt-5 justify-content-center align-items-center border border-success rounded" style={{width:"60%", height:"600px",marginLeft:"250px",boxShadow: '0 4px 30px rgb(18, 119, 243)' }}>
                    <div className=" d-flex row align-items-center">
                        <div className="col-lg-6">
                            <img style={{background:"white"}} width={"100%"} src="https://media.istockphoto.com/vectors/registration-form-required-vector-id1175210431?k=20&m=1175210431&s=612x612&w=0&h=CyZSpT8iHpZdHpuRgaVSpPINnG70n9FEZ-6R3_LSXoE=" alt="" />
                        </div>
                        <div className="col-lg-6">
                            <div className="align-items-center flex">
                                <h1 style={{ fontSize: '60px', marginTop: '100px' }} className='fw-bolder text-light bg-info'> <i className='fa-bolder falist-check me-2'></i> Register Here </h1>
                                
                                <Form className="text-light w-100 mt-5">
                                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                        <Form.Control type="text" placeholder="Enter your Name" onChange={e=>setStudent({...student,username:e.target.value})} value={student.username} />
                                    </Form.Group>
                                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                                        <Form.Control type="text" placeholder="Enter your email id" onChange={e=>setStudent({...student,email:e.target.value})} value={student.email} />
                                    </Form.Group>
                                     <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
                                        <Form.Control type="password" placeholder="enter your password" onChange={e=>setStudent({...student,password:e.target.value})} value={student.password} />
                                    </Form.Group>
                                    
                                </Form>
                                <div className='mt-3'>
                                    <button className='btn btn-warning' style={{marginLeft:'250px',width:'100px'}} onClick={StudentRegistration}>Register</button>
                                  <p className='mt-4' style={{marginLeft:'180px'}}>You Have An Account !! <Link to={'/'}>Login</Link></p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
  )
}

export default Register
