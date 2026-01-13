// src/pages/Home/Index.tsx
import { Col, Container, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import LimcaRecord from "@images/limca_record.jpg"

const MilestonesAchievement: React.FC = () => {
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
              <p>The journey of Indiastatpublications is marked by steady growth and meaningful impact.</p>

              <h2>Key Milestones</h2>
              <ul>
                <li>Launch of foundational statistical publications</li>
                <li>Development of district- and constituency-level factbooks</li>
                <li>Expansion into electoral atlases and reference yearbooks</li>
                <li>Adoption by academic and policy institutions</li>
                <li>Establishment of standardized data validation processes</li>
              </ul>

              <h2>Achievements</h2>
              <ul>
                <li>Compilation of data across hundreds of districts and constituencies</li>
                <li>Recognition as a credible secondary data source</li>
                <li>Long-term usage by researchers and analysts</li>
                <li>Contribution to election-related research and reporting</li>
              </ul>
              <p>These achievements reflect the organization’s commitment to quality and relevance.</p>
            </Col>
          </Row>
        </Container>
      </section>

    </>
  );
};

export default MilestonesAchievement;
