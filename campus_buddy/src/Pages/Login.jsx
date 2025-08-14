import React from 'react'
import { useState } from 'react'
import { Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { userloginAPI } from '../Service/allAPI'


function Login() {
const navigate = useNavigate()
const  [studentData,setStudentData]=useState({
 email:"",password:""
    })
    const handleUserLogin= async(e)=>{
    e.preventDefault()
    const {email,password}=studentData
    if(!email || !password){
        alert("please fill missing fields")
    }else{
        try{
//  api call 
const result =await userloginAPI(studentData)
console.log(result);
if(result.status === 201 || result.status ===200){ 
    sessionStorage.setItem("userDetails", JSON.stringify({ username: result.data.existingUser.username }));
    sessionStorage.setItem("username",result.data.existingUser.username)
    sessionStorage.setItem("token",result.data.token)
    alert('user logined')
    navigate('/student')
    setStudentData({email:"",password:""})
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
    boxShadow: '0 4px 30px rgba(0, 123, 255, 0.4)',
  }}
>
  <div className="d-flex row align-items-center">
    <div className="col-lg-6">
      <img
        style={{ background: "white", borderRadius: "10px" }}
        width="100%"
        src="https://th.bing.com/th/id/R.18cd99d014cb339b1dfa4ce6ba9511ad?rik=DifGmJu3lTToBQ&riu=http%3a%2f%2fwww.techsidedu.in%2fimages%2fstudent-login-concept-icon_106317-32934-removebg-preview.png&ehk=j4NZwL%2fNUXOesl0uGNyF55Gs3OvO1%2fbYOq5Cfg8LP08%3d&risl=&pid=ImgRaw&r=0"
        alt="student login"
      />
    </div>
    <div className="col-lg-6">
      <div className="align-items-center flex">
        <h1
          style={{ fontSize: '50px', marginTop: '100px', color: 'navy' }}
          className="fw-bold text-center"
        >
          Student Login
        </h1>
        <Form className="w-100 mt-4">
          <Form.Group className="mb-3" controlId="studentEmail">
            <Form.Control
              type="email"
              placeholder="Enter your user ID"
              onChange={e => setStudentData({ ...studentData, email: e.target.value })}
              value={studentData.email}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="studentPassword">
            <Form.Control
              type="password"
              placeholder="Enter your password"
              onChange={e => setStudentData({ ...studentData, password: e.target.value })}
              value={studentData.password}
            />
          </Form.Group>
        </Form>

        <div className="mt-3 text-center">
          <Link to="/student">
            <button
              className="btn btn-primary"
              style={{ width: '150px' }}
              onClick={handleUserLogin}
            >
              Login
            </button>
          </Link>
          <p className="mt-4 text-dark">
            Don't have an account?{" "}
            <Link to="/Register" style={{ color: 'dodgerblue', fontWeight: 'bold' }}>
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

export default Login
