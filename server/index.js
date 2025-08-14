require("dotenv").config();

const express =require('express')
require('./Database/dataBase')
const paymentRoutes = require('./Router/paymentRoutes');
const router = require('./Router/router')
const cors = require('cors')
const path =require('path')


const server= express()

// middleware
server.use(cors())
server.use(express.json())

// routes
server.use(router)

// test page
server.get('/',(req,res)=>{
    res.send("final project running sucessfully")
})

// start the server
const PORT = 4000;
server.listen(PORT,()=>{
    console.log(`server working in the port ${4000}`);
    
})

server.use('/uploads', express.static(path.join(__dirname, 'uploads')));

server.use('/api/payment', paymentRoutes);

