// src/pages/Checkout/Index.tsx
import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row, Form } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import { UserOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { BiRupee } from "react-icons/bi";

import apiClient from "../../api/apiClient";
import { getCartApi } from "../../api/cartService";
import { getGuestCart } from "../../api/guestCartService";

import CardIcon1 from "@images/card-icons/img-1.png";
import CardIcon2 from "@images/card-icons/img-2.png";
import CardIcon3 from "@images/card-icons/img-3.png";
import CardIcon4 from "@images/card-icons/img-4.png";

interface CartItem {
  id?: number;
  book_id: number;
  title: string;
  coverImage: string;
  price: number;
  quantity: number;
}

const Checkout: React.FC = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const navigate = useNavigate();

  const isLoggedIn = !!localStorage.getItem("token");

  // -----------------------------
  // LOAD CART
  // -----------------------------
  const loadCart = async () => {
    try {
      if (isLoggedIn) {
        const res = await getCartApi();
        setCartItems(res.data || []);
      } else {
        setCartItems(getGuestCart());
      }
    } catch (err) {
      console.error("Failed to load cart", err);
      setCartItems([]);
    }
  };

  useEffect(() => {
    loadCart();
    const onLogin = () => loadCart();
    window.addEventListener("userLoggedIn", onLogin);
    return () => window.removeEventListener("userLoggedIn", onLogin);
  }, [isLoggedIn]);

  // -----------------------------
  // TOTALS
  // -----------------------------
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = 0;
  const total = subtotal - discount;

  // -----------------------------
  // CHECKOUT
  // -----------------------------
  const handleCheckout = async () => {
    if (!cartItems.length) {
      alert("Cart is empty");
      return;
    }

    if (!isLoggedIn) {
      window.dispatchEvent(new Event("openLoginModal"));
      return;
    }

    try {
      const payload = {
        user_id: Number(localStorage.getItem("user_id")),
        total_amount: total,
        items: cartItems.map(i => ({
          book_id: i.book_id,
          quantity: i.quantity,
          price: i.price,
        })),
      };

      const res = await apiClient.post("/checkouts", payload);
      navigate(`/order-success/${res.data.order_id}`);
    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    }
  };

  return (
    <>
      <InnerBanner />

      <section className="common-section checkout-section">
        <Container>
          <div className="main-title flex-wrap gap-3">
            <h2>Checkout</h2>
          </div>

          <Row className="gy-4">
            {/* LEFT SIDE */}
            <Col md={7}>
              {!isLoggedIn && (
                <div className="allready-have-account">
                  <span className="icon"><UserOutlined /></span>
                  <p className="text-muted">Already have an account?</p>
                  <button
                    type="button"
                    className="btn btn-link p-0"
                    onClick={() =>
                      window.dispatchEvent(new Event("openLoginModal"))
                    }
                  >
                    Click here to login
                  </button>
                </div>
              )}

              <div className="checkout-info-section">
                <h4>Information</h4>

                <Form>
                  <Row className="gy-4 mb-4">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>First Name</Form.Label>
                        <Form.Control placeholder="First Name" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control placeholder="Last Name" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control type="email" placeholder="Email Address" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Mobile Number</Form.Label>
                        <Form.Control placeholder="Mobile Number" />
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group>
                        <Form.Label>Choose Country</Form.Label>
                        <Form.Select>
                          <option>Choose Country</option>
                          <option>India</option>
                          <option>United States</option>
                          <option>Australia</option>
                          <option>Canada</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Town / City</Form.Label>
                        <Form.Control placeholder="City" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Street</Form.Label>
                        <Form.Control placeholder="Street" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>State</Form.Label>
                        <Form.Control placeholder="State" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Postal Code</Form.Label>
                        <Form.Control placeholder="Postal Code" />
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group>
                        <Form.Label>Write Note</Form.Label>
                        <Form.Control as="textarea" rows={4} placeholder="Write Note..." />
                      </Form.Group>
                    </Col>
                  </Row>
                </Form>

                <h4>Choose Payment Option</h4>
                <div className="payment-options-section">
                    <Form className="form-payment">
                        {/* CARD */}
                        <div className={`payment-item credit-card ${paymentMethod === "card" ? "active" : ""}`}>
                          <Form.Check
                            type="radio"
                            name="payment"
                            label="Credit Card"
                            checked={paymentMethod === "card"}
                            onChange={() => setPaymentMethod("card")}
                          />

                          {paymentMethod === "card" && (
                            <div className="payment-info">
                              <Row className="gy-3">
                                <Col md={12}>
                                  <Form.Label>Name on Card</Form.Label>
                                  <Form.Control placeholder="Name on Card" />
                                </Col>
                                <Col md={12}>
                                  <Form.Label>Card Number</Form.Label>
                                  <div className="position-relative">
                                    <Form.Control placeholder="Card Number" />
                                    <div className="list-card">
                                      <img src={CardIcon1} />
                                      <img src={CardIcon2} />
                                      <img src={CardIcon3} />
                                      <img src={CardIcon4} />
                                    </div>
                                  </div>
                                </Col>
                                <Col md={6}>
                                  <Form.Label>Expiry Date</Form.Label>
                                  <Form.Control type="date" />
                                </Col>
                                <Col md={6}>
                                  <Form.Label>CVV</Form.Label>
                                  <Form.Control placeholder="CVV" />
                                </Col>
                              </Row>
                            </div>
                          )}
                        </div>

                        {/* COD */}
                        <div className={`payment-item ${paymentMethod === "cod" ? "active" : ""}`}>
                          <Form.Check
                            type="radio"
                            name="payment"
                            label="Cash On Delivery"
                            checked={paymentMethod === "cod"}
                            onChange={() => setPaymentMethod("cod")}
                          />
                        </div>

                        {/* APPLE PAY */}
                        <div className={`payment-item ${paymentMethod === "apple" ? "active" : ""}`}>
                          <Form.Check
                            type="radio"
                            name="payment"
                            label="Apple Pay"
                            checked={paymentMethod === "apple"}
                            onChange={() => setPaymentMethod("apple")}
                          />
                        </div>

                        <div className="w-100">                      
                            <Button className="w-100 py-3" variant="primary" onClick={handleCheckout}>Pay Now</Button>
                        </div>                  
                      </Form>
                </div>                
              </div>
            </Col>

            {/* RIGHT SIDE */}
            <Col md={5}>
              <Card className="p-0 checkout-total">
                <Card.Header>Shopping Cart</Card.Header>
                <Card.Body>
                  <div className="items-list">
                    {cartItems.map(item => (
                      <div key={item.book_id} className="single-item">
                        <Link to={`/books/${item.book_id}`} className="item-img">
                          <img src={item.coverImage} alt={item.title} />
                        </Link>
                        <div className="content-box">
                          <div className="info">
                            <Link className="item-name" to={`/books/${item.book_id}`}>
                              {item.title}
                            </Link>
                            <p className="author-name">
                              <strong>Author:</strong> —
                            </p>
                          </div>
                          <div className="total-price">
                            <span className="count">{item.quantity}</span> X
                            <span className="price">
                              <BiRupee />{item.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="subtotal d-flex justify-content-between">
                    <h5>Shipping</h5>
                    <span>Free</span>
                  </div>

                  <div className="subtotal d-flex justify-content-between">
                    <h5>Subtotal</h5>
                    <span><BiRupee />{subtotal.toFixed(2)}</span>
                  </div>

                  <div className="discount d-flex justify-content-between">
                    <h5>Discount</h5>
                    <span><BiRupee />{discount.toFixed(2)}</span>
                  </div>

                  <div className="estimated-total d-flex justify-content-between">
                    <h5>Estimated Total</h5>
                    <span><BiRupee />{total.toFixed(2)}</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Checkout;