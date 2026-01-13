// src/pages/Home/Index.tsx
import { Accordion, Container } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";

const Faqs: React.FC = () => {
  return (
    <>
     <InnerBanner />

     <section className="common-section about-section">
        <Container>
          <div className="main-title">
            <h2>Frequently Asked Questions</h2>
          </div>

          <Accordion className="faqs-accordions" defaultActiveKey="0">
            <Accordion.Item eventKey="0">
              <Accordion.Header>What is the primary focus of Indiastatpublications?</Accordion.Header>
              <Accordion.Body>
                Indiastatpublications focuses on compiling and publishing structured statistical, electoral, and administrative data related to India.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>Are the publications suitable for academic research?</Accordion.Header>
              <Accordion.Body>
                Yes, the publications are widely used in academic and policy research with proper citation.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
              <Accordion.Header>What geographical coverage is available?</Accordion.Header>
              <Accordion.Body>
                Coverage includes districts, parliamentary constituencies, and assembly constituencies across India.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="3">
              <Accordion.Header>Are historical datasets included?</Accordion.Header>
              <Accordion.Body>
                Yes, many publications support historical and trend-based analysis.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="4">
              <Accordion.Header>How can institutions access these resources?</Accordion.Header>
              <Accordion.Body>
                Access options vary by publication and are detailed within each resource offering.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="5">
              <Accordion.Header>How do I register on the platform?</Accordion.Header>
              <Accordion.Body>
                Students can register using their institutional email address. After email verification, access is granted based on assigned roles.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
      </section>

    </>
  );
};

export default Faqs;
