import { Card, Col } from "react-bootstrap";

const DestinationCard = ({ title, img }) => (
  <Col md={4}>
    <Card className="shadow-sm h-100">
      <Card.Img src={img} style={{ height: "230px", objectFit: "cover" }} />
      <Card.Body>
        <Card.Title className="text-success">{title}</Card.Title>
      </Card.Body>
    </Card>
  </Col>
);

export default DestinationCard;
