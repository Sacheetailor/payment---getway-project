import { Container } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="footer py-4 mt-4">
      <Container className="d-flex flex-wrap justify-content-between align-items-center gap-2 small">
        <span><strong>LearnFlow</strong> · Secure course learning platform</span>
        <span>React · Node.js · MongoDB · PayPal Sandbox</span>
      </Container>
    </footer>
  );
}
