import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner } from "react-bootstrap";
import { motion } from "framer-motion";
import { fetchDestinations } from "../data/destination";
import NavigationBar from "../Components/NavigationBar";
import Footer from "../Components/Footer";

const Destinations = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDestinations().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  return (
    <>
    <NavigationBar/>
    <Container className="py-5">
      <h2 className="text-center text-success fw-bold mb-5">
        Popular Destinations
      </h2>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" variant="success" />
        </div>
      ) : (
        <Row className="g-4">
          {data.map((item) => (
            <Col md={4} key={item.id}>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Card className="shadow-sm h-100">
                  <Card.Img
                    src={item.image}
                    style={{ height: "220px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title className="text-success">
                      {item.name}
                    </Card.Title>
                    <Card.Text>{item.location}</Card.Text>
                    <Card.Text className="fw-bold">
                      ₹{item.price} / day
                    </Card.Text>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      )}
    </Container>
    <Footer/>
    </>
  );
};

export default Destinations;
