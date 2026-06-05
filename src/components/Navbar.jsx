import React from "react";
import { NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

function NavBar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        {/* Logo con font Kavoon */}
        <Navbar.Brand style={{ fontFamily: "Kavoon, cursive", fontWeight: 400, fontSize: "1.8rem" }}>
          Figurigol
        </Navbar.Brand>

        {/* Links principales con Poppins */}
        <Nav className="me-auto" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500 }}>
          <Nav.Link as={NavLink} to="/">Inicio</Nav.Link>
          <Nav.Link as={NavLink} to="/coleccion">Mi Colección</Nav.Link>
          <Nav.Link as={NavLink} to="/equipos">Equipos</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavBar;
