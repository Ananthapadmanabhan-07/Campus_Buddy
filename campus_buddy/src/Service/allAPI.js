import { commonAPI } from "./commonAPI";
import { server_url } from "./server_url";

// student registration
export const UserRegisterAPI= async(student) =>{
    return await commonAPI('POST',`${server_url}/user/studentRegister`,student,"")
}
// student login
export const userloginAPI= async(studentData) =>{
    return await commonAPI('POST',`${server_url}/user/studentLogin`,studentData,"")
}
// faculty registration
export const FacultyRegistrationAPI= async(Faculty) =>{
    return await commonAPI('POST',`${server_url}/faculty/FacultyRegistration`,Faculty,"")
}

// faculty login
export const FacultyloginAPI= async(FacultyData) =>{
    return await commonAPI('POST',`${server_url}/faculty/facultylogin`,FacultyData,"")
}

// adminregistration
export const adminRegistrationAPI= async(Admin) =>{
    return await commonAPI('POST',`${server_url}/admin/adminRegistration`,Admin,"")
}


// adminLoginAPI
export const adminLoginAPI= async(AdminData) =>{
    return await commonAPI('POST',`${server_url}/Admin/Adminlogin`,AdminData,"")
}
// eventRegistrationAPI
export const eventRegistrationAPI= async(event) =>{
    return await commonAPI('POST',`${server_url}/new/Even`,event,"")
}

// API call to get all events
export const getAllEventsAPI = async () => {
  return await commonAPI('GET', `${server_url}/events`, '', '');
};

// AddstudentAPI
export const studentRegistrationAPI=async(studentreg)=>{
     return await commonAPI('POST',`${server_url}/newstudentsreg`,studentreg,"")
}

// get All students Api

export const getAllStudentsAPI=async()=>{
    return await commonAPI('GET', `${server_url}/getstudentdetails`, '', '');
}

// deletestudentAPi

export const  deleteStudentAPI = async(id)=>{
    return await commonAPI('DELETE',`${server_url}/newstudents/${id}/delete`)
}
// updatestudentAPi

export const updateStudentAPI = (id, data) => {
  return commonAPI('PUT', `${server_url}/newstudents/${id}/update`, data);
};

// get All students result Api

export const getAllresultAPI=async()=>{
    return await commonAPI('GET', `${server_url}/getAllStudentsResult`, '', '');
}
// // student registration
export const examRegistrationAPI= async(examreg) =>{
    return await commonAPI('POST',`${server_url}/examRegisrration`,examreg,"")
}

// get all notes
export const getAllPdfs = async () => {
    return await commonAPI('GET', `${server_url}/notes`, '', '')
}

// upload notes
export const uploadPdfAPI = async (formData) => {
  return await commonAPI('POST', `${server_url}/uploadnotes`, formData, {
    'Content-Type': 'multipart/form-data'
  });
}