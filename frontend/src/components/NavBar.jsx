import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button, Badge } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar({ paypalMode }) {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <span>Learn<span style={{ color: '#5146e5' }}>Flow</span></span>
          <Badge bg={paypalMode === 'live' ? 'danger' : 'secondary'}>
            {paypalMode === 'live' ? 'LIVE' : 'SANDBOX'}
          </Badge>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-1">
            <Nav.Link as={NavLink} to="/" end>Explore courses</Nav.Link>
            {isAuthenticated && <Nav.Link as={NavLink} to="/orders">My learning</Nav.Link>}
            {isAdmin && <Nav.Link as={NavLink} to="/admin">Admin panel</Nav.Link>}
            {isAuthenticated ? (
              <>
                <span className="text-muted small fw-semibold px-lg-2">{user?.name}</span>
                <Button variant="outline-secondary" size="sm" onClick={handleLogout}>Log out</Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">Log in</Nav.Link>
                <Button as={Link} to="/register" variant="primary" size="sm">Get started</Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
