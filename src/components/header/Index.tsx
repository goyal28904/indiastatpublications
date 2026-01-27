import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Navbar, Nav, NavDropdown, Offcanvas } from "react-bootstrap";
import { BsCart4 } from "react-icons/bs";
import { HeartOutlined } from "@ant-design/icons";
import Logo from "@images/logo.svg";
import UserImg from "@images/avatar.jpg";
import MenuRenderer from "../MenuRenderer";
import { getMenu } from "../../api/menuService";
import type { MenuItem } from "../../api/menu";

const Header: React.FC = () => {
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [showMenu, setShowMenu] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  // Fetch menu from API
  useEffect(() => {
    getMenu().then(setMenus);
  }, []);

  // Sticky header
  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header-section ${isSticky ? "sticky" : ""}`}>
      <Navbar expand="lg" bg="light" className="py-2">
        <Container>
          {/* Logo */}
          <Navbar.Brand as={Link} to="/">
            <img src={Logo} alt="Logo" />
          </Navbar.Brand>

          {/* Mobile toggle */}
          <Navbar.Toggle onClick={() => setShowMenu(true)} />

          {/* Desktop menu */}
          <Navbar.Collapse className="justify-content-end d-none d-lg-flex">
            <Nav className="align-items-center gap-2">
              <MenuRenderer items={menus} />

              <Nav.Link as={Link} to="/cart">
                <BsCart4 />
              </Nav.Link>

              <Nav.Link as={Link} to="/wishlist">
                <HeartOutlined />
              </Nav.Link>

              <NavDropdown                            
                title={
                    <div className="user-icon">
                        <img src={UserImg} alt="User" />
                    </div>
                } className="profile-dropdown" id="profile-dropdown" align="end" >
                <NavDropdown.Item as={Link} to="/my-profile">
                  My Profile
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item>Logout</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>

          {/* Mobile Offcanvas Menu */}
          <Offcanvas
            show={showMenu}
            onHide={() => setShowMenu(false)}
            placement="start"
          >
            <Offcanvas.Header closeButton>
              <Offcanvas.Title>
                <img src={Logo} alt="Logo" />
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="flex-column">
                <MenuRenderer items={menus} />
              </Nav>
            </Offcanvas.Body>
          </Offcanvas>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;