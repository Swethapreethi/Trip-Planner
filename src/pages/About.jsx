import { Container, Row, Col } from "react-bootstrap";
import NavigationBar from "../Components/NavigationBar";
import Footer from "../Components/Footer";

const About = () => (
    <>
    <NavigationBar/>
  <Container className="py-5">
    <Row className="align-items-center g-5">
      <Col md={6}>
        <img
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e"
          className="img-fluid rounded-4 shadow"
          alt="About"
        />
      </Col>
      <Col md={6}>
        <h2 className="text-success fw-bold">About NatureTravel</h2>
        <p className="text-muted mt-3">
          NatureTravel Planner helps users explore destinations,
          plan trips, and estimate budgets using modern React
          technologies with smooth UI animations.
        </p>
      </Col>
    </Row>
  </Container>
  <Footer/>
    </>
);

export default About;
