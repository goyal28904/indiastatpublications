import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { getPageBySlug } from "../../api/cmsService";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import DOMPurify from "dompurify";

interface CmsPageProps {
  slug: string;
}

interface CmsPageData {
  title: string;
  content: string;
  banner_Image?: string;
  figure_Image?: string;
}

const CmsPage: React.FC<CmsPageProps> = ({ slug }) => {
  const [page, setPage] = useState<CmsPageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  setLoading(true);

  getPageBySlug(slug)
    .then(res => {
      const data = res.data;

      setPage({
        title: data.title ?? data.pageTitle,
        content: data.content ?? data.pageContent,
        banner_Image: data.banner_Image ?? data.bannerImage,
        figure_Image: data.figure_Image ?? data.figureImage
      });
    })
    .finally(() => setLoading(false));
}, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!page) return <p>Page not found</p>;

  return (
    <div>      
      {page.banner_Image && (
        <section className="hero-section">
            <Container>
                <Row className="justify-content-between align-items-center gy-4">
                    <Col md={6}>
                        <div className="hero-content">
                            <h1>Your Next Read Awaits</h1>
                            <p>Explore the minds behind the world’s most loved books.</p>
                        </div>
                    </Col>
                    <Col lg={5} md={6}>
                        <div className="banner-img">
                            <img className="img-fluid" src={page.banner_Image.replace('page','')} alt={page.title} />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
      )}      

      <section className="common-section about-section">
        <Container>
          <Row>
            <Col md={12}>
                {page.figure_Image && (           
                    <figure className="about-img">
                        <img src={page.figure_Image.replace('page','')} alt="" />
                    </figure>
                )} 
                <div
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(page.content),
                  }}
                />
            </Col>
          </Row>
        </Container>
      </section>  
    </div>
  );
};

export default CmsPage;