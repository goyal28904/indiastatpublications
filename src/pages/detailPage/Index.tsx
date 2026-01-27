import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { Accordion, Button, Col, Container, Row } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { BsCart4 } from "react-icons/bs";
import { BiRupee } from "react-icons/bi";

import InnerBanner from "../../components/innerBanner/Index";
import ItemSlider from "../../components/itemSlider/Index";
import ItemCard from "../../components/cards/Card1";

import type { FaqDto } from "../../api/faqService";
import { HomeService } from "../../api/homeService";
import {
  getBookDetail,
  getSimilarBooks,  
  type BookDetailDto,
  type BookImageDto,
  type BookListDto,
} from "../../api/bookDetailService";

import { addToCartApi } from "../../api/cartService";
import { addGuestCart } from "../../api/guestCartService";

import "swiper/css";
import "swiper/css/navigation";

  const DetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const [book, setBook] = useState<BookDetailDto | null>(null);
  const [similarBooks, setSimilarBooks] = useState<BookListDto[]>([]);
  const [faqs, setFaqs] = useState<FaqDto[]>([]);
  const [selectedType, setSelectedType] = useState<string>("");
  const [loading, setLoading] = useState(true);

  /* ==========================
     LOAD DATA
  ========================== */
  useEffect(() => {
    if (!slug) return;

    const loadData = async () => {
      try {
        const [bookRes, similarRes] = await Promise.all([
          getBookDetail(slug),
          getSimilarBooks(slug),
          HomeService.getFaqs().then(setFaqs)
        ]);

        setBook(bookRes.data);
        setSimilarBooks(similarRes.data);

        // Default select first book type
        if (bookRes.data.prices.length > 0) {
          setSelectedType(bookRes.data.prices[0].bookType);
        }
      } catch (error) {
        console.error("Error loading book detail", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [slug]);

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (!book) return <div className="text-center py-5">Book not found</div>;

  const selectedPrice = book.prices.find(
    (p) => p.bookType === selectedType
  );

  const getCoverImage = (images: BookImageDto[]) =>
  images.find(img => img.isCover)?.imageUrl || images[0]?.imageUrl || "";

  const handleAddToCart = async () => {
    if (!book || !selectedPrice) return;

    const isLoggedIn = !!localStorage.getItem("token");

    try {
      if (isLoggedIn) {
        // ✅ Logged-in user
        await addToCartApi(book.id);
      } else {
        // ✅ Guest user
        addGuestCart({
          book_id: book.id,
          title: book.title,
          coverImage: getCoverImage(book.images), // ✅ FIX
          price: selectedPrice.salePrice ?? selectedPrice.price,
        });
      }
    } catch (error) {
      console.error("Add to cart failed", error);
    }
  };

  /* ==========================
     UI
  ========================== */
  return (
    <>
      <InnerBanner />

      {/* ================= BOOK DETAIL ================= */}
      <section className="common-section">
        <Container>
          <Row className="gy-4">
            <Col md={5}>
              <ItemSlider />
            </Col>

            <Col md={7}>
              <div className="item-details">
                <h3>{book.title}</h3>

                {/* Book Type */}
                <Form className="mb-3">
                  {book.prices.map((p) => (
                    <Form.Check
                      key={p.bookType}
                      inline
                      type="radio"
                      name="BookType"
                      label={p.bookType}
                      checked={selectedType === p.bookType}
                      onChange={() => setSelectedType(p.bookType)}
                    />
                  ))}
                </Form>

                <div className="author">Author: {book.author}</div>

                {/* Price */}
                <div className="item-price">
                  <BiRupee />
                  {selectedPrice?.salePrice ?? selectedPrice?.price}
                  {selectedPrice?.salePrice && (
                    <span className="discounted-price">
                      <BiRupee />
                      {selectedPrice.price}
                    </span>
                  )}
                </div>

                <p>{book.description}</p>

                <ul className="book-buttons d-inline-flex flex-wrap gap-3">
                  <li>
                    <Button onClick={handleAddToCart}>
                      Add to Cart <BsCart4 />
                    </Button>
                  </li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= SIMILAR BOOKS ================= */}
      <section className="common-section category-slider">
        <Container>
          <div className="main-title">
            <h2>Similar Books</h2>
          </div>

          <Swiper
            slidesPerView={1}
            spaceBetween={10}
            navigation
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop
            breakpoints={{
              0: { slidesPerView: 1.6 },
              575: { slidesPerView: 2.6 },
              767: { slidesPerView: 3 },
              991: { slidesPerView: 3.6 },
              1199: { slidesPerView: 4 },
            }}
            modules={[Autoplay, Navigation]}
          >
            {similarBooks.map((b) => (
              <SwiperSlide key={b.id}>
                <ItemCard/>
              </SwiperSlide>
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

export default DetailPage;