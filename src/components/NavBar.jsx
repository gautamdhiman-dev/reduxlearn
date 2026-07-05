import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

export const NavBar = () => {
  return (
    <Navbar
      bg="dark"
      data-bs-theme="dark"
      sticky="top"
      expand="lg"
      className="mb-2 border-bottom border-secondary"
    >
      <Container>
        <Navbar.Brand href="#tasks" className="fw-bold">
          <i className="bi bi-check2-circle text-primary me-2"></i>
          FocusBoard
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="focusboard-navbar"
          className="border-secondary"
        />

        <Navbar.Collapse id="focusboard-navbar">
          <Nav className="ms-auto gap-lg-4 pt-3 pt-lg-0">
            <Nav.Link href="#tasks">Tasks</Nav.Link>
            <Nav.Link href="#stats">Stats</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};