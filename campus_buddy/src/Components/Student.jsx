
import { useState } from 'react';
import { FloatingLabel, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { studentRegistrationAPI, updateStudentAPI } from '../Service/allAPI';

function Student({ show, handleClose, isEdit = false, existingData = null, refreshStudents }) {

  const [studentreg, setStudentreg] = useState(existingData || {
    studentname: "", regnumber: "", admissionNumber: "", department: "", batch: ""
  })

  const studentRegister = async (e) => {
    e.preventDefault();
    console.log(studentreg);

    const { studentname, regnumber, admissionNumber, department, batch } = studentreg

    if (!studentname || !regnumber || !admissionNumber || !department || !batch) {
      alert("please fill all the fields")
    }
    try {
      if (isEdit && existingData?._id) {
        const result = await updateStudentAPI(existingData._id, studentreg);
        if (result.status === 200) {
          alert("Student updated successfully");
          refreshStudents?.();  
          handleClose();
        } else {
          alert("Update failed");
        }
      } else {
        const result = await studentRegistrationAPI(studentreg)
        console.log(result);
        if (result.status === 200 || result.status === 201) {
          alert(`${result.data.studentname} has successfully registered`);
          setStudentreg({ studentname: "", regnumber: "", admissionNumber: "", department: "", batch: "" })
          handleClose();
        } else {
          alert(result.response.data)
        }
      }
    }
    catch (err) {
      console.error(" error:", err);
    }
  }
  return (
   <Modal
  show={show}
  onHide={handleClose}
  centered
  style={{ backdropFilter: 'blur(4px)' }}
>
  <Modal.Header closeButton style={{ backgroundColor: '#3e497a', color: '#fff' }}>
    <Modal.Title>Add Student Details</Modal.Title>
  </Modal.Header>

  <Modal.Body style={{ backgroundColor: '#f4f6f9' }}>
    <Form>
      <FloatingLabel controlId="floatingInput1" label="Student Name" className="mb-3">
        <Form.Control
          type="text"
          value={studentreg.studentname}
          onChange={e => setStudentreg({ ...studentreg, studentname: e.target.value })}
          style={{ borderColor: '#3e497a' }}
        />
      </FloatingLabel>

      <FloatingLabel controlId="floatingInput2" label="Register Number" className="mb-3">
        <Form.Control
          type="text"
          value={studentreg.regnumber}
          onChange={e => setStudentreg({ ...studentreg, regnumber: e.target.value })}
          style={{ borderColor: '#3e497a' }}
        />
      </FloatingLabel>
      <FloatingLabel controlId="floatingInput3" label="Admission Number" className="mb-3">
        <Form.Control
          type="text"
          value={studentreg.admissionNumber}
          onChange={e => setStudentreg({ ...studentreg, admissionNumber: e.target.value })}
          style={{ borderColor: '#3e497a' }}
        />
      </FloatingLabel>

      <FloatingLabel controlId="floatingInput4" label="Department" className="mb-3">
        <Form.Control
          type="text"
          value={studentreg.department}
          onChange={e => setStudentreg({ ...studentreg, department: e.target.value })}
          style={{ borderColor: '#3e497a' }}
        />
      </FloatingLabel>

      <FloatingLabel controlId="floatingInput5" label="Batch" className="mb-3">
        <Form.Control
          type="text"
          value={studentreg.batch}
          onChange={e => setStudentreg({ ...studentreg, batch: e.target.value })}
          style={{ borderColor: '#3e497a' }}
        />
      </FloatingLabel>
    </Form>
  </Modal.Body>

  <Modal.Footer style={{ backgroundColor: '#e6e9f0' }}>
    <Button variant="outline-dark" onClick={handleClose}>
      Close
    </Button>
    <Button variant="success" onClick={studentRegister}>
      Save Changes
    </Button>
  </Modal.Footer>
</Modal>
  )
}
export default Student
