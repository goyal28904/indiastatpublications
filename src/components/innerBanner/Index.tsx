// src/components/Header.tsx
import React from "react";
import { Col, Container, Row } from "react-bootstrap";

import InnerBanner from "@images/inner-banner.png";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cards';

const HeroSection: React.FC = () => {

  return (
    <>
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
                            <img className="img-fluid" src={InnerBanner} alt="" />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    </>

  );
};

export default HeroSection;
