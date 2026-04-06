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

  const isGenre = location.pathname.startsWith("/genre/");
  const isFormat = location.pathname.startsWith("/format/");
  const isState = location.pathname.startsWith("/state/") && !!slug;

  // ✅ hide sidebar ONLY when a state is selected
  const hideStateFilter = isState;

  useEffect(() => {
    setBooks([]);
    setLoading(true);
    loadBooks();
  }, [slug, page, location.pathname]);

const loadBooks = async () => {
  const params: any = { page, pageSize: 12 };

  if (isGenre && slug) params.categorySlug = slug;
  if (isFormat && slug) params.formatSlug = slug;
  if (isState && slug) params.stateSlug = slug;

  try {
    const res = await getBooks(params);

    // 🔒 GLOBAL DUPLICATE GUARD
    const uniqueBooks = Array.from(
      new Map(res.map((b: Book) => [b.id, b])).values()
    );

    setBooks(uniqueBooks);
  } finally {
    setLoading(false);
  }
};

const isAssemblyBooks = location.pathname.includes("assembly-books");
const isParliamentBooks = location.pathname.includes("constituency-books");

const formatSlug = (slug: string) =>
  slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, char => char.toUpperCase());

const getHeading = () => {
  if (isState && slug) {
    return `${formatSlug(slug)} District Books`;
  }

  if (isAssemblyBooks) {
    return "Assembly Books";
  }

  if (isParliamentBooks) {
    return "Constituency Books";
  }

  if (isGenre && slug) {
    return `${formatSlug(slug)} Books`;
  }

  if (isFormat && slug) {
    return `${formatSlug(slug)} Books`;
  }

  return "District Books";
};

  return (
    <>
      <InnerBanner />

      <section className="common-section popular-authors-section category-slider">
        <Container>
          <Row>
            {/* ✅ Show sidebar only if NOT state selected */}
            {!hideStateFilter && (
              <Col md={3}>
                <StatesFilter />
              </Col>
            )}

            <Col md={hideStateFilter ? 12 : 9}>
              <div className="main-title flex-wrap gap-3 pt-4">
                <h2>{getHeading()}</h2>
                <SearchBar />
              </div>

              {loading ? (
                <p>Loading books...</p>
              ) : (
                <Row className="gy-4">
                  {books.map(book => (
                    <Col xl={3} lg={4} md={6} sm={6} xs={12} key={book.id}>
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
