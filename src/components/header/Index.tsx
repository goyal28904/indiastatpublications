// src/components/Header.tsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Col, Container, Nav, Navbar, NavDropdown, Offcanvas, Row } from "react-bootstrap";
import { HeartOutlined } from "@ant-design/icons";
import Logo from "@images/logo.svg"
import UserImg from "@images/avatar.jpg"
import { BsCart4 } from "react-icons/bs";
import LoginPage from "../../pages/login/Index";

const Header: React.FC = () => {

    // For Mobile Menu
    const [showMenu, setShowMenu] = useState(false);
    const handleCloseMenu = () => setShowMenu(false);
    const handleOpenMenu = () => setShowMenu(true);    

  // Sticky Header
  const [isSticky, setIsSticky] = useState(false);
  useEffect(() => {
    const scrollHandler = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener("scroll", scrollHandler);

    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

//   const [open, setOpen] = useState(false);


// Login Modal
    
const [showLogin, setShowLogin] = useState(false);
const handleShowLogin = () => setShowLogin(true);
const handleCloseLogin = () => setShowLogin(false);

  return (
    <>
        <header className={`header-section ${isSticky ? "sticky" : ""}`}> 
            <Container>
                <Navbar className="flex-wrap justify-content-between ">
                    <div className="header-left">
                        <Button className="toggle-menu d-block d-lg-none" variant="primary" onClick={handleOpenMenu}>
                            <svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M281.6 128C281.6 134.79 278.903 141.301 274.102 146.102C269.301 150.903 262.79 153.6 256 153.6H102.4C95.6106 153.6 89.0992 150.903 84.2982 146.102C79.4973 141.301 76.8002 134.79 76.8002 128C76.8002 121.211 79.4973 114.699 84.2982 109.898C89.0992 105.097 95.6106 102.4 102.4 102.4H256C262.79 102.4 269.301 105.097 274.102 109.898C278.903 114.699 281.6 121.211 281.6 128ZM435.2 384C435.2 390.79 432.503 397.301 427.702 402.102C422.901 406.903 416.39 409.6 409.6 409.6H102.4C95.6106 409.6 89.0992 406.903 84.2982 402.102C79.4973 397.301 76.8002 390.79 76.8002 384C76.8002 377.211 79.4973 370.699 84.2982 365.898C89.0992 361.097 95.6106 358.4 102.4 358.4H409.6C416.39 358.4 422.901 361.097 427.702 365.898C432.503 370.699 435.2 377.211 435.2 384ZM435.2 256C435.2 262.79 432.503 269.301 427.702 274.102C422.901 278.903 416.39 281.6 409.6 281.6H102.4C95.6106 281.6 89.0992 278.903 84.2982 274.102C79.4973 269.301 76.8002 262.79 76.8002 256C76.8002 249.211 79.4973 242.699 84.2982 237.898C89.0992 233.097 95.6106 230.4 102.4 230.4H409.6C416.39 230.4 422.901 233.097 427.702 237.898C432.503 242.699 435.2 249.211 435.2 256Z" fill="currentColor"/>
                            </svg>
                        </Button>
                        <Navbar.Brand as={Link} to="/">
                           <img src={Logo} alt="" />
                        </Navbar.Brand>
                    </div>
                    <div className="header-right">
                        <Offcanvas show={showMenu} onHide={handleCloseMenu} responsive="lg" className="mobile-menus">
                            <Offcanvas.Header closeButton>
                            <Offcanvas.Title>
                                <img src={Logo} alt="" />
                            </Offcanvas.Title>
                            </Offcanvas.Header>
                            <Offcanvas.Body>
                                <Nav className="me-auto">
                                    <Nav.Link className="active" as={Link} to="/">Home</Nav.Link>
                                    {/* <Nav.Link as={Link} to="">About Us</Nav.Link> */}

                                    <NavDropdown title="About Us" id="AboutUs">
                                        <NavDropdown.Item as={Link} to="/our-story">Our Story</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="mission-vision">Mission & Vision</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="milestones-and-achievement">Milestones and Achievement</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="press-and-media">Press & Media</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="certifications-accreditations">Certifications & Accreditations</NavDropdown.Item>
                                    </NavDropdown>
                                    
                                    <NavDropdown className="mega-dropdown" title="Books" id="mega-menu">
                                        <div className="mega-menu">
                                            <Container>
                                                <Row>
                                                    <Col md={4} lg={4}>
                                                        <div className="megamenu-list two-lines pb-0">
                                                            <h4>By Genre</h4>
                                                            <ul>
                                                                <li><NavDropdown.Item as={Link} to="/socio-economic">Socio-economic</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/electoral-books">Electoral</NavDropdown.Item></li>
                                                            </ul>
                                                        </div>
                                                    </Col>
                                                    <Col md={8}>
                                                        <div className="megamenu-list four-lines pb-0">
                                                            <h4>By Format</h4>
                                                            <ul>
                                                                <li><NavDropdown.Item as={Link} to="/print-books">Print Books</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/e-flipbooks">eFlipbook</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/web-based-eflipbooks">Web-Based eFlipbook</NavDropdown.Item></li>
                                                            </ul>
                                                        </div>
                                                    </Col>
                                                    <Col lg={12}>
                                                        <div className="megamenu-list six-lines">
                                                            <h4>By States</h4>
                                                            <ul>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Andhra Pradesh</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Arunachal Pradesh</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Assam</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Bihar</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Chhattisgarh</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Goa</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Gujarat</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Haryana</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Himachal Pradesh</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Jharkhand</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Karnataka</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Kerala</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Madhya Pradesh</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Maharashtra</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Manipur</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Meghalaya</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Mizoram</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Nagaland</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Odisha</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Punjab</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Rajasthan</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Sikkim</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Tamil Nadu</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Telangana</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Tripura</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Uttar Pradesh</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">Uttarakhand</NavDropdown.Item></li>
                                                                <li><NavDropdown.Item as={Link} to="/andhra-pradesh">West Bengal</NavDropdown.Item></li>
                                                            </ul>
                                                        </div>
                                                    </Col>
                                                </Row>
                                            </Container>
                                        </div>
                                    </NavDropdown>

                                    <NavDropdown title="For Institutions" id="ForInstitutions">
                                        <NavDropdown.Item as={Link} to="/bulk-orders">Bulk Orders</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/library-licensing">Library Licensing</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="academic-partnerships">Academic Partnerships</NavDropdown.Item>
                                    </NavDropdown>

                                    <NavDropdown title="Resources" id="Resources">
                                        <NavDropdown.Item as={Link} to="">Blogs/Articles</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/faqs">FAQs</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/tutorials">Tutorials</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/webinar">Webinar</NavDropdown.Item>
                                    </NavDropdown>

                                    <NavDropdown title="Support" id="Support">
                                        <NavDropdown.Item as={Link} to="/help-centre">Help Centre</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/user-guides">User Guides</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/downloads">Downloads</NavDropdown.Item>
                                    </NavDropdown>

                                    <NavDropdown title="Contact Us" id="Contact">
                                        <NavDropdown.Item as={Link} to="/contact-us">Contact Us</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/support">Support</NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/request-quote">Request a Quote</NavDropdown.Item>
                                    </NavDropdown>
                                </Nav>
                            </Offcanvas.Body>
                        </Offcanvas>
                        <Nav className="me-auto align-items-center gap-2">
                            <Nav.Link className="cart-icon" as={Link} to="cart">
                                <BsCart4 />
                            </Nav.Link>
                            <Nav.Link className="favorite-icon" as={Link} to="wishlist">
                                <HeartOutlined />
                            </Nav.Link>
                            {/* <Nav.Link className="btn login-btn btn-outline-primary" as={Link} to="" onClick={handleShowLogin}> */}
                            <Nav.Link className="btn login-btn btn-outline-primary" onClick={handleShowLogin}>
                                Login
                            </Nav.Link>
                            {/* <Nav.Link className="profile-dropdown" as={Link} to="/my-profile">
                                <div className="user-icon">
                                    <img src={UserImg} alt="" />
                                </div>
                            </Nav.Link> */}
                            <NavDropdown                            
                                title={
                                    <div className="user-icon">
                                        <img src={UserImg} alt="User" />
                                    </div>
                                } className="profile-dropdown" id="profile-dropdown" align="end" >
                                <NavDropdown.Item as={Link} to="/my-profile">
                                    My Profile
                                </NavDropdown.Item>

                                {/* <NavDropdown.Item as={Link} to="/settings">
                                    Settings
                                </NavDropdown.Item> */}

                                <NavDropdown.Divider />

                                <NavDropdown.Item>
                                    Logout
                                </NavDropdown.Item>
                                </NavDropdown>
                            {/* <NavDropdown className="profile-dropdown" title="About Us" id="AboutUs">
                                <ul>
                                    <li>
                                        <div className="user-icon">
                                            <img src={UserImg} alt="" />
                                        </div>
                                    </li>
                                </ul>
                            </NavDropdown> */}
                        </Nav>
                    </div>
                </Navbar>
            </Container>
        </header>   


        {/* Login Modal Start */}
        {/* <LoginPage show={showLogin} handleClose={handleCloseLogin} /> */}
        <LoginPage show={showLogin} handleClose={handleCloseLogin} handleOpen={handleShowLogin} />
        {/* Login Modal End */}

    </>

  );
};

export default Header;
