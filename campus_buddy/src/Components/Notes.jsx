import { useState } from 'react';
import { FloatingLabel, Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { uploadPdfAPI } from '../Service/allAPI';




function Notes({ show, handleClose }) {

  const [subjectName, setSubjectName] = useState('');
  const [pdfFile, setPdfFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!subjectName || !pdfFile) {
      alert("Please provide subject name and select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append('subjectName', subjectName);
    formData.append('pdfFile', pdfFile);

    try {
      const result = await uploadPdfAPI(formData);
      if (result.status === 201) {
        alert("PDF uploaded successfully");
        setSubjectName('');
        setPdfFile(null);
        handleClose();
      } else {
        alert("Upload failed");
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("Something went wrong");
    }
  }

  return (
    <div>
      <Modal show={show} onHide={handleClose} centered style={{ backdropFilter: 'blur(5px)' }}>
        <Modal.Header closeButton style={{ backgroundColor: '#0077b6', color: '#fff' }}>
          <Modal.Title>Upload Notes & Class PDF</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ background: '#f0f8ff' }}>
          <Form>
            <FloatingLabel controlId="floatingInput2" label="Subject Name" className="mb-4">
              <Form.Control
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                required
                style={{ border: '2px solid #0077b6' }}
              />
            </FloatingLabel>
            <FloatingLabel controlId="floatingInput1" label="Upload PDF" className="mb-4">
              <Form.Control
                type="file"
                accept="application/pdf"
                onChange={(e) => setPdfFile(e.target.files[0])}
                required
                style={{ border: '2px dashed #023e8a', backgroundColor: '#e0f7fa' }}
              />
            </FloatingLabel>
          </Form>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: '#caf0f8' }}>
          <Button variant="outline-secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="success" onClick={handleUpload}>
            Upload PDF
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default Notes
