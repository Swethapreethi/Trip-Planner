import { Container } from "react-bootstrap";
import { Mail, Phone } from "lucide-react";

const Contact = () => (
  <section className="bg-success text-white py-5">
    <Container className="text-center">
      <h2 className="fw-bold">Get in Touch</h2>
      <p className="text-light mt-2">
        We would love to help plan your journey
      </p>
      <div className="d-flex flex-column flex-md-row justify-content-center gap-4 mt-4">
        <div className="d-flex align-items-center gap-2">
          <Mail /> support@naturetravel.com
        </div>
        <div className="d-flex align-items-center gap-2">
          <Phone /> +91 98765 43210
        </div>
      </div>
    </Container>
  </section>
);

export default Contact;
