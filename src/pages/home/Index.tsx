// src/pages/Home/Index.tsx
import { Accordion, Col, Container, Row } from "react-bootstrap";
import HeroSection from "../../components/HeroSlider/Index";

import ItemCard from "../../components/cards/Card1";
import ItemCard1_1 from "../../components/cards/Card1-1";
import ItemCard1_2 from "../../components/cards/Card1-2";
import ItemCard1_3 from "../../components/cards/Card1-3";
import ItemCard1_4 from "../../components/cards/Card1-4";


import ItemCard2 from "../../components/cards/Card2";


import ItemCard3 from "../../components/cards/Card3";
import ItemCard3_1 from "../../components/cards/Card3-1";
import ItemCard3_2 from "../../components/cards/Card3-2";
import ItemCard3_3 from "../../components/cards/Card3-3";
// import ItemCard3_4 from "../../components/cards/Card3-4";


import ItemCard4 from "../../components/cards/Card4";


import { Swiper, SwiperSlide } from "swiper/react";
import {Autoplay, Navigation, Pagination } from "swiper/modules";

// import NonFiction from "@images/non-fiction.svg";
// import Fiction from "@images/fiction.svg";
// import History from "@images/history.svg";
// import Poetry from "@images/poetry.svg";
// import Astronaut from "@images/astronaut.svg";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Home: React.FC = () => {
  return (
    <>
     <HeroSection />

     {/* <section className="common-section category-slider">
        <Container>
        <div className="main-title">
          <h2>Browse Genres</h2>
        </div>
          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            navigation={true}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            loop={true} 
            breakpoints={{
              0: {
                slidesPerView: 1.6,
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
                spaceBetween: 10,
              },
              991: {
                slidesPerView: 4,
                spaceBetween: 15,
              },
              1199: {
                slidesPerView: 5,
                spaceBetween: 20,
              }
            }}
            modules={[Autoplay, Navigation]} 
            className="mySwiper" >
            <SwiperSlide>
              <div className="genres-card">
                <div className="genres-icon">
                  <img src={NonFiction} alt="Non Fiction" />
                </div>
                <div className="genres-content">
                  <h5>Non Fiction</h5>
                  <p>302 Items</p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="genres-card">
                <div className="genres-icon">
                  <img src={Fiction} alt="Fiction" />
                </div>
                <div className="genres-content">
                  <h5>Fiction</h5>
                  <p>115 Items</p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="genres-card">
                <div className="genres-icon">
                  <img src={History} alt="History" />
                </div>
                <div className="genres-content">
                  <h5>History</h5>
                  <p>552 Items</p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="genres-card">
                <div className="genres-icon">
                  <img src={Poetry} alt="Poetry" />
                </div>
                <div className="genres-content">
                  <h5>Poetry</h5>
                  <p>1000 Items</p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="genres-card">
                <div className="genres-icon">
                  <img src={NonFiction} alt="Non Fiction" />
                </div>
                <div className="genres-content">
                  <h5>Non Fiction</h5>
                  <p>302 Items</p>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="genres-card">
                <div className="genres-icon">
                  <img src={Astronaut} alt="Astronaut" />
                </div>
                <div className="genres-content">
                  <h5>Astronaut</h5>
                  <p>140 Items</p>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </Container>
     </section> */}

     <section className="common-section popular-authors-section category-slider">
        <Container>
          {/* <div className="item-card">
            <div className="item-img">
              <img src={Slide1} alt="" />
              <Button className="favourite-icon">
                <HeartOutlined />
              </Button>
            </div>
            <div className="item-content">
              <ul className="total-rating">
                <li><StarFilled /></li>
                <li><StarFilled /></li>
                <li><StarFilled /></li>
                <li><StarFilled /></li>
                <li><StarFilled /></li>
              </ul>
              <h4>Redemption’s Echo</h4>
              <h6>Cosmic Era</h6>
            </div>
          </div> */}
          <div className="main-title">
            <h2>Popular Authors</h2>
          </div>
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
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
                slidesPerView: 1.3,
                spaceBetween: 20,
              },
              480: {
                slidesPerView: 2.2,
                spaceBetween: 20,
              },
              575: {
                slidesPerView: 2.6,
                spaceBetween: 20,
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

      <section className="common-section category-slider bg-gray">
        <Container>
          <div className="main-title">
            <h2>Pick For You</h2>
          </div>
          <Row className="gy-4">
            <Col lg={6}>
              <ItemCard2 />
            </Col>
            <Col lg={6}>
              <Row className="gy-4">
                <Col sm={6}>
                  <ItemCard3 />
                </Col>
                <Col sm={6}>
                  <ItemCard3_1 />
                </Col>
                <Col sm={6}>
                  <ItemCard3_2 />
                </Col>
                <Col sm={6}>
                  <ItemCard3_3 />
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="common-section category-slider">
        <Container>
          <div className="main-title">
            <h2>Free E-Book</h2>
          </div>
          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            navigation={true}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            loop={true} 
            breakpoints={{
              0: {
                slidesPerView: 1.6,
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
                spaceBetween: 20,
              },
              991: {
                slidesPerView: 3.6,
                spaceBetween: 20,
              },
              1199: {
                slidesPerView: 4,
                spaceBetween: 30,
              }
            }}
            modules={[Autoplay, Navigation]} 
            className="mySwiper" >
            <SwiperSlide>
              <ItemCard4 />
            </SwiperSlide>
            <SwiperSlide>
              <ItemCard4 />
            </SwiperSlide>
            <SwiperSlide>
              <ItemCard4 />
            </SwiperSlide>
            <SwiperSlide>
              <ItemCard4 />
            </SwiperSlide>
            <SwiperSlide>
              <ItemCard4 />
            </SwiperSlide>
          </Swiper>
        </Container>
      </section>

      <section className="common-section category-slider">
        <Container>
          <div className="main-title">
            <h2>Frequently Asked Questions</h2>
          </div>
          <Accordion className="faqs-accordions" defaultActiveKey="0">
            <Accordion.Item eventKey="0">
              <Accordion.Header>How long does a web design project take?</Accordion.Header>
              <Accordion.Body>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat. Duis aute irure dolor in
                reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                culpa qui officia deserunt mollit anim id est laborum.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>What factors affect the cost of web design?</Accordion.Header>
              <Accordion.Body>
                Several factors can impact the cost of a web design project. These include the complexity of the site, 
                number of pages, custom features (like animations, e-commerce, or integrations), the level of visual 
                design required, SEO setup, content creation etc.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
              <Accordion.Header>Do you provide ongoing support?</Accordion.Header>
              <Accordion.Body>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat. Duis aute irure dolor in
                reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                culpa qui officia deserunt mollit anim id est laborum.
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="3">
              <Accordion.Header>What is your web design process?</Accordion.Header>
              <Accordion.Body>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                aliquip ex ea commodo consequat. Duis aute irure dolor in
                reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                culpa qui officia deserunt mollit anim id est laborum.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
      </section>
    </>
  );
};

export default Home;
