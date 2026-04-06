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
import { isLoggedIn, logout } from "../../utils/auth";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../utils/CartContext";

const Header: React.FC = () => {
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [showMenu, setShowMenu] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());
  const { cartCount, refreshCart } = useCart();

  // Fetch menu from API
  useEffect(() => {
    getMenu().then(setMenus);
  }, []);

  useEffect(() => {
  const syncAuth = () => {
    setLoggedIn(isLoggedIn());
    refreshCart(); // 🔥 THIS IS THE KEY
  };

  // initial load
  refreshCart();

  window.addEventListener("authChanged", syncAuth);
  return () => window.removeEventListener("authChanged", syncAuth);
}, [refreshCart]);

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

              <Nav.Link as={Link} to="/cart" className="cart-link">
                <BsCart4 />
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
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
                <NavDropdown.Item
                  onClick={() => {
                    // 🔥 ALWAYS check fresh
                    if (!loggedIn) {
                        window.dispatchEvent(new Event("openLoginModal"));
                        return;
                    }

                    navigate("/my-profile");
                  }}
                >
                  My Profile
                </NavDropdown.Item>
                <NavDropdown.Divider />
                {loggedIn && (
  <>
                    <NavDropdown.Divider />
                    <NavDropdown.Item
                      onClick={() => {
                        logout();
                        navigate("/");
                      }}
                    >
                      Logout
                    </NavDropdown.Item>
                  </>
                )}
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