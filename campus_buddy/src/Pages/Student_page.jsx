import React, { useEffect, useState } from 'react'

import Profile from '../Components/Profile'
import { getAllPdfs, getAllresultAPI } from '../Service/allAPI';
import { Link } from 'react-router-dom';
import { Table } from 'react-bootstrap';
import axios from 'axios';


function Student_page() {

  const [showeNotes, setshoweNotes] = useState(false);
  const [pdfs, setPdfs] = useState([]);

  const [showExamTable, setShowExamTable] = useState(false);
  const [examResult, setExamResult] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');


  useEffect(() => {
    fetchPdfs();
  }, []);

  const fetchPdfs = async () => {
    try {
      const response = await getAllPdfs();
      if (response.status === 200) {
        setPdfs(response.data);
      } else {
        alert('Failed to load PDFs');
      }
    } catch (error) {
      console.error("Error ", error);
      alert("could not fetching notes");
    }
  };

  useEffect(() => {
    getExamResult();
  }, []);

  const getExamResult = async () => {
    try {
      const result = await getAllresultAPI()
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

// payment
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

const handlePayment = async () => {
  const scriptLoaded = await loadRazorpayScript();

  if (!scriptLoaded) {
    alert("Failed to load Razorpay script. Are you online?");
    return;
  }

  try {
    const res = await axios.post('http://localhost:4000/api/payment/create-order', {
      amount: 5000, // ₹5
      currency: 'INR'
    });

    const { order } = res.data;

    const options = {
      key: 'rzp_test_f53FoqbcyaqGcs',
      amount: order.amount,
      currency: order.currency,
      name: 'Student Portal',
      description: 'Test Payment',
      order_id: order.id,
      handler: function (response) {
        alert("Payment Successful!");
        console.log("Payment ID:", response.razorpay_payment_id);
        console.log("Order ID:", response.razorpay_order_id);
        console.log("Signature:", response.razorpay_signature);
      },
      prefill: {
        name: "Student User",
        email: "student@example.com",
        contact: "9999999999"
      },
      theme: {
        color: "#3399cc"
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  } catch (error) {
    console.error("Error creating order:", error);
    alert("Payment failed to start");
  }
};



  return (
    <div>
      <h1 className="text-center text-primary mt-4">Student Dashboard</h1>
      <div className='d-flex' >
        {/* Profile */}
        <div className="lg-6" style={{ height: "460px" }}>
          <Profile />
        </div>
        <div className="col-lg-6" style={{ marginTop: "50px" }}>
          <div style={{ backgroundColor: 'rgba(10, 105, 237, 0.8)', padding: '50px 0', width: '100%', height: "400px" }}>
            <div style={{ marginTop: '100px', margin: "100px", gap: '30px', display: 'flex', justifyContent: 'center', marginRight: '50px' }}>
              <button className="btn btn-success" style={{ height: '70px', width: '200px' }} onClick={() => setshoweNotes(!showeNotes)} > CLASSES</button>
              <button className='btn btn-warning' style={{ height: '70px', width: '200px' }} onClick={() => setShowExamTable(!showExamTable)}> VIEW RESULT</button>
              <button className='btn btn-warning' style={{ height: '70px', width: '200px' }} onClick={handlePayment}>PAYMENT</button>
              <Link to={'/'}><button className='btn btn-warning' style={{ height: '70px', width: '200px' }}>LOG OUT</button></Link>
            </div>
          </div>
        </div>
      </div>
      <div className="container mt-4">
        {showeNotes && (
          <div>
            <h3>Class Notes</h3>
            <ul className="list-group">
              {pdfs.length > 0 ? (
                pdfs.map((note, index) => (
                  <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{note.subjectName}</span>
                    <a
                      href={`http://localhost:4000/uploads/${note.pdfFile}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary"
                    >
                      View PDF
                    </a>
                  </li>
                ))
              ) : (
                <li className="list-group-item">No notes available</li>
              )}
            </ul>
          </div>
        )}
      </div>
      {/* Student Exam Table */}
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

export default Student_page
