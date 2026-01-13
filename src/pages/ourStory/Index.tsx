// src/pages/Home/Index.tsx
import { Col, Container, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import LimcaRecord from "@images/limca_record.jpg"

const OutStory: React.FC = () => {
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
              <p>In a country as vast, diverse, and dynamic as India, reliable data is the backbone of informed governance, academic research, policy formulation, and democratic participation. From elections and representation to socio-economic planning, decisions of national importance depend on structured, verified, and accessible statistics. Indiastatpublications was established with a clear objective: to organize India’s complex data landscape into authoritative, research-ready publications that empower insight-driven decision-making.</p>
              <p>The origin of Indiastatpublications is deeply rooted in the recognition that while India produces enormous volumes of data through censuses, elections, surveys, and administrative records, much of this information remains scattered across reports, archives, and government releases. Researchers, journalists, policymakers, political analysts, and institutions often face challenges in accessing consolidated, district- and constituency-level data without significant effort and cross-verification.</p>              
              <p>Indiastatpublications emerged to bridge this gap. The organization focused on transforming fragmented public data into structured factbooks, atlases, and reference publications that present verified statistics in a standardized and easy-to-use format. Over time, this effort evolved into a comprehensive ecosystem of electoral, demographic, and administrative data products that serve as foundational references for India-focused research.</p>              
              <p>A defining characteristic of Indiastatpublications is its commitment to <strong>granularity and accuracy</strong>. Instead of limiting insights to state or national aggregates, the organization places strong emphasis on district-level, constituency-level, and local administrative data. This approach ensures that users can analyze trends, representation, and development indicators with precision.</p>              

              <h2>Election Atlas of India</h2>
              <p>One of the flagship contributions of Indiastatpublications is the Election Atlas of India, covering 642 districts of India as per the Census 2011. This publication offers a detailed spatial and statistical overview of India’s electoral landscape, enabling users to understand voting patterns, constituency boundaries, and administrative divisions at the district level.</p>
              <h4>The Election Atlas of India serves as a critical reference for:</h4>
              <ul>
                <li>Political researchers and analysts</li>
                <li>Media organizations covering elections</li>
                <li>Academic institutions studying democratic processes</li>
                <li>Policy professionals analyzing regional political trends</li>
              </ul>
              <p>By presenting electoral data in a consolidated and structured manner, the atlas helps decode the complexity of India’s democratic framework.</p>

              <h2>Parliamentary Constituency Factbook</h2>
              <p>Another landmark publication is the <strong>Parliamentary Constituency Factbook</strong>, which covers <strong>520 out of 543 parliamentary constituencies</strong>. This comprehensive resource compiles constituency-wise data into standardized factbooks, offering insights into demographic composition, electoral history, and socio-economic indicators.</p>
            
              <h4>The Constituency Factbook has become an indispensable tool for:</h4>

              <ul>
                <li>Political parties and strategists</li>
                <li>Election observers and journalists</li>
                <li>Scholars of political science and public policy</li>
                <li>Institutions conducting constituency-level analysis</li>
              </ul>

              <p>Its structured format enables comparative studies across constituencies while maintaining consistency and reliability.</p>

              <h2>Assembly Factbook</h2>
              <p>Recognizing the importance of state-level governance and representation, Indiastatpublications developed the Assembly Factbook, covering 620 districts across all Indian states. This publication focuses on legislative assembly constituencies, providing detailed statistical profiles that support state-level political and administrative research.</p>

              <h4>The Assembly Factbook allows users to:</h4>
              <ul>
                <li>Analyze state-specific political trends</li>
                <li>Study representation at the grassroots level</li>
                <li>Support legislative and policy research</li>
                <li>Understand regional variations within states</li>
              </ul>

              <h2>District Factbook</h2>
                <p>The District Factbook is a cornerstone of Indiastatpublications’ data offerings. Designed to provide a holistic view of India’s districts, this publication compiles demographic, economic, social, and administrative data into a single, structured resource.</p>

                <h4>District Factbooks are widely used by:</h4>
                <ul>
                  <li>Government departments</li>
                  <li>Development agencies</li>
                  <li>NGOs and policy think tanks</li>
                  <li>Academic researchers</li>
                </ul>
                <p>By focusing on districts as key administrative units, the publication supports localized planning and targeted interventions.</p>

                <h2>District Factpage</h2>
                <p>Complementing the detailed District Factbook, the District Factpage offers concise, snapshot-style information for quick reference. These factpages present key indicators in a compact format, making them ideal for users who require rapid insights without navigating extensive datasets.</p>

                <h4>District Factpages are particularly useful for:</h4>
                <ul>
                  <li>Journalists and media professionals</li>
                  <li>Quick policy briefs</li>
                  <li>Academic presentations</li>
                  <li>High-level comparative analysis</li>
                </ul>

                <h2>Reference Year Books</h2>
                <p>Indiastatpublications also produces Reference Year Books, which compile annual data across multiple sectors into authoritative volumes. These yearbooks serve as archival records and trend analysis tools, enabling users to track changes over time.</p>

                <h4>Reference Year Books are valued for:</h4>
                <ul>
                  <li>Historical comparisons</li>
                  <li>Longitudinal studies</li>
                  <li>Institutional libraries</li>
                  <li>Strategic research initiatives</li>
                </ul>
                <p>Together, these publications define the core identity of Indiastatpublications: a trusted curator of India’s most critical statistical and electoral data.</p>
            </Col>
          </Row>
        </Container>
      </section>

    </>
  );
};

export default OutStory;
