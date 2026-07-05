import { Container } from "react-bootstrap";

export const Footer = () => {
  return (
    <footer className="py-4 text-center text-secondary" id="about">
      <Container>
        <p className="mb-1 fw-semibold text-light">
          <i className="bi bi-check2-circle text-primary me-2"></i>
          FocusBoard
        </p>

        <small>Stay focused. Get things done.</small>

        <p className="mb-0 mt-2">
          <small>Built with React, Redux Toolkit and Bootstrap.</small>
        </p>
      </Container>
    </footer>
  );
};