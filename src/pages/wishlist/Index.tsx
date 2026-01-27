import React, { useEffect, useState } from "react";
import { Col, Container, Row, Spinner } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import Card1 from "../../components/cards/Card1";
import ListPagination from "../../components/pagination/Index";
import { getWishlistApi } from "../../api/wishlistService";

interface WishlistItem {
  id: number;          // wishlist ID
  bookId: number;
  title: string;
  coverImage: string;
  price: number;
}

const WishList: React.FC = () => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch wishlist from API
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await getWishlistApi();
        setWishlist(res.data || []);
      } catch (err) {
        console.error("Failed to fetch wishlist:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (wishlist.length === 0) {
    return (
      <>
        <InnerBanner />
        <Container className="py-5 text-center">
          <h3>Your wishlist is empty</h3>
        </Container>
      </>
    );
  }

  return (
    <>
      <InnerBanner />

      <section className="common-section popular-authors-section category-slider">
        <Container>
          <div className="main-title pb-4">
            <h2>Wishlist</h2>
          </div>
          <Row className="gy-4">
            {wishlist.map((item) => (
              <Col md={3} sm={4} xs={6} key={item.id}>
                <Card1
                  book={{
                    id: item.bookId,
                    title: item.title,
                    slug: "", // Add slug if available
                    author: "", // Add author if available
                    price: item.price,
                    salePrice: item.price,
                    coverImage: item.coverImage,
                    rating: 0, // Replace with real rating if available
                    wishlistId: item.id,
                  }}
                />
              </Col>
            ))}
          </Row>

          <Row>
            <Col md={12} className="mt-4 mt-md-0">
              <ListPagination />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default WishList;