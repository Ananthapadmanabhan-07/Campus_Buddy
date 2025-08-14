import React from 'react'
import { Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { FacultyloginAPI } from '../Service/allAPI'
import { useState } from 'react'



function Tr_login() {
const navigate = useNavigate()
const  [FacultyData,setFacultyData]=useState({
 email:"",password:""
    })

    const handleFacultyLogin= async(e)=>{
    e.preventDefault()
    const {email,password}=FacultyData
    if(!email || !password){
        alert("please fill missing fields")
    }else{
        try{
//  api call 
const result =await FacultyloginAPI(FacultyData)
console.log(result);
if(result.status === 201 || result.status ===200){
    sessionStorage.setItem("userType", "faculty"); 
    sessionStorage.setItem("userDetails", JSON.stringify({ username: result.data.existingUser.username }));
    sessionStorage.setItem("username",result.data.existingUser.username)
    sessionStorage.setItem("token",result.data.token)
    alert('user logined')
    navigate('/faculty')
    setFacultyData({email:"",password:""})
}else{
    alert(result.response.data)
}
        }catch(err){
            console.log(err);
            
        }
    }
   }

  return (
  <div
  className="d-flex card-show p-5 mt-5 justify-content-center align-items-center border border-primary rounded"
  style={{
    width: "60%",
    height: "600px",
    marginLeft: "250px",
    backgroundColor: "whitesmoke",
    boxShadow: '0 4px 30px rgba(0, 123, 255, 0.5)',
  }}
>
  <div className="d-flex row align-items-center">
    <div className="col-lg-6">
      <img
        style={{ background: "white", borderRadius: "10px" }}
        width={"100%"}
        src="https://c8.alamy.com/comp/2AH4AN2/register-concept-icon-account-creation-idea-thin-line-illustration-new-user-registration-vector-isolated-outline-drawing-2AH4AN2.jpg"
        alt="login visual"
      />
    </div>
    <div className="col-lg-6">
      <div className="align-items-center flex">
        <h1
          style={{ fontSize: '48px', marginTop: '80px', color: 'navy' }}
          className='fw-bold text-center'
        >
          Login Page
        </h1>

        <Form className="w-100 mt-4">
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Control
              type="email"
              placeholder="Enter your email"
              onChange={e => setFacultyData({ ...FacultyData, email: e.target.value })}
              value={FacultyData.email}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Control
              type="password"
              placeholder="Enter your password"
              onChange={e => setFacultyData({ ...FacultyData, password: e.target.value })}
              value={FacultyData.password}
            />
          </Form.Group>
        </Form>

        <div className="mt-3">
          <button
            className="btn btn-primary"
            style={{ marginLeft: '200px', width: '150px' }}
            onClick={handleFacultyLogin}
          >
            Login
          </button>
          <p className="mt-4 text-center text-secondary">
            Don’t have an account?{" "}
            <Link to="/faculty_register" style={{ color: 'dodgerblue', fontWeight: 'bold' }}>
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default Tr_login
