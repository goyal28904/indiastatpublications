// src/components/Header.tsx
import React from "react";
import { Link } from "react-router-dom";
import { Button, Col, Container, Form, Row } from "react-bootstrap";


import FooterLogo from "@images/footer-logo.svg";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";



const HeroSection: React.FC = () => {

  return (
    <>
        <footer className="footer-section">
            <Container>
                <Row className="justify-content-between gy-4">
                    <Col md={5}>
                        <div className="footer-logo">
                            <img src={FooterLogo} alt="" />
                        </div>

                        <div className="newsletter-section">
                            <p>SIGN UP FOR FREE</p>
                            <div className="newsletter">
                                <Form.Control type="text" placeholder="Your Email" className="" />
                                <Button className="btn-white">subscribe</Button>
                            </div>
                        </div>

                        <ul className="social-icons">
                            <li><Link to=""><FaFacebookF /></Link></li>
                            <li><Link to=""><FaXTwitter /></Link></li>
                            <li><Link to=""><FaInstagram /></Link></li>
                        </ul>
                    </Col>
                    <Col lg={5} md={7}>
                        <Row>
                            <Col>
                                <div className="footer-menus">
                                    <h5>Company</h5>
                                    <ul>
                                        <li><Link to="/about-us">About Us</Link></li>
                                        <li><Link to="">Careers</Link></li>
                                        <li><Link to="">Partnerships</Link></li>
                                        <li><Link to="/contact-us">Contact</Link></li>
                                    </ul>
                                </div>
                            </Col>
                            <Col>                            
                                <div className="footer-menus">
                                    <h5>Legal</h5>
                                    <ul>
                                        <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                                        <li><Link to="/terms-and-conditions">Terms of Use</Link></li>
                                        <li><Link to="/cookies-policy">Cookies Policy</Link></li>
                                    </ul>
                                </div>
                            </Col>
                        </Row>                        
                    </Col>
                </Row>
                <div className="copyright">
                    <Row className="gy-3">
                        <Col md={12}>
                            <p>&copy; 2026 Indiastatpublications All Rights Reserved</p>
                        </Col>
                        {/* <Col md={6}>
                            <p>&copy; 2025 Indiastatpublications All Rights Reserved</p>
                        </Col>
                        <Col md={6} className="text-center text-md-end">
                            <ul>
                                <li><Link to="">Terms & Conditions</Link></li>
                                <li><Link to="">Copyright Notice</Link></li>
                                <li><Link to="">Privacy Policy</Link></li>
                            </ul>
                        </Col> */}
                    </Row>
                </div>
            </Container>
        </footer>
    </>

  );
};

export default HeroSection;
