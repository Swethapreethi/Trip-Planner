import { Container, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

const Hero = () => (
  <section className="bg-success bg-opacity-10 py-5">
    <Container>
      <Row className="align-items-center g-5">
        <Col md={6}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="fw-bold text-success">
              Plan Your Perfect <br /> Nature Travel Journey
            </h1>
            <p className="text-muted mt-3">
              Explore forests, mountains, beaches, and wildlife destinations.
              Build eco-friendly travel plans with ease.
            </p>
            <div className="mt-4 d-flex gap-3">
            <Link to={'/Planner'}
            ><Button variant="success">Start Planning</Button>
            </Link>
              <Link to={'/Destinations'}><Button variant="outline-success">View Destinations</Button>
              </Link>
            </div>
          </motion.div>
        </Col>

        <Col md={6}>
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            className="img-fluid rounded-4 shadow"
            alt="Nature"
          />
        </Col>
      </Row>
    </Container>
  </section>
);

export default Hero;
