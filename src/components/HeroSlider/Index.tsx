// src/components/Header.tsx
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Pagination, Autoplay } from "swiper/modules";

import Slide1 from "@images/11.jpg";
import Slide2 from "@images/12.jpg";
import Slide3 from "@images/13.jpg";
import Slide4 from "@images/14.jpg";
import Slide5 from "@images/15.jpg";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cards';
import SearchBar from "../search/Index";

const HeroSection: React.FC = () => {

  return (
    <>
        <section className="hero-section">
            <Container>
                <Row className="justify-content-between align-items-center gy-4">
                    <Col lg={5} md={7} className="order-md-2 overflow-hidden">
                        <Swiper 
                        // pagination={true} 
                        pagination={{
                            clickable: true,
                        }} 
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        slidesPerView={1} 
                        loop={true} 
                        effect={'cards'} 
                        grabCursor={true} 
                        modules={[Autoplay, EffectCards, Pagination]} 
                        className="mySwiper">
                            <SwiperSlide>
                                <div className="slide-img">
                                    <img src={Slide1} alt="" />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="slide-img">
                                    <img src={Slide2} alt="" />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="slide-img">
                                    <img src={Slide3} alt="" />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="slide-img">
                                    <img src={Slide4} alt="" />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="slide-img">
                                    <img src={Slide5} alt="" />
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </Col>
                    <Col lg={6} md={5} className="order-md-1">
                        <div className="hero-content">
                            <h1>Your Digital Reading Space</h1>
                            <p>Minimal, modern, and made for book lovers</p>
                            <SearchBar />
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    </>

  );
};

export default HeroSection;
