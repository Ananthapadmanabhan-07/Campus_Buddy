import React from 'react'
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'
NavDropdown
function Header() {
  return (
    <div>
      <Navbar expand="lg" style={{ backgroundColor: '#002147' }}>
  <Container>
    <Navbar.Brand 
      href="#home" 
      style={{
        marginLeft: "300px", 
        fontSize: '40px', 
        color: '#FFD700', 
        fontWeight: 'bolder',
        fontFamily: 'Segoe UI'
      }}
    >
      CAMPUS BUDDY
    </Navbar.Brand>
    <Navbar.Toggle aria-controls="basic-navbar-nav" />
    <Navbar.Collapse id="basic-navbar-nav">
      <Nav className="me-auto">
        <NavDropdown 
          title="Actions" 
          id="basic-nav-dropdown" 
          style={{ 
            marginLeft: "500px", 
            fontSize: "30px", 
            fontWeight: 'bold', 
            backgroundColor:'#FFD700'
          }}
        >
          <NavDropdown.Item href="/admin_login">Admin Login</NavDropdown.Item>
          <NavDropdown.Item href="/faculty_login">Faculty Login</NavDropdown.Item>
          <NavDropdown.Item href="/login">Student Login</NavDropdown.Item>
        </NavDropdown>
      </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>
    </div>
  )
}

export default Header
