import { useState } from 'react';
import { FloatingLabel, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { examRegistrationAPI } from '../Service/allAPI';


function Result({ show, handleClose }) {

  const [examreg, setExamreg] = useState( {
    studentname: "", regnumber: "", oops: "", dbms: "", ds: "", java: ""
  })
  const examRegister = async (e) => {
    e.preventDefault();
    console.log(examreg);

    const { studentname, regnumber, oops, dbms, ds, java } = examreg
    try {
      if (!studentname || !regnumber || !oops || !dbms || !ds || !java) {
        alert("please fill all the fields")
      } else {
        const result = await examRegistrationAPI(examreg)
        console.log(result);
        if (result.status === 200 || result.status === 201) {
          alert(`${result.data.studentname} has successfully registered`);
          setExamreg({ studentname: "", regnumber: "", oops: "", dbms: "", ds: "", java: "" })
          handleClose();
        } else {
          alert(result.response.data)
        }

      }
    } catch (err) {
      console.error("error:", err);

    }
  }
  return (
    <div>
  <Modal
    show={show}
    onHide={handleClose}
    centered
    style={{ backdropFilter: 'blur(3px)' }}
  >
    <Modal.Header closeButton style={{ backgroundColor: '#2b6777', color: '#fff' }}>
      <Modal.Title>Result Updation</Modal.Title>
    </Modal.Header>

    <Modal.Body style={{ backgroundColor: '#f1f6f9' }}>
      <Form>
        <FloatingLabel controlId="floatingInput1" label="Student Name" className="mb-3">
          <Form.Control
            type="text"
            onChange={e => setExamreg({ ...examreg, studentname: e.target.value })}
            value={examreg.studentname}
            style={{ borderColor: '#2b6777' }}
          />
        </FloatingLabel>

        <FloatingLabel controlId="floatingInput2" label="Register Number" className="mb-3">
          <Form.Control
            type="text"
            onChange={e => setExamreg({ ...examreg, regnumber: e.target.value })}
            value={examreg.regnumber}
            style={{ borderColor: '#2b6777' }}
          />
        </FloatingLabel>

        <FloatingLabel controlId="floatingInput3" label="OOPS" className="mb-3">
          <Form.Control
            type="text"
            onChange={e => setExamreg({ ...examreg, oops: e.target.value })}
            value={examreg.oops}
            style={{ borderColor: '#2b6777' }}
          />
        </FloatingLabel>

        <FloatingLabel controlId="floatingInput4" label="DBMS" className="mb-3">
          <Form.Control
            type="text"
            onChange={e => setExamreg({ ...examreg, dbms: e.target.value })}
            value={examreg.dbms}
            style={{ borderColor: '#2b6777' }}
          />
        </FloatingLabel>

        <FloatingLabel controlId="floatingInput5" label="DS" className="mb-3">
          <Form.Control
            type="text"
            onChange={e => setExamreg({ ...examreg, ds: e.target.value })}
            value={examreg.ds}
            style={{ borderColor: '#2b6777' }}
          />
        </FloatingLabel>

        <FloatingLabel controlId="floatingInput6" label="JAVA" className="mb-3">
          <Form.Control
            type="text"
            onChange={e => setExamreg({ ...examreg, java: e.target.value })}
            value={examreg.java}
            style={{ borderColor: '#2b6777' }}
          />
        </FloatingLabel>
      </Form>
    </Modal.Body>

    <Modal.Footer style={{ backgroundColor: '#dceef3' }}>
      <Button variant="outline-secondary" onClick={handleClose}>
        Close
      </Button>
      <Button variant="success" onClick={examRegister}>
        Save Changes
      </Button>
    </Modal.Footer>
  </Modal>
</div>

  )
}

export default Result
