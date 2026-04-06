import React, { useEffect, useState } from "react";
import { Accordion, Col, Container, Row } from "react-bootstrap";
import HeroSection from "../../components/HeroSlider/Index";
import BookCard from "../../components/cards/BookCard";
import { Swiper } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { HomeService } from "../../api/homeService";
import type { Book } from "../../api/bookService";
import type { FaqDto } from "../../api/faqService";

const Home: React.FC = () => {
  const [popularAuthors, setPopularAuthors] = useState<Book[]>([]);
  const [recommended, setRecommended] = useState<Book[]>([]);
  const [freeBooks, setFreeBooks] = useState<Book[]>([]);
  const [faqs, setFaqs] = useState<FaqDto[]>([]);

  const handleCartUpdate = () => {
    // later you can refresh cart count / header
    console.log("Cart updated");
  };

  useEffect(() => {
    HomeService.getPopularAuthors().then(setPopularAuthors);
    HomeService.getRecommendedBooks().then(setRecommended);
    HomeService.getFreeBooks().then(setFreeBooks);
    HomeService.getFaqs().then(setFaqs);
  }, []);

  return (
    <>
      <HeroSection />

      {/* ================= POPULAR AUTHORS ================= */}
      <section className="common-section popular-authors-section category-slider">
        <Container>
          <div className="main-title">
            <h2>Popular Authors</h2>
          </div>

          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            navigation
            autoplay={{ delay: 2500 }}
            loop
            breakpoints={{
              0: { slidesPerView: 1.6 },
              480: { slidesPerView: 2.2 },
              767: { slidesPerView: 3 },
              1199: { slidesPerView: 4 },
            }}
            modules={[Autoplay, Navigation]}
          >
            {popularAuthors.map(book => (
              <Col lg={4} md={6} key={book.id}>
                <BookCard book={book} onAddToCart={handleCartUpdate} />
              </Col>
            ))}
          </Swiper>
        </Container>
      </section>

      {/* ================= PICK FOR YOU ================= */}
      <section className="common-section category-slider bg-gray">
        <Container>
          <div className="main-title">
            <h2>Pick For You</h2>
          </div>

          <Row className="gy-4">
            {recommended.map(book => (
              <Col lg={4} md={6} key={book.id}>
                <BookCard book={book} onAddToCart={handleCartUpdate} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ================= FREE E-BOOK ================= */}
      <section className="common-section category-slider">
        <Container>
          <div className="main-title">
            <h2>Free E-Book</h2>
          </div>

          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            navigation
            autoplay={{ delay: 2500 }}
            loop
            breakpoints={{
              0: { slidesPerView: 1.6 },
              480: { slidesPerView: 2.2 },
              767: { slidesPerView: 3 },
              1199: { slidesPerView: 4 },
            }}
            modules={[Autoplay, Navigation]}
          >
            {freeBooks.map(book => (
              <Col lg={4} md={6} key={book.id}>
                <BookCard book={book} onAddToCart={handleCartUpdate} />
              </Col>
            ))}
          </Swiper>
        </Container>
      </section>

      {/* ================= FAQ ================= */}
      <section className="common-section category-slider">
        <Container>
          <div className="main-title">
            <h2>Frequently Asked Questions</h2>
          </div>

          <Accordion defaultActiveKey="0" className="faqs-accordions">
            {faqs.map((faq, index) => (
              <Accordion.Item eventKey={index.toString()} key={faq.id}>
                <Accordion.Header>{faq.question}</Accordion.Header>
                <Accordion.Body>{faq.answer}</Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Container>
      </section>
    </>
  );
};

export default Home;
