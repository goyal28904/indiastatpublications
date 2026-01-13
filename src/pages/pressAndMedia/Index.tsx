// src/pages/Home/Index.tsx
import { Col, Container, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import LimcaRecord from "@images/limca_record.jpg"

const PressAndMedia: React.FC = () => {
  return (
    <>
     <InnerBanner />

     <section className="common-section about-section">
        <Container>
          <Row>
            <Col md={12}>
            <figure className="about-img">
              <img src={LimcaRecord} alt="" />
            </figure>
              <p>Indiastatpublications has been referenced and acknowledged across academic, research, and professional platforms.</p>

              <h2>Media Presence</h2>
              <ul>
                <li>Cited in election analysis and policy research</li>
                <li>Referenced in academic publications</li>
                <li>Used as a data source by media organizations</li>
              </ul>

              <h2>Thought Leadership</h2>
              <h4>Through its publications, Indiastatpublications contributes to:</h4>

              <ul>
                <li>Informed electoral discourse</li>
                <li>Data-driven journalism</li>
                <li>Research transparency</li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

    </>
  );
};

export default PressAndMedia;
