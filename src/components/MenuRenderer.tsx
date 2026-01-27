import React, { useState } from "react";
import { Nav, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { MenuItem } from "../api/menu";

interface Props {
  items: MenuItem[];
  level?: number;
}

const MenuRenderer: React.FC<Props> = ({ items, level = 0 }) => {
  const [showMega, setShowMega] = useState(false);

  return (
    <>
      {items
        .sort((a, b) => a.menuPriority - b.menuPriority)
        .map((menu) => {
          const hasChildren = menu.children?.length;

          /* ================= MEGA MENU ================= */
          if (level === 0 && menu.menuName === "Books" && hasChildren) {
            return (
              <Nav.Item
                key={menu.id}
                className="position-static mega-wrapper"
                onMouseEnter={() => setShowMega(true)}
                onMouseLeave={() => setShowMega(false)}
              >
                <Nav.Link as="span" className="cursor-pointer">
                  {menu.menuName}
                </Nav.Link>

                {showMega && (
                  <div className="mega-menu shadow">
                    <div className="container">
                      <div className="row">
                        {menu.children.map((section) => (
                          <div key={section.id} className="col-lg-3 col-md-4">
                            <h6 className="mega-title">
                              {section.menuName}
                            </h6>

                            {section.children?.map((item) => (
                              <Link
                                key={item.id}
                                to={item.menuUrl}
                                className="mega-link"
                              >
                                {item.menuName}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </Nav.Item>
            );
          }

          /* ============ NORMAL DROPDOWN ============ */
          if (level === 0 && hasChildren) {
            return (
              <NavDropdown key={menu.id} title={menu.menuName}>
                <MenuRenderer items={menu.children} level={1} />
              </NavDropdown>
            );
          }

          if (level === 0) {
            return (
              <Nav.Link key={menu.id} as={Link} to={menu.menuUrl}>
                {menu.menuName}
              </Nav.Link>
            );
          }

          return (
            <NavDropdown.Item key={menu.id} as={Link} to={menu.menuUrl}>
              {menu.menuName}
            </NavDropdown.Item>
          );
        })}
    </>
  );
};

export default MenuRenderer;
