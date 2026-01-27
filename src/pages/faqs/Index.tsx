import { useEffect, useState } from "react";
import { Accordion, Container } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import { FaqService, type FaqDto } from "../../api/faqService";

const Faqs: React.FC = () => {
    const [faqs, setFaqs] = useState<FaqDto[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      loadFaqs();
    }, []);

    const loadFaqs = async () => {
      try {
        const data = await FaqService.getFaqs();
        setFaqs(data);
      } catch (error) {
        console.error("Error loading FAQs", error);
      } finally {
        setLoading(false);
      }
    };

  return (
    <>
     <InnerBanner />

     <section className="common-section about-section">
        <Container>
          <div className="main-title">
            <h2>Frequently Asked Questions</h2>
          </div>

          {loading && <p>Loading FAQs...</p>}

          {!loading && faqs.length === 0 && (
            <p className="text-center">No FAQs available</p>
          )}

          {!loading && faqs.length > 0 && (
            <Accordion className="faqs-accordions" defaultActiveKey="0">
              {faqs.map((faq, index) => (
                <Accordion.Item
                  eventKey={index.toString()}
                  key={faq.id}
                >
                  <Accordion.Header>
                    {faq.question}
                  </Accordion.Header>
                  <Accordion.Body>
                    {faq.answer}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          )}
        </Container>
      </section>

    </>
  );
};

export default Faqs;
