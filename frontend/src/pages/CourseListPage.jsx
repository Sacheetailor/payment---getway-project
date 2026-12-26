import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, Card, Button, Spinner, Badge } from 'react-bootstrap';
import { courseApi } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import ErrorAlert from '../components/ErrorAlert.jsx';
import { formatMoney } from '../utils/format.js';

export default function CourseListPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    courseApi.list()
      .then((data) => { if (active) setCourses(data); })
      .catch((err) => { if (active) setError(err); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const handleBuyNow = (courseId) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/checkout/${courseId}` } } });
      return;
    }
    navigate(`/checkout/${courseId}`);
  };

  return (
    <>
      <section className="hero mb-4">
        <Row className="align-items-center g-4">
          <Col lg={8}>
            <div className="hero-kicker"><span>✦</span> Learn something that moves you forward</div>
            <h1 className="mb-3">Skills for your next big idea.</h1>
            <p className="mb-4">
              Practical courses, clear learning paths and secure checkout.
              Choose a course, learn at your pace and build skills that matter.
            </p>
            <Button href="#courses" variant="light" className="fw-bold px-4 py-2" style={{ color: '#4037bd', borderRadius: 11 }}>
              Explore courses <span className="ms-2">↓</span>
            </Button>
          </Col>
          <Col lg={4}>
            <div className="hero-visual" aria-hidden="true"><span>🎓</span></div>
          </Col>
        </Row>
      </section>

      <div className="feature-strip">
        <div className="feature-item">
          <div className="feature-icon">⚡</div>
          <div><strong>Learn at your pace</strong><small>Access your course anytime</small></div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">🔒</div>
          <div><strong>Secure checkout</strong><small>Protected PayPal payments</small></div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">✓</div>
          <div><strong>Instant confirmation</strong><small>Order updates after payment</small></div>
        </div>
      </div>

      <section id="courses">
        <div className="section-heading">
          <div>
            <h2>Explore our courses</h2>
            <p>Choose a learning path and start building today.</p>
          </div>
          <span className="course-label">CURATED LEARNING</span>
        </div>

        <ErrorAlert error={error} onClose={() => setError(null)} />

        {loading ? (
          <div className="text-center py-5"><Spinner animation="border" variant="primary" /><p className="muted-note mt-3">Finding courses for you…</p></div>
        ) : courses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <h5 className="fw-bold">No courses available yet</h5>
            <p className="muted-note mb-3">Load the sample courses to preview the store.</p>
            <code>npm run seed</code>
          </div>
        ) : (
          <Row xs={1} md={2} lg={3} className="g-4">
            {courses.map((course, index) => (
              <Col key={course._id}>
                <Card className="course-card">
                  {course.imageUrl ? (
                    <Card.Img variant="top" src={course.imageUrl} alt={course.title}
                      onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  ) : (
                    <div className="d-grid place-items-center" style={{height:190, background:'linear-gradient(135deg,#e9eaff,#dff8f5)', fontSize:'3rem'}}>📘</div>
                  )}
                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="course-label">{index === 0 ? 'POPULAR' : 'COURSE'}</span>
                      <Badge bg="light" text="dark" className="border rounded-pill px-3">{course.currency}</Badge>
                    </div>
                    <Card.Title>{course.title}</Card.Title>
                    <Card.Text className="small flex-grow-1">{course.description}</Card.Text>
                    <div className="d-flex justify-content-between align-items-center pt-3 mt-2 border-top">
                      <div><small className="text-muted d-block">Course price</small><span className="price-tag">{formatMoney(course.price, course.currency)}</span></div>
                      <span className="text-muted small">↗ Learn more</span>
                    </div>
                    <Button variant="primary" className="w-100" onClick={() => handleBuyNow(course._id)}>
                      {isAuthenticated ? 'Enroll now' : 'Get started'} <span className="ms-1">→</span>
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </section>

      {!isAuthenticated && (
        <p className="text-center muted-note mt-4">
          Already learning with us? <Link to="/login">Log in</Link> or <Link to="/register">create your free account</Link>.
        </p>
      )}
    </>
  );
}
