import { Container, Form, Button } from "react-bootstrap";
import NavigationBar from "../Components/NavigationBar";
import Footer from "../Components/Footer";

const Contact = () => (
    <>
    <NavigationBar/>
  <Container className="py-5" style={{ maxWidth: "500px" }}>
    <h2 className="text-success fw-bold text-center mb-4">
      Contact Us
    </h2>

    <Form>
      <Form.Group className="mb-3">
        <Form.Label>Name</Form.Label>
        <Form.Control type="text" placeholder="Enter name" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Message</Form.Label>
        <Form.Control as="textarea" rows={3} />
      </Form.Group>

      <Button variant="success" className="w-100">
        Send Message
      </Button>
    </Form>
  </Container>
  <Footer/>
    </>
);

export default Contact;
