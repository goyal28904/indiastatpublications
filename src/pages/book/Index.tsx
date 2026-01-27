import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import ListPagination from "../../components/pagination/Index";
import SearchBar from "../../components/search/Index";
import StatesFilter from "../../components/statesSidebar/Index";
import BookCard from "../../components/cards/BookCard";
import { getBooks } from "../../api/bookService";
import { useParams, useLocation } from "react-router-dom";

export interface Book {
  id: number;
  title: string;
  slug: string;
  author: string;
  price: number;
  salePrice: number;
  coverImage: string;
  rating: number;
}

const Books: React.FC = () => {
  const { slug } = useParams();
  const location = useLocation();

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [page] = useState(1);

  const menuType = location.pathname.startsWith("/genre")
    ? "genre"
    : location.pathname.startsWith("/format")
    ? "format"
    : "state";

  useEffect(() => {
    loadBooks();
  }, [slug, page]);

  const loadBooks = async () => {
    setLoading(true);

    const params: any = {
      page,
      pageSize: 12
    };

    if (menuType === "genre") params.categorySlug = slug;
    if (menuType === "format") params.formatSlug = slug;
    if (menuType === "state") params.stateSlug = slug;

    try {
      const res = await getBooks(params);

      // ✅ THIS IS THE FIX
      setBooks(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <InnerBanner />

      <section className="common-section popular-authors-section category-slider">
        <Container>
          <Row>
            <Col md={3}>
              <StatesFilter />
            </Col>

            <Col md={9}>
              <div className="main-title flex-wrap gap-3 pt-4">
                <h2>District Books</h2>
                <SearchBar />
              </div>

              {loading ? (
                <p>Loading books...</p>
              ) : (
                <Row className="gy-4">
                  {books.map(book => (
                    <Col md={3} sm={4} xs={6} key={book.id}>
                      <BookCard book={book} />
                    </Col>
                  ))}
                </Row>
              )}
            </Col>
          </Row>

          <Row>
            <Col md={12} className="mt-4">
              <ListPagination />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Books;