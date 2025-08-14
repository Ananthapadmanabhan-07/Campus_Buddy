import { useState } from 'react';
import { FloatingLabel, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { eventRegistrationAPI } from '../Service/allAPI';
 import { ToastContainer, toast } from 'react-toastify';

function Events({ show, handleClose }) {
  const [event, setEvent] = useState({
    Eventdata: ""
  });

  const eventAdd = async (e) => {
    e.preventDefault();
    console.log(event);

    const { Eventdata } = event;

    if (!Eventdata.trim()) {
      alert("Please enter an event");
      return;
    }

    try {
      const result = await eventRegistrationAPI(event);
      console.log(result);

      if (result.status === 200 || result.status === 201) {
         toast.success(`New event has successfully registered`);
        setEvent({ Eventdata: '' });
        handleClose(); 
      } else {
        alert(result.response.data);
      }
    } catch (err) {
      console.error("Event registration failed:", err);
       toast.warning("Event registration failed. Please try again.");
    }
  };

  return (
    <Modal
  show={show}
  onHide={handleClose}
  centered
  style={{ backdropFilter: 'blur(3px)' }}
>
  <Modal.Header closeButton style={{ backgroundColor: '#2d6cdf', color: '#fff' }}>
    <Modal.Title>Announcements</Modal.Title>
  </Modal.Header>

  <Modal.Body style={{ backgroundColor: '#f9fafe' }}>
    <Form>
      <FloatingLabel controlId="floatingInput1" label="Add new event" className="mb-3">
        <Form.Control
          as="textarea"
          placeholder="Add new event here"
          onChange={e => setEvent({ ...event, Eventdata: e.target.value })}
          value={event.Eventdata}
          style={{
            minHeight: '100px',
            borderColor: '#2d6cdf',
            borderRadius: '10px',
            boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)'
          }}
        />
      </FloatingLabel>
    </Form>
  </Modal.Body>

  <Modal.Footer style={{ backgroundColor: '#eaf0fb' }}>
    <Button variant="outline-dark" onClick={handleClose}>
      Close
    </Button>
    <Button variant="primary" style={{ backgroundColor: '#2d6cdf', borderColor: '#2d6cdf' }} onClick={eventAdd}>
      Save Changes
    </Button>
  </Modal.Footer>
</Modal>

  );
  <ToastContainer position='top-right' autoClose={2000} theme='colored' />
}

export default Events;

