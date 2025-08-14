import React, { useEffect, useState } from 'react';
import Profile from '../Components/Profile';
import Student from '../Components/Student';
import Events from '../Components/Events';
import Result from '../Components/Result';
import { Table, Toast } from 'react-bootstrap';
import { getAllresultAPI, getAllStudentsAPI, updateStudentAPI } from '../Service/allAPI';
import { Link } from 'react-router-dom';
import { deleteStudentAPI } from '../Service/allAPI';
import { ToastContainer, toast } from 'react-toastify';

function Admin_page() {
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false)
  const [showResultModal, setShowResultModal] = useState(false)
  const [showTable, setShowTable] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [studentregData, setStudentregData] = useState(null);
  const [showexamTable, setShowexamTable] = useState(false);

  const handleShow = () => setShowStudentModal(true);
  const handleClose = () => setShowStudentModal(false);

  const handleShowEvent = () => setShowEventModal(true);
  const handleCloseEvent = () => setShowEventModal(false);

  const handleShowResult = () => setShowResultModal(true);
  const handleCloseResult = () => setShowResultModal(false);

  // GET STUDENT DETAILS
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getStudents();
  }, []);

  const getStudents = async () => {
    try {
      const result = await getAllStudentsAPI();
      if (result.status === 200) {
        setStudents(result.data);
      } else {
        toast.warning("Failed to load students");
      }
    } catch (err) {
      console.error("Error:", err);
      toast.warning("can't loading student data");
    }
  };

  // delete registration
  const handleDelete = async (id) => {
    if (!id) {
      console.error("Invalid ID:", id);
      return toast.warning("Invalid student ID");
    }
    try {
      const result = await deleteStudentAPI(id);
      if (result.status === 200) {
        toast.success("Student deleted successfully");
        getStudents();
      } else {
        toast.warning("Failed to delete student");
      }
    } catch (error) {
      console.error("Error deleting student:", error);
      toast.warning("Error deleting student");
    }
  };

  // GET STUDENT exam DETAILS
  const [examResult, setExamResult] = useState([]);

  useEffect(() => {
    getExamResult();
  }, []);

  const getExamResult = async () => {
    try {
      const result = await getAllresultAPI();
      if (result.status === 200) {
        setExamResult(result.data);
      } else {
        alert("Failed to load students");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Error loading student data");
    }
  };

  let passed = 0;
  let failed = 0;

  examResult.forEach((exam) => {
    const oops = parseInt(exam.oops);
    const dbms = parseInt(exam.dbms);
    const ds = parseInt(exam.ds);
    const java = parseInt(exam.java);

    if (oops >= 40 && dbms >= 40 && ds >= 40 && java >= 40) {
      passed++;
    } else {
      failed++;
    }
  });


  return (
    <div>
      <h1 className="text-center text-primary mb-4">Admin Panel</h1>

      <div className="d-flex" style={{ height: "500px" }}>
        {/* Profile */}
        <div className="lg-6">
          <Profile />
        </div>

        <div className="lg-6" style={{ marginTop: "50px" }}>
          <div style={{ backgroundColor: 'lightsteelblue', padding: '50px 0', width: '100%', height: "460px", borderRadius: "10px" }}>

            {/* First Row of Buttons */}
            <div style={{
              margin: "60px 100px 30px 100px",
              gap: '30px',
              display: 'flex',
              justifyContent: 'center'
            }}>

              <button className='btn btn-primary' style={{ height: '70px', width: '200px' }} onClick={handleShow}>ADD STUDENT</button>
              <button className='btn btn-primary' style={{ height: '70px', width: '200px' }} onClick={handleShowResult}>ADD RESULT</button>
              <button className='btn btn-info text-white' style={{ height: '70px', width: '200px' }} onClick={handleShowEvent}>ANNOUNCEMENT</button>
            </div>

            <div style={{
              margin: "30px 50px",
              gap: '30px',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <button className='btn btn-warning' style={{ height: '70px', width: '200px' }} onClick={() => setShowTable(!showTable)}>STUDENT DETAILS</button>
              <button className='btn btn-warning' style={{ height: '70px', width: '200px' }} onClick={() => setShowexamTable(!showexamTable)}>RESULT DETAILS</button>

              <Link to={'/'}>
                <button className='btn btn-danger' style={{ height: '70px', width: '200px' }}>LOG OUT</button>
              </Link>
            </div>

          </div>
        </div>

        {/* Student Component */}
        {showStudentModal && (

          <div className="modal-backdrop" style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', zIndex: 1000
          }}>
            <Student
              show={showStudentModal}
              handleClose={() => { setShowStudentModal(false); setEditMode(false); setStudentregData(null); }}
              isEdit={editMode}
              existingData={studentregData}
              refreshStudents={getStudents}
            />
          </div>
        )}

        {/* event Component */}
        {showEventModal && (

          <div className="modal-backdrop" style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(225, 226, 232, 0.77)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', zIndex: 1000
          }}>
            <Events show={showEventModal} handleClose={handleCloseEvent} />

          </div>
        )}

        {/* student details */}
        {showResultModal && (
          <div className="modal-backdrop" style={{
            position: 'fixed', width: '100%', height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex',
            justifyContent: 'center', alignItems: 'center',
          }}>
            <Result show={showResultModal} handleClose={handleCloseResult} />

          </div>
        )}
      </div>
      <div style={{ marginTop: '100px', backgroundColor: 'rgba(243, 238, 231, 0.5)', width: "80%", marginLeft: '200px' }}>

        {showTable && (
          <Table striped bordered hover >
            <thead>
              <h2 style={{ color: "red" }}>STUDENT DETAILS</h2>
              <tr>
                <th>No.</th>
                <th>Register number</th>
                <th>student Name</th>
                <th>Admissin Number</th>
                <th>Department</th>
                <th>Batch</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{student.regnumber}</td>
                    <td>{student.studentname}</td>
                    <td>{student.admissionNumber}</td>
                    <td>{student.department}</td>
                    <td>{student.batch}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(student._id)}>Delete</button>
                    </td>
                    <td>
                      <button className="btn btn-warning btn-sm" onClick={() => {
                        setStudentregData(student);
                        setEditMode(true);
                        setShowStudentModal(true);
                      }} >update</button>
                    </td>
                  </tr>
                ))
                
              ) : (
                <tr>
                  <td colSpan="5">No students registered.</td>
                </tr>
              )}
             
            </tbody>
          </Table>
        )}

      </div>
      <div style={{ marginTop: '100px', backgroundColor: 'rgba(243, 238, 231, 0.5)', width: "80%", marginLeft: '200px' }}>

        {showexamTable && (
          <Table striped bordered hover >
            <thead>
              <h2 style={{ color: 'red' }}>EXAM RESULTS</h2>
              <tr>
                <th>No.</th>
                <th>Register number</th>
                <th>student Name</th>
                <th>OOPS</th>
                <th>DBMS</th>
                <th>DS</th>
                <th>JAVA</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>

              {examResult.length > 0 ? (
                examResult.map((examdata, index) => {
                  const oops = examdata.oops
                  const dbms = examdata.dbms
                  const ds = examdata.ds
                  const java = examdata.java

                  const resultStatus = (oops >= 40 && dbms >= 40 && ds >= 40 && java >= 40) ? "Pass" : "Fail";


                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{examdata.regnumber}</td>
                      <td>{examdata.studentname}</td>
                      <td>{examdata.oops}</td>
                      <td>{examdata.dbms}</td>
                      <td>{examdata.ds}</td>
                      <td>{examdata.java}</td>
                      <td>{resultStatus}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">No students registered.</td>
                </tr>
              )}
              <div className="text-center my-3">
                <h5>Total Pass: <span className="text-success">{passed}</span></h5>
                <h5>Total Fail: <span className="text-danger">{failed}</span></h5>
              </div>
            </tbody>
          </Table>
        )}

      </div>
 <ToastContainer position='top-right' autoClose={2000} theme='colored' />
    </div>

  );
}

export default Admin_page;

