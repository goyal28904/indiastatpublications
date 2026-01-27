import { Button, Col, Container, Form, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import { useState } from "react";

import { submitAcademicPartner } from "../../api/academicPartnerservice";
import type { AcademicPartnerDto } from "../../api/academicPartnerservice";

const AcademicPartnerships: React.FC = () => {
  const [formData, setFormData] = useState<AcademicPartnerDto>({
      fullName: "",
      email: "",
      organisation: "",
      designation: "",
      mobileNo: "",
      address: "",
      query: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      const { id, value } = e.target;
      setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);

      try {
        const res = await submitAcademicPartner(formData);
        setMessage(res.data.message || "Submitted successfully");

        setFormData({
          fullName: "",
          email: "",
          organisation: "",
          designation: "",
          mobileNo: "",
          address: "",
          query: "",
        });
      } catch (error: any) {
        setMessage(
          error.response?.data?.message || "Submission failed"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
     <InnerBanner />

     <section className="common-section contact-form-section">
        <Container>
          <Row>
            <Col md={7}>
             <Form onSubmit={handleSubmit}>
                <div className="contact-form-heading">
                  <h2>Academic Partnerships</h2>
                  <p>Looking to collaborate academically? Share your details and our team will get in touch.</p>
                </div>

                <Row className="gy-4">
                  {[
                    { id: "fullName", label: "Full Name" },
                    { id: "email", label: "Email", type: "email" },
                    { id: "organisation", label: "Organisation" },
                    { id: "designation", label: "Designation" },
                    { id: "mobileNo", label: "Mobile No" },
                    { id: "address", label: "Address" },
                  ].map(f => (
                    <Col md={6} key={f.id}>
                      <Form.Group controlId={f.id}>
                        <Form.Label>{f.label}</Form.Label>
                        <Form.Control
                          type={f.type || "text"}
                          value={(formData as any)[f.id]}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                  ))}

                  <Col md={12}>
                    <Form.Group controlId="query">
                      <Form.Label>Query</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        value={formData.query}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <div className="text-center mt-3">
                  <Button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Now"}
                  </Button>
                </div>

                {message && (
                  <p className="text-center mt-3">{message}</p>
                )}
              </Form>
            </Col>
            <Col md={5}>
            <div className="office-addresses">
              <div className="single-address">
                <h5>Delhi Office</h5>
                <h6>Datanet India Pvt. Ltd.</h6>
                <address>D-100, First Floor, Okhla Industrial Area, Phase-I, New Delhi-110020</address>
                <div className="phone-no">Ph.: 011- 43580781-82-83-84</div>
                <div className="phone-no">Mobile: 09310831223</div>
                <div className="email-address">Email: support[AT]indiastatpublications.com</div>
              </div>

              <div className="single-address">
                <h5>Mumbai Office</h5>
                <h6>Datanet India Pvt. Ltd.</h6>
                <address>Sterling House, 7th Floor, 5/7, Sorabji Santuk Lane Opp. Dr. Cowasji Hormasji Lane Dhobi Talao</address>
                <p>Mumbai 400002 (India)</p>
              </div>
            </div>
            </Col>
            <Col md={12}>
              <div className="google-map">
                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14197.739893798365!2d75.70225625!3d27.1740625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1767764385846!5m2!1sen!2sin" loading="lazy"></iframe>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AcademicPartnerships;
