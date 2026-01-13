// src/pages/Home/Index.tsx
import { useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import Form from 'react-bootstrap/Form';
import { UserOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

import CardIcon1 from "@images/card-icons/img-1.png";
import CardIcon2 from "@images/card-icons/img-2.png";
import CardIcon3 from "@images/card-icons/img-3.png";
import CardIcon4 from "@images/card-icons/img-4.png";

import Product1 from "@images/1.jpg";
import Product2 from "@images/2.jpg";
import Product3 from "@images/3.jpg";
import { BiRupee } from "react-icons/bi";

const Checkout: React.FC = () => {

  const [paymentMethod, setPaymentMethod] = useState("card");
  
  return (
    <>
     <InnerBanner />

     <section className="common-section checkout-section">
        <Container>
          <div className="main-title flex-wrap gap-3">
            <h2>Checkout</h2>
          </div>
          <Row className="gy-4">
            <Col md={7}>
              <div className="allready-have-account">
                  <span className="icon"><UserOutlined /></span> <p className="text-muted">Already have an account?</p> <Link to="">Click here to login</Link>
              </div>

              <div className="checkout-info-section">
                <h4>Information</h4>

                <Form>
                  <Row className="gy-4 mb-4">
                    <Col md={6}>
                      <Form.Group controlId="FirstName">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control type="text" placeholder="First Name" autoFocus />
                      </Form.Group>                    
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="LastName">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control type="text" placeholder="Last Name" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="EmailId">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control type="email" placeholder="Email Address" />
                      </Form.Group>                    
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="MobileNumber">
                        <Form.Label>Mobile Number</Form.Label>
                        <Form.Control type="number" placeholder="Mobile Number" />
                      </Form.Group>
                    </Col>

                    <Col md={12}>
                     <Form.Group controlId="ChooseCountry">
                        <Form.Label>Choose Country</Form.Label>
                        <Form.Select aria-label="Choose Country">
                          <option>Choose Country</option>
                          <option value="India">India</option>
                          <option value="United State">United State</option>
                          <option value="Australia">Australia</option>
                          <option value="Canada">Canada</option>
                          <option value="France">France</option>
                          <option value="Italy">Italy</option>
                        </Form.Select>     
                      </Form.Group>              
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="Town/City">
                        <Form.Label>Town/City</Form.Label>
                        <Form.Control type="text" placeholder="Town/City" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="Street">
                        <Form.Label>Street</Form.Label>
                        <Form.Control type="text" placeholder="Street" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                     <Form.Group controlId="ChooseState">
                        <Form.Label>Choose State</Form.Label>
                        <Form.Select aria-label="Choose State">
                          <option>Choose State</option>
                          <option value="India">India</option>
                          <option value="United State">United State</option>
                          <option value="Australia">Australia</option>
                          <option value="Canada">Canada</option>
                          <option value="France">France</option>
                          <option value="Italy">Italy</option>
                        </Form.Select>     
                      </Form.Group>  
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="PostalCode">
                        <Form.Label>Postal Code</Form.Label>
                        <Form.Control type="text" placeholder="Postal Code" />
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group controlId="WriteNote">
                        <Form.Label>WriteNote</Form.Label>
                        <Form.Control as="textarea" rows={5} placeholder="Write Note..." />
                      </Form.Group>
                    </Col>
                  </Row>
                </Form>

                <h4>Choose Payment Option</h4>
                <div className="payment-options-section">
                  <Form className="form-payment">
                    <div className={`payment-item credit-card ${paymentMethod === "card" ? "active" : ""}`}>
                      <Form.Check
                        type="radio"
                        name="payment"
                        id="creditCard"
                        label="Credit Card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                      />
                      {/* <div className="payment-title">Credit Card</div> */}
                      {paymentMethod === "card" && (
                      <div className="payment-info">
                        <p className="mb-4">Make your payment directly into our bank account. Your order will not be shipped until the funds have cleared in our account.</p>
                        <Row className="gy-4">
                          <Col md={12}>
                            <Form.Group controlId="NameOnCard">
                              <Form.Label>Name on Card</Form.Label>
                              <Form.Control type="text" placeholder="Name on Card" />
                            </Form.Group>                          
                          </Col>
                          <Col md={12}>
                            <Form.Group className="credit-card" controlId="CardNumber">
                              <Form.Label>Card Number</Form.Label>
                              <div className="position-relative">
                                <Form.Control type="number" placeholder="Card Number" />
                                <div className="list-card">
                                  <img src={CardIcon1} alt="card" />
                                  <img src={CardIcon2} alt="card" />
                                  <img src={CardIcon3} alt="card" />
                                  <img src={CardIcon4} alt="card" />
                                </div>
                              </div>
                            </Form.Group>                          
                          </Col>
                          <Col md={6}>
                            <Form.Group controlId="ExpiryDate">
                              <Form.Label>Expiry Date</Form.Label>
                              <Form.Control type="date" placeholder="Expiry Date" />
                            </Form.Group>                          
                          </Col>
                          <Col md={6}>
                            <Form.Group controlId="CVV">
                              <Form.Label>CVV</Form.Label>
                              <Form.Control type="date" placeholder="CVV" />
                            </Form.Group>                          
                          </Col>
                          <Col md={12}>  
                            <Form.Check className="save-card" type="checkbox" id="SaveCard" label="Save Card Details" />                     
                          </Col>
                        </Row>
                      </div>
                       )}
                    </div>

                    <div className={`payment-item ${paymentMethod === "cod" ? "active" : ""}`}>
                      {/* <div className="payment-title">Cash On Delivery</div> */}
                      <Form.Check
                        type="radio"
                        name="payment"
                        id="cod"
                        label="Cash On Delivery"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                      />
                      {/* {paymentMethod === "cod" && (
                        <div className="payment-info">
                          <p>You can pay in cash when the order is delivered.</p>
                        </div>
                      )} */}
                    </div>

                    <div className={`payment-item ${paymentMethod === "ApplePay" ? "active" : ""}`}>
                      {/* <div className="payment-title">Apple Pay</div> */}
                      <Form.Check
                        type="radio"
                        name="payment"
                        id="ApplePay"
                        label="Apple Pay"
                        checked={paymentMethod === "ApplePay"}
                        onChange={() => setPaymentMethod("ApplePay")}
                      />
                      {/* {paymentMethod === "cod" && (
                        <div className="payment-info">
                          <p>You can pay in cash when the order is delivered.</p>
                        </div>
                      )} */}
                    </div>
                    <div className="w-100">                      
                      <Button className="w-100 py-3" variant="primary">Pay Now</Button>
                    </div>
                  </Form>
                </div>
              </div>
            </Col>
            <Col md={5}>
              <Card className="p-0 checkout-total">
                <Card.Header>Shopping Cart</Card.Header>
                <Card.Body>       
                  <div className="items-list">
                    <div className="single-item">
                        <Link to="" className="item-img">
                            <img src={Product1} alt="img-product" />
                        </Link>
                        <div className="content-box">
                            <div className="info">
                                <Link to="" className="item-name">V-neck cotton T-shirt</Link>
                                <p className="author-name"><strong>Author:</strong> Cosmic Era</p>
                            </div>
                            <div className="total-price"><span className="count">1</span>X<span className="price"><BiRupee />60.00</span></div>
                        </div>
                    </div>
                    <div className="single-item">
                        <Link to="" className="item-img">
                            <img src={Product2} alt="img-product" />
                        </Link>
                        <div className="content-box">
                            <div className="info">
                                <Link to="" className="item-name">Mobile Suit Gundam SEED</Link>
                                <p className="author-name"><strong>Author:</strong> Cosmic Era</p>
                            </div>
                            <div className="total-price"><span className="count">1</span>X<span className="price"><BiRupee />60.00</span></div>
                        </div>
                    </div>
                    <div className="single-item">
                        <Link to="" className="item-img">
                            <img src={Product3} alt="img-product" />
                        </Link>
                        <div className="content-box">
                            <div className="info">
                                <Link to="" className="item-name">HACK YOUR BRAIN</Link>
                                <p className="author-name"><strong>Author:</strong> Cosmic Era</p>
                            </div>
                            <div className="total-price"><span className="count">1</span>X<span className="price"><BiRupee />60.00</span></div>
                        </div>
                    </div>
                  </div>

                  {/* <div className="discount-code">
                      <Form.Control type="text" placeholder="Add voucher discount" />
                      <Button>Apply Code</Button>
                  </div> */}

                  <div className="subtotal d-flex justify-content-between">
                    <h5>Shipping</h5>
                    <div className="subtotal-price">Free</div>
                  </div>

                  <div className="subtotal d-flex justify-content-between">
                    <h5>Subtotal</h5>
                    <div className="subtotal-price"><BiRupee />158.00</div>
                  </div>

                  <div className="discount d-flex justify-content-between">
                    <h5>Discount</h5>
                    <div className="discount-price"><BiRupee />18.00</div>
                  </div>

                  <div className="estimated-total d-flex justify-content-between pb-0">
                    <h5>Estimated Total</h5>
                    <div className="estimated-price"><BiRupee />140.00</div>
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
