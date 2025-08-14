import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllEventsAPI } from '../Service/allAPI';
import Header from '../Components/Header';
import { Card } from 'react-bootstrap';
import Footer from '../Components/Footer';


function Home() {

  const [eventList, setEventList] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const result = await getAllEventsAPI();
      console.log(result);
      if (result.status === 200) {
        setEventList(result.data);
      }
    } catch (err) {
      console.error("Failed to load events", err);
    }
  };

  return (
    <div>
      <Header />

      <div style={{ backgroundColor: 'aliceblue' }} className="container-fluid py-5">
        <div className="row align-items-center">
          <div className="col-md-6 text-center">
            <img
              src="https://static.vecteezy.com/system/resources/previews/006/470/647/original/university-education-logo-design-template-free-vector.jpg"
              alt="University"
              className="img-fluid rounded shadow"
              style={{ maxHeight: '400px' }}
            />
          </div>
          <div className="col-md-6 mt-4 mt-md-0">
            <h1 className="text-primary mb-4">State University</h1>
            <p className="text-dark">
              Our college is a reputed institution committed to academic excellence and student development.It offers a wide range of undergraduate and postgraduate programs across various disciplines. The campus is equipped with modern infrastructure, digital classrooms, and advanced labs.
              Our highly qualified faculty ensures quality education through interactive and practical learning.In addition to academics, the college encourages cultural, technical, and sports activities.We aim to build responsible citizens and future leaders through holistic education. Strong industry connections and placement support help students launch successful careers.
              The college fosters innovation, creativity, and lifelong learning among its students.
            </p>
            
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: 'gainsboro' }} className="py-5">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-4">
            <Link to="/admin_login">
              <button className="btn btn-dark px-5 py-3">ADMIN</button>
            </Link>
            <Link to="/faculty_login">
              <button className="btn btn-info text-white px-5 py-3">FACULTY</button>
            </Link>
            <Link to="/login">
              <button className="btn btn-success px-5 py-3">STUDENT</button>
            </Link>
          </div>
        </div>
      </div>

      {/* Announcement  */}
      <div className="my-5">
        <h1 className="text-center text-primary mb-4">Announcements</h1>
        <marquee scrollAmount={12} style={{ backgroundColor: 'lightgray', padding: '20px 0' }}>
          <Card style={{
            backgroundColor: 'white',
            borderLeft: '5px solid dodgerblue',
            width: '80%',
            margin: '0 auto',
            padding: '15px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}>
            <Card.Body>
              <ul style={{ paddingLeft: '20px', margin: 0 }}>
                {eventList.map((event, index) => (
                  <li key={index} style={{ color: '#002147', fontSize: '18px', marginBottom: '10px' }}>
                    {event.Eventdata}
                  </li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </marquee>
      </div>
      <Footer/>
    </div>
  )
}

export default Home
