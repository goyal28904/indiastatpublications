// src/pages/Home/Index.tsx
import { Container } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";

const TermsAndConditions: React.FC = () => {
  return (
    <>
     <InnerBanner />

     <section className="common-section about-section">
        <Container>
          <h4>Terms and Conditions</h4>
          <p>The mission of Indiastatpublications is to enable evidence-based understanding of India through structured, reliable, and accessible data. The organization is committed to transforming public data into meaningful knowledge resources that support research, governance, and democratic engagement.</p>
              
          <h4>Key mission pillars include:</h4>
          <ul>
            <li>Ensuring data accuracy and source authenticity</li>
            <li>Promoting transparency and informed discourse</li>
            <li>Supporting academic and policy research</li>
            <li>Enhancing access to constituency- and district-level statistics</li>
          </ul>

          <p>Indiastatpublications envisions becoming India’s most trusted and comprehensive statistical publishing platform, recognized nationally and internationally for its depth, accuracy, and reliability.</p>

          <h4>The long-term vision includes:</h4>
          <ul>
            <li>Expanding digital access to data publications</li>
            <li>Strengthening electoral and governance research</li>
            <li>Supporting data-driven policymaking</li>
            <li>Preserving India’s statistical history for future generations</li>
          </ul>
        </Container>
      </section>

    </>
  );
};

export default TermsAndConditions;
