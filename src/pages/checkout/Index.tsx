// src/pages/Checkout/Index.tsx
import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row, Form } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import { UserOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { BiRupee } from "react-icons/bi";
import { useForm } from "react-hook-form";

import apiClient from "../../api/apiClient";
import { getCartApi } from "../../api/cartService";
import { getGuestCart } from "../../api/guestCartService";

import CardIcon1 from "@images/card-icons/img-1.png";
import CardIcon2 from "@images/card-icons/img-2.png";
import CardIcon3 from "@images/card-icons/img-3.png";
import CardIcon4 from "@images/card-icons/img-4.png";

interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  country: string;
  city: string;
  street: string;
  state: string;
  postalCode: string;
  note?: string;
}

interface Country {
  countryId: number;
  countryName: string;
  countryCodeAlpha2: string;
  phoneCountryCode: string;
}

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
  const [countries, setCountries] = useState<Country[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );
  const [resumeCheckout, setResumeCheckout] = useState(false);
  const [processing, setProcessing] = useState(false); // ✅ NEW
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>();

  const loadCountries = async () => {
    try {
      const res = await apiClient.get("/countries");
      setCountries(res.data || []);
    } catch (err) {
      console.error("Failed to load countries", err);
    }
  };
  // -----------------------------
  // LOAD CART
  // -----------------------------
  const mergeCartItems = (items: CartItem[]) => {
    const map = new Map<number, CartItem>();

    items.forEach(item => {
      if (map.has(item.book_id)) {
        map.get(item.book_id)!.quantity += item.quantity;
      } else {
        map.set(item.book_id, { ...item });
      }
    });

    return Array.from(map.values());
  };

  const loadCart = async () => {
    try {
      if (isLoggedIn) {
        const res = await getCartApi();
        setCartItems(mergeCartItems(res.data || []));
      } else {
        setCartItems(mergeCartItems(getGuestCart()));
      }
    } catch (err) {
      console.error("Failed to load cart", err);
      setCartItems([]);
    }
  };

  /* ===============================
     INITIAL LOAD + LOGIN LISTENER
    =============================== */
  useEffect(() => {
    loadCountries();
    loadCart();

    const onLogin = () => {
      setIsLoggedIn(true);
      loadCart();
    };

    window.addEventListener("userLoggedIn", onLogin);
    return () => window.removeEventListener("userLoggedIn", onLogin);
  }, []);

  /* ===============================
     PREVENT DUPLICATE CHECKOUT
  =============================== */
  useEffect(() => {
    const lastOrderId = sessionStorage.getItem("last_order_id");
    if (lastOrderId) {
      navigate(`/order-success/${lastOrderId}`);
    }
  }, []);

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
  const handleCheckout = async (formData?: CheckoutFormData) => {
    if (processing) return; 

    if (!cartItems.length) {
      alert("Cart is empty");
      return;
    }

    if (!isLoggedIn) {
      setResumeCheckout(true); // ✅ remember intent
      window.dispatchEvent(new Event("openLoginModal"));
      return;
    }

    try {
      setProcessing(true);

      const payload = {
        total_amount: total,
        payment_method: paymentMethod,

        customer: {
          first_name: formData?.firstName,
          last_name: formData?.lastName,
          email: formData?.email,
          mobile: formData?.mobile,
        },

        address: {
          country_id: formData?.country,
          city: formData?.city,
          street: formData?.street,
          state: formData?.state,
          postal_code: formData?.postalCode,
          note: formData?.note,
        },

        items: cartItems.map(i => ({
          book_id: i.book_id,
          quantity: i.quantity,
          price: i.price,
        })),
      };

      const res = await apiClient.post("/checkouts", payload);

      const orderId = res.data.order_id;

      /* ===============================
         CLEAR CART (IMPORTANT)
         =============================== */
      if (!isLoggedIn) {        
        localStorage.removeItem("guest_cart");
      }

      /* ===============================
         ANTI-DUPLICATE GUARD
         =============================== */
      sessionStorage.setItem("last_order_id", orderId.toString());

      navigate(`/order-success/${orderId}`);
    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    } finally {
      setProcessing(false);
    }
  };

  /* ===============================
     AUTO-RESUME AFTER LOGIN
     =============================== */
  useEffect(() => {
  if (isLoggedIn && resumeCheckout) {
    setResumeCheckout(false);
    handleCheckout();
  }
}, [isLoggedIn, resumeCheckout]);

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

                <Form onSubmit={handleSubmit(handleCheckout)}>
                  <Row className="gy-4 mb-4">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>First Name</Form.Label>
                        <Form.Control
                            placeholder="First Name"
                            {...register("firstName", {
                              required: "First name is required",
                              minLength: { value: 2, message: "Minimum 2 characters" }
                            })}
                            isInvalid={!!errors.firstName}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.firstName?.message}
                          </Form.Control.Feedback>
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
                        <Form.Control
                              type="email"
                              placeholder="Email Address"
                              {...register("email", {
                                required: "Email is required",
                                pattern: {
                                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                  message: "Invalid email address"
                                }
                              })}
                              isInvalid={!!errors.email}
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.email?.message}
                            </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Mobile Number</Form.Label>
                        <Form.Control
                              placeholder="Mobile Number"
                              {...register("mobile", {
                                required: "Mobile number is required",
                                pattern: {
                                  value: /^[6-9]\d{9}$/,
                                  message: "Enter valid 10-digit mobile number"
                                }
                              })}
                              isInvalid={!!errors.mobile}
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.mobile?.message}
                            </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group>
                        <Form.Label>Choose Country</Form.Label>
                        <Form.Select
                            {...register("country", { required: "Country is required" })}
                            isInvalid={!!errors.country}
                          >
                            <option value="">Choose Country</option>
                            {countries.map(country => (
                              <option key={country.countryId} value={country.countryId}>
                                {country.countryName}
                              </option>
                            ))}
                          </Form.Select>
                        <Form.Control.Feedback type="invalid">
                          {errors.country?.message}
                        </Form.Control.Feedback>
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

                <h4>Choose Payment Option</h4>
                <div className="payment-options-section">                   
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
                            <Button
                              type="submit"
                              className="w-100 py-3 mt-3"
                              disabled={processing}
                            >
                              {processing ? "Processing..." : "Pay Now"}
                            </Button>
                        </div>                                        
                </div>   
                </Form>             
              </div>
            </Col>

            {/* RIGHT SIDE */}
            <Col md={5}>
              <Card className="p-0 checkout-total">
                <Card.Header>Shopping Cart</Card.Header>
                <Card.Body>
                  <div className="items-list">
                    {cartItems.map(item => (
                      <div key={`${item.book_id}-${item.quantity}`} className="single-item">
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