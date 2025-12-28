import { Container, Row } from "react-bootstrap";
import { MapPin, Leaf, Calendar, Compass } from "lucide-react";
import FeatureCard from "./FeatureCard";

const Features = () => (
  <section className="py-5">
    <Container>
      <h2 className="text-center fw-bold text-success mb-5">
        Our Features
      </h2>
      <Row className="g-4">
        <FeatureCard icon={<MapPin />} title="Top Destinations" />
        <FeatureCard icon={<Calendar />} title="Trip Planner" />
        <FeatureCard icon={<Leaf />} title="Eco Travel" />
        <FeatureCard icon={<Compass />} title="Guided Tips" />
      </Row>
    </Container>
  </section>
);

export default Features;
