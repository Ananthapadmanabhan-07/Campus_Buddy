
import { Route, Routes } from 'react-router-dom';
import './App.css'
import Login from './Pages/Login'
import Register from './Pages/Register'
import 'bootstrap/dist/css/bootstrap.min.css';
import Admin_Register from './Pages/Admin_Register';
import Admin_Login from './Pages/Admin_Login';
import Tr_login from './Pages/Tr_login';
import Tr_register from './Pages/Tr_register';
import Home from './Pages/Home';
import Admin_page from './Pages/Admin_page';
import Faculty_page from './Pages/Faculty_page';
import Student_page from './Pages/Student_page';


function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin_register' element={<Admin_Register />} />
        <Route path='/admin_login' element={<Admin_Login />} />
        <Route path='/faculty_register' element={<Tr_register />} />
        <Route path='/faculty_login' element={<Tr_login />} />
        <Route path='/admin' element={<Admin_page />} />
        <Route path='/faculty' element={<Faculty_page />} />
        <Route path='/student' element={<Student_page />} />
      </Routes>
    </>
  )
}

export default App
