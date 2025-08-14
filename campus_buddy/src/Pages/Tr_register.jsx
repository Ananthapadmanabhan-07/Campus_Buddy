import React from 'react'
import { useState } from 'react'
import { Form } from 'react-bootstrap'
import {  Link, useNavigate } from 'react-router-dom'
import { FacultyRegistrationAPI } from '../Service/allAPI'



function Tr_register() {

const navigate = useNavigate()
    const [Faculty,setFaculty]=useState({
        username:"",email:"",password:""
    })
    
    const FacultyRegistration = async (e)=>{
       e.preventDefault();
        console.log(Faculty);
    
        const {username,email,password}=Faculty
    
        if(!username|| !email|| !password){
            alert("please fill all the fields")
        }else{
            try{
                const result = await  FacultyRegistrationAPI(Faculty)
                console.log(result);
                if(result.status === 200 || result.status === 201 ){
                     alert(`${result.data.username} has successfully registered`);
                    navigate('/faculty_login')
                    setStudent({username:'',email:'',password:""})
                }else{
                    alert(result.response.data)
                }
                
            } catch (err) {
  console.error(" error:", err);
}
        }
        
    }

  return (
   <div className="d-flex bg-light card-show p-5 mt-5 justify-content-center align-items-center border border-primary rounded"
     style={{ width: "60%", height: "600px", marginLeft: "250px", backgroundColor: "whitesmoke", boxShadow: '0 4px 30px rgba(0, 123, 255, 0.5)' }}>
  <div className="d-flex row align-items-center">
    <div className="col-lg-6">
      <img
        style={{ background: "white", borderRadius: "10px" }}
        width={"100%"}
        src="https://media.istockphoto.com/vectors/registration-form-required-vector-id1175210431?k=20&m=1175210431&s=612x612&w=0&h=CyZSpT8iHpZdHpuRgaVSpPINnG70n9FEZ-6R3_LSXoE="
        alt="registration"
      />
    </div>
    <div className="col-lg-6">
      <div className="align-items-center flex">
        <h1 style={{ fontSize: '50px', marginTop: '60px', color: 'navy' }} className='fw-bold'>
          Register Here
        </h1>

        <Form className="w-100 mt-4">
          <Form.Group className="mb-3" controlId="formUsername">
            <Form.Control type="text" placeholder="Enter your username" onChange={e => setFaculty({ ...Faculty, username: e.target.value })} value={Faculty.username} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Control type="email" placeholder="Enter your email" onChange={e => setFaculty({ ...Faculty, email: e.target.value })} value={Faculty.email} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Control type="password" placeholder="Enter your password" onChange={e => setFaculty({ ...Faculty, password: e.target.value })} value={Faculty.password} />
          </Form.Group>
        </Form>

        <div className='mt-3'>
          <button className='btn btn-primary' style={{ marginLeft: '200px', width: '150px' }} onClick={FacultyRegistration}>
            Register
          </button>
          <p className='mt-4' style={{ marginLeft: '150px', color: 'dimgray' }}>
            Already have an account? <Link to={'/faculty_login'}>Login</Link>
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default Tr_register
