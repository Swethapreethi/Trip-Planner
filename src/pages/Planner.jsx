import { useState } from "react";
import { Container, Card, Form } from "react-bootstrap";
import NavigationBar from "../Components/NavigationBar";
import Footer from "../Components/Footer";

const Planner = () => {
  const [days, setDays] = useState(1);
  const [persons, setPersons] = useState(1);

  const total = days * persons * 3000;

  return (
    <>
    <NavigationBar/>
    <Container className="py-5 d-flex justify-content-center">
      <Card className="shadow-sm p-4" style={{ maxWidth: "400px" }}>
        <h3 className="text-success text-center mb-4">
          Trip Planner
        </h3>

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Days</Form.Label>
            <Form.Control
              type="number"
              min="1"
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Persons</Form.Label>
            <Form.Control
              type="number"
              min="1"
              value={persons}
              onChange={(e) => setPersons(e.target.value)}
            />
          </Form.Group>
        </Form>

        <h5 className="text-center text-success mt-3">
          Estimated Budget: ₹{total}
        </h5>
      </Card>
    </Container>
    <Footer/>
    </>
    
  );
};

export default Planner;
