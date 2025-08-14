import React from 'react'
import { useState } from 'react'
import { Form } from 'react-bootstrap'
import {  Link, useNavigate } from 'react-router-dom'
import { adminRegistrationAPI } from '../Service/allAPI'




function Admin_Register() {

const navigate = useNavigate()
    const [Admin,setAdmin]=useState({
        username:"",email:"",password:""
    })
    
    const AdminRegistration = async (e)=>{
       e.preventDefault();
        console.log(Admin);
    
        const {username,email,password}=Admin
    
        if(!username|| !email|| !password){
            alert("please fill all the fields")
        }else{
            try{
                const result = await  adminRegistrationAPI(Admin)
                console.log(result);
                if(result.status === 200 || result.status === 201 ){
                     alert(`${result.data.username} has successfully registered`);
                    navigate('/admin_login')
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
    <div className=" d-flex  card-show p-5 mt-5 justify-content-center align-items-center border border-success rounded" style={{width:"60%", height:"600px",marginLeft:"250px",boxShadow: '0 4px 30px rgb(18, 206, 243)' }}>
                    <div className=" d-flex row align-items-center">
                        <div className="col-lg-6">
                            <img style={{background:"white"}} width={"100%"} src="https://th.bing.com/th/id/OIP.ZPvwSriCQF3Y65TAAvoavQHaFj?pid=ImgDet&w=474&h=355&rs=1" alt="" />
                        </div>
                        <div className="col-lg-6">
                            <div className="align-items-center flex">
                                <h1 style={{ fontSize: '60px', marginTop: '60px' }} className='fw-bolder text-light bg-primary'> <i className='fa-bolder falist-check me-2'></i> Register</h1>
                                
                                <Form className="text-light w-100 mt-5">
                                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                        <Form.Control type="text" placeholder="Enter your username " onChange={e=>setAdmin({...Admin,username:e.target.value})} value={Admin.username}  />
                                    </Form.Group>
                                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                        <Form.Control type="email" placeholder="Enter your email" onChange={e=>setAdmin({...Admin,email:e.target.value})} value={Admin.email}/>
                                    </Form.Group>
                                     <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                        <Form.Control type="password" placeholder="Enter your password" onChange={e=>setAdmin({...Admin,password:e.target.value})} value={Admin.password} />
                                    </Form.Group>
                                    
                                </Form>
                                <div className='mt-3  '>
                                    <button className='btn btn-warning' style={{marginLeft:'200px',width:'100px'}} onClick={AdminRegistration} >Register</button>
                                    <p className='mt-4 ' style={{marginLeft:'100px',color: 'dimgray'}}>You don't have an account please <Link to={'/Register'} style={{color:"black"}}>register</Link></p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
  )
}

export default Admin_Register
