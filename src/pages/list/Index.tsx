// src/pages/Home/Index.tsx
import { Col, Container, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import StatesFilter from "../../components/statesSidebar/Index";
import ListPagination from "../../components/pagination/Index";

import ItemCard from "../../components/cards/Card1";
import ItemCard1_1 from "../../components/cards/Card1-1";
import ItemCard1_2 from "../../components/cards/Card1-2";
import ItemCard1_3 from "../../components/cards/Card1-3";
import ItemCard1_4 from "../../components/cards/Card1-4";


import { Swiper, SwiperSlide } from "swiper/react";
import {Autoplay, Navigation, Pagination } from "swiper/modules";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import SearchBar from "../../components/search/Index";

const ProductsList: React.FC = () => {
  console.log('--This is list page');
  return (
    <>
     <InnerBanner />

     <section className="common-section popular-authors-section category-slider">
        <Container>
          <Row>
            <Col md={3}>
              <StatesFilter />
            </Col>
              <Col md={9} className="pb-4">
                <div className="main-title flex-wrap gap-3 pt-4">
                  <h2>Electoral Books</h2>
                  <SearchBar />
                </div>
                <Row className="gy-4">
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_1 />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_2 />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_3 />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_1 />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_4 />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_2 />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_4 />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_2 />
                  </Col>
                  <Col md={3} sm={4} xs={6}>
                    <ItemCard1_1 />
                  </Col>
                </Row>
                <Row>
                  <Col md={12} className="mt-4 mt-md-0">
                      <ListPagination />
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

export default ProductsList;
