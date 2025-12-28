import { Card, Col } from "react-bootstrap";

const FeatureCard = ({ icon, title }) => (
  <Col md={3} sm={6}>
    <Card className="text-center shadow-sm h-100">
      <Card.Body>
        <div className="text-success mb-3">{icon}</div>
        <Card.Title className="text-success">{title}</Card.Title>
      </Card.Body>
    </Card>
  </Col>
);

export default FeatureCard;
