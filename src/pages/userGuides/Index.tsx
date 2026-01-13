// src/pages/Home/Index.tsx
import { Col, Container, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import LimcaRecord from "@images/limca_record.jpg"

const UserGuides: React.FC = () => {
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
              <p>Indiastatpublications.com is owned by Datanet India Pvt. Ltd. which was established as an IT-enabled private limited company in February 2000 to render its services in the socio-economic information domain.
                  As its core activity, Datanet collects, collates and compiles in ready to use socio-economic statistical data about India, its various sectors, regions, states and districts to make it available online.
              </p>

              <p>Datanet’s foundation is laid on ethical values and strives for excellence through incessant research and development. It believes in understanding the needs and demands of its members and provides them quality information.</p>

              <p>Datanet India's flagship web site Indiastat.com which was launched as single site in 2000, is now a cluster of 57 associate sites, out of which 19 are sector-specific, 6 are regional and 30 web sites are state-specific web sites.</p>
              <p>Indiastatpublications.com is owned by Datanet India Pvt. Ltd. which was established as an IT-enabled private limited company in February 2000 to render its services in the socio-economic information domain.
                  As its core activity, Datanet collects, collates and compiles in ready to use socio-economic statistical data about India, its various sectors, regions, states and districts to make it available online.
              </p>

              <p>Datanet’s foundation is laid on ethical values and strives for excellence through incessant research and development. It believes in understanding the needs and demands of its members and provides them quality information.</p>

              <p>Datanet India's flagship web site Indiastat.com which was launched as single site in 2000, is now a cluster of 57 associate sites, out of which 19 are sector-specific, 6 are regional and 30 web sites are state-specific web sites.</p>
            

              <p>Datanet’s foundation is laid on ethical values and strives for excellence through incessant research and development. It believes in understanding the needs and demands of its members and provides them quality information.</p>

              <p>Datanet India's flagship web site Indiastat.com which was launched as single site in 2000, is now a cluster of 57 associate sites, out of which 19 are sector-specific, 6 are regional and 30 web sites are state-specific web sites.</p>
              <p>Indiastatpublications.com is owned by Datanet India Pvt. Ltd. which was established as an IT-enabled private limited company in February 2000 to render its services in the socio-economic information domain.
                  As its core activity, Datanet collects, collates and compiles in ready to use socio-economic statistical data about India, its various sectors, regions, states and districts to make it available online.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

    </>
  );
};

export default UserGuides;
