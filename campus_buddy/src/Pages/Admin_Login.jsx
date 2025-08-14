import React from 'react'
import { Form } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { adminLoginAPI } from '../Service/allAPI'
import { useState } from 'react'
 

function Admin_Login() {

    const navigate = useNavigate()
    const  [AdminData,setAdminData]=useState({
     email:"",password:""
        })
    
        const handleAdminLogin= async(e)=>{
        e.preventDefault()
        const {email,password}=AdminData
        if(!email || !password){
            alert("please fill missing fields")
        }else{
            try{
    //  api call 
    const result =await adminLoginAPI(AdminData)
    console.log(result);
    if(result.status === 201 || result.status ===200){
        sessionStorage.setItem("userDetails", JSON.stringify({ username: result.data.existingUser.username }));
        sessionStorage.setItem("username",result.data.existingUser.username)
        sessionStorage.setItem("token",result.data.token)
        alert(`Admin Logined`)
        navigate('/admin')
        setAdminData({email:"",password:""})
    }else{
        alert(result.response.data)
    }
            }catch(err){
                console.log(err);
                
            }
        }
       }
  return (
    <div className=" d-flex  card-show p-5 mt-5 justify-content-center align-items-center border border-success rounded" style={{width:"60%", height:"600px",marginLeft:"250px",boxShadow: '0 4px 30px rgb(18, 119, 243)' }}>
                    <div className=" d-flex row align-items-center">
                        <div className="col-lg-6">
                            <img style={{background:"white"}} width={"100%"} src="https://thumbs.dreamstime.com/z/admin-icon-trendy-design-style-isolated-white-background-vector-simple-modern-flat-symbol-web-site-mobile-logo-app-135742404.jpg" alt="" />
                        </div>
                        <div className="col-lg-6">
                            <div className="align-items-center flex">
                                <h1 style={{ fontSize: '60px', marginTop: '100px' }} className='fw-bolder text-light bg-primary'> <i className='fa-bolder falist-check me-2'></i> Login page </h1>
                                <h4 className='text-light fw-bolder'></h4>
                                <Form className="text-light w-100">
                                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                        <Form.Control type="email" placeholder="Enter your email" onChange={e=>setAdminData({...AdminData,email:e.target.value})} value={AdminData.email} />
                                    </Form.Group>
                                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                        <Form.Control type="password" placeholder="Enter your password" onChange={e=>setAdminData({...AdminData,password:e.target.value})} value={AdminData.password} />
                                    </Form.Group>
                                </Form>
                                <div className='mt-3'>
                                    <Link ><button className='btn btn-warning' style={{marginLeft:'250px',width:'100px'}} onClick={handleAdminLogin} >Login</button></Link>
                                  <p className='mt-4' style={{marginLeft:'100px',color: 'dimgray'}}>You don't have an account please <Link to={'/admin_register'} style={{color:"black"}}>register</Link></p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
  )
}

export default Admin_Login
