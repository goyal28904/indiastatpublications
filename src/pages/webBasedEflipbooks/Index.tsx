// src/pages/Home/Index.tsx
import { Col, Container, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
// import StatesFilter from "../../components/statesSidebar/Index";

import ItemCard from "../../components/cards/Card1";
import ItemCard1_1 from "../../components/cards/Card1-1";
import ItemCard1_2 from "../../components/cards/Card1-2";
import ItemCard1_3 from "../../components/cards/Card1-3";
import ItemCard1_4 from "../../components/cards/Card1-4";

import ElectrolBookBg from "@images/electoral-books-bg.jpg";
import ConstituencyFactbook from "@images/constituency-factbook.png";
import AssemblyFactbook from "@images/assembly-factbook.png";


import { Swiper, SwiperSlide } from "swiper/react";
import {Autoplay, Navigation, Pagination } from "swiper/modules";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// import SearchBar from "../../components/search/Index";
import { Link } from "react-router-dom";

const WebBasedEflipbook: React.FC = () => {
  return (
    <>
     <InnerBanner />

     <section className="common-section popular-authors-section category-slider">
        <Container>
          <Row>
            {/* <Col md={3}>
              <StatesFilter />
            </Col> */}
              <Col md={12}>
                <div className="main-title flex-wrap gap-3 pt-4">
                  <h2>Web-Based eFlipbook</h2>
                  {/* <SearchBar /> */}
                </div>
                <Row className="gy-4">
                  <Col md={12}>
                    {/* <div className="item-full-card" style={{ backgroundImage: `url(${ElectrolBookBg})` }}> */}
                    <div className="item-full-card bg-color-1">
                        <Row className="gy-4 align-items-center justify-content-between">
                          <Col md={5} className="order-md-2">
                            <figure className="item-img">                          
                                <img src={ConstituencyFactbook} alt="" />
                            </figure>
                          </Col>
                          <Col md={6} className="order-md-1">
                            <div className="item-content">
                              <Link className="card-title" to="/constituency-books">Constituency Factbook</Link>
                              <p>We denounce with righteous indignation and dislike men who are so beguiled and demoralized.We denounce with righteous indignation and dislike men who are so beguiled and demoralized.</p>
                              <Link to="/constituency-books" className="btn btn-primary rounded d-inline-block">Explore More</Link>
                            </div>
                          </Col>
                        </Row>
                    </div>   
                  </Col>  
                  <Col md={12}>
                    <div className="item-full-card" style={{ backgroundImage: `url(${ElectrolBookBg})` }}>
                    {/* <div className="item-full-card bg-color-1"> */}
                        <Row className="gy-4 align-items-center justify-content-between">
                          <Col md={5}>
                            <figure className="item-img">                          
                                <img src={AssemblyFactbook} alt="" />
                            </figure>
                          </Col>
                          <Col md={6}>
                            <div className="item-content">
                              <Link className="card-title" to="/assembly-books">Assembly Factbook</Link>
                              <p>We denounce with righteous indignation and dislike men who are so beguiled and demoralized.We denounce with righteous indignation and dislike men who are so beguiled and demoralized.</p>
                              <Link to="/assembly-books" className="btn btn-primary rounded d-inline-block">Explore More</Link>
                            </div>
                          </Col>
                        </Row>
                    </div>   
                  </Col>
                  <Col md={12}>
                    {/* <div className="item-full-card" style={{ backgroundImage: `url(${ElectrolBookBg})` }}> */}
                    <div className="item-full-card bg-color-1">
                        <Row className="gy-4 align-items-center justify-content-between">
                          <Col md={5} className="order-md-2">
                            <figure className="item-img">                          
                                <img src={ConstituencyFactbook} alt="" />
                            </figure>
                          </Col>
                          <Col md={6} className="order-md-1">
                            <div className="item-content">
                              <Link className="card-title" to="/district-books">District Factbook</Link>
                              <p>We denounce with righteous indignation and dislike men who are so beguiled and demoralized.We denounce with righteous indignation and dislike men who are so beguiled and demoralized.</p>
                              <Link to="/district-books" className="btn btn-primary rounded d-inline-block">Explore More</Link>
                            </div>
                          </Col>
                        </Row>
                    </div>   
                  </Col>                 
                </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="common-section popular-authors-section category-slider bg-gray">
        <Container>
          <div className="main-title">
            <h2>More to Explore Books</h2>
          </div>
          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            navigation={true}
            pagination={{
                clickable: true,
            }} 
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            loop={true} 
            breakpoints={{
              0: {
                slidesPerView: 1.2,
                spaceBetween: 10,
              },
              480: {
                slidesPerView: 2.2,
                spaceBetween: 10,
              },
              575: {
                slidesPerView: 2.6,
                spaceBetween: 10,
              },
              767: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              991: {
                slidesPerView: 3.6,
                spaceBetween: 30,
              },
              1199: {
                slidesPerView: 4,
                spaceBetween: 50,
              }
            }}
            modules={[Autoplay, Navigation, Pagination]}
            className="mySwiper" >
            <SwiperSlide>
              <ItemCard />
            </SwiperSlide>
            <SwiperSlide>
              <ItemCard1_1 />
            </SwiperSlide>
            <SwiperSlide>
              <ItemCard1_2 />
            </SwiperSlide>
            <SwiperSlide>
              <ItemCard1_3 />
            </SwiperSlide>
            <SwiperSlide>
              <ItemCard1_4 />
            </SwiperSlide>
          </Swiper>
        </Container>
      </section>

    </>
  );
};

export default WebBasedEflipbook;
