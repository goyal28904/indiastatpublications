import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getCategoryBySlug } from "../../api/categoryService";
import ElectrolBookBg from "@images/electoral-books-bg.jpg";

interface CategoryProps {
  categoryurl: string;
}

export interface SubCategory {
  id: number;
  name: string;
  slug: string;
  category_Description: string | null;
  category_Image: string | null;
  slugType: string | null;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  category_Description: string | null;
  category_Image: string | null;
  banner_Image: string | null;
  subCategories: SubCategory[];
}

const CategoryPage: React.FC<CategoryProps> = ({ categoryurl }) => {
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getCategoryBySlug(categoryurl)
      .then((res) => setCategory(res.data))
      .catch(() => setCategory(null))
      .finally(() => setLoading(false));
  }, [categoryurl]);

  if (loading) {
    return (
      <section className="py-5 text-center">
        <p>Loading category...</p>
      </section>
    );
  }

  if (!category) {
    return (
      <section className="py-5 text-center">
        <p>Page not found</p>
      </section>
    );
  }

  return (
    <>
      {/* Banner Section */}
      {category.banner_Image && (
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
                  <img
                    className="img-fluid"
                    src={category.banner_Image}
                    alt={category.name}
                  />
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      )}

      {/* Category Listing */}
      <section className="common-section popular-authors-section category-slider">
        <Container>
          <Row>
            <Col md={12}>
              <div className="main-title flex-wrap gap-3 pt-4">
                <h2>{category.name}</h2>
              </div>

              <Row className="gy-4">
                {category.subCategories?.map((sub, index) => (
                  <Col md={12} key={sub.id}>
                    <div
                      className={`item-full-card ${
                        index % 2 !== 0 ? "bg-color-1" : ""
                      }`}
                      style={
                        index % 2 === 0
                          ? { backgroundImage: `url(${ElectrolBookBg})` }
                          : undefined
                      }
                    >
                      <Row className="gy-4 align-items-center justify-content-between">
                        <Col
                          md={5}
                          className={index % 2 !== 0 ? "order-md-2" : ""}
                        >
                          <figure className="item-img">
                            <img
                              src={
                                sub.category_Image ??
                                "/images/placeholder.png"
                              }
                              alt={sub.name}
                            />
                          </figure>
                        </Col>

                        <Col
                          md={6}
                          className={index % 2 !== 0 ? "order-md-1" : ""}
                        >
                          <div className="item-content">
                            <Link className="card-title" to={`/${sub.slugType}/${sub.slug}`}>
                              {sub.name}
                            </Link>
                            <p>{sub.category_Description}</p>
                            <Link
                              to={
                                sub.slugType
                                  ? `/${sub.slugType}/${sub.slug}`
                                  : `/${sub.slug}`
                              }
                              className="btn btn-primary rounded d-inline-block">
                              Explore More
                            </Link>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default CategoryPage;
