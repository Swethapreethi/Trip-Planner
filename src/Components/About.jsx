import { Container, Row, Col } from "react-bootstrap";

const About = () => (
  <section className="py-5">
    <Container>
      <Row className="align-items-center g-5">
        <Col md={6}>
          <img
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e"
            className="img-fluid rounded-4 shadow"
            alt="About"
          />
        </Col>
        <Col md={6}>
          <h2 className="fw-bold text-success">About NatureTravel</h2>
          <p className="text-muted mt-3">
            NatureTravel Planner helps travelers plan trips responsibly.
            Our goal is to connect people with nature while protecting the environment.
          </p>
        </Col>
      </Row>
    </Container>
  </section>
);

export default About;
