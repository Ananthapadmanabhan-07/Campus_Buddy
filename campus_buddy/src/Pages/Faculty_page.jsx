import React, { useState, useEffect } from 'react'
import Profile from '../Components/Profile'
import Notes from '../Components/Notes';
import { getAllresultAPI } from '../Service/allAPI';
import { Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Faculty_page() {
  const [notes, setNotes] = useState(false)
  const [showExamTable, setShowExamTable] = useState(false);
  const [examResult, setExamResult] = useState([]);

  const handleNoteShow = () => setNotes(true);
  const handleNoteClose = () => setNotes(false);

  const [searchTerm, setSearchTerm] = useState('');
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
  }
  
const SingleResult = examResult.filter(item=>item.regnumber.toString().includes(searchTerm) )
  return (
    <div>
      <h1 className="text-center mt-3 text-primary">Faculty</h1>

      <div className='d-flex' style={{ height: "400px" }}>
        {/* Profile */}
        <div className="lg-6">
          <Profile />
        </div>

        <div className="lg-6" style={{ marginTop: "50px", height: "500px" }}>
          <div style={{
            backgroundColor: '#f0f8ff',
            padding: '50px 0',
            width: '100%',
            height: "400px",
            borderRadius: '10px',
            boxShadow: '0px 0px 10px rgba(0,0,0,0.2)'
          }}>
            <div style={{
              marginTop: '100px',
              margin: "100px",
              gap: '30px',
              display: 'flex',
              justifyContent: 'center'
            }}>
              <button className="btn btn-success" style={{ height: '70px', width: '200px' }} onClick={handleNoteShow}> ADD NOTES & CLASS </button>
              <button className="btn btn-info" style={{ height: '70px', width: '200px', color: '#fff' }} onClick={() => setShowExamTable(!showExamTable)}>STUDENT RESULT</button>
              <Link to={'/'}>
                <button className='btn btn-danger' style={{ height: '70px', width: '200px' }}>
                  LOG OUT
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Notes  */}
      {notes && (
        <div className="modal-backdrop" style={{
          position: 'fixed',
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <Notes show={notes} handleClose={handleNoteClose} />
        </div>
      )}

      {/* result */}
      <div style={{
        marginTop: '100px',
        backgroundColor: '#f9f9f9',
        width: "80%",
        marginLeft: 'auto',
        marginRight: 'auto',
        padding: '30px',
        borderRadius: '10px'
      }}>
        {showExamTable && (
          <>
            <h2 className="text-center text-danger mb-4"> EXAM RESULTS</h2>
            <input type="text"  placeholder="Search by Register Number" className="form-control w-50 d-inline"style={{ marginBottom: '20px' }}
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            <Table striped bordered hover responsive>
              <thead className="table-dark">
                <tr>
                  <th>No.</th>
                  <th>Register Number</th>
                  <th>Student Name</th>
                  <th>OOPS</th>
                  <th>DBMS</th>
                  <th>DS</th>
                  <th>JAVA</th>
                </tr>
              </thead>
              <tbody>
                {SingleResult.length > 0 ? (
                  SingleResult.map((examdata, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{examdata.regnumber}</td>
                      <td>{examdata.studentname}</td>
                      <td>{examdata.oops}</td>
                      <td>{examdata.dbms}</td>
                      <td>{examdata.ds}</td>
                      <td>{examdata.java}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center text-muted">No results available.</td>
                  </tr>
                )}
              </tbody>
            </Table>
          </>
        )}
      </div>
    </div>
  )
}

export default Faculty_page;

