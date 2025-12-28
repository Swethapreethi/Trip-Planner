import { Container, Row } from "react-bootstrap";
import DestinationCard from "./DestinationCard";

const Destinations = () => (
  <section className="bg-success bg-opacity-10 py-5">
    <Container>
      <h2 className="text-center fw-bold text-success mb-5">
        Popular Destinations
      </h2>
      <Row className="g-4">
        <DestinationCard title="Mountain Escape" img="https://images.unsplash.com/photo-1501785888041-af3ef285b470" />
        <DestinationCard title="Forest Camping" img="https://images.unsplash.com/photo-1500534314209-a26db0f5b4a4" />
        <DestinationCard title="Beach Relax" img="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" />
      </Row>
    </Container>
  </section>
);

export default Destinations;
