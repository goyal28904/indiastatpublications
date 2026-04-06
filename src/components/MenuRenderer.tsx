import React, { useState } from "react";
import { Nav, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { MenuItem } from "../api/menu";

interface Props {
  items: MenuItem[];
  level?: number;
}

const MenuRenderer: React.FC<Props> = ({ items, level = 0 }) => {
  const [activeMegaId, setActiveMegaId] = useState<number | null>(null);
  const isDesktop = window.innerWidth >= 992;

  if (!items?.length) return null;

  return (
    <>
      {items.map((menu) => {
        const hasChildren = !!menu.children?.length;

        /* ================= BOOKS MEGA MENU (STATIC UI MATCH) ================= */
        if (level === 0 && menu.menuName === "Books" && hasChildren) {
          const byFormat = menu.children?.find(c => c.menuName === "By Format");
          const byGenre = menu.children?.find(c => c.menuName === "By Genre");
          const byGeography =
            menu.children?.find(c => c.menuName === "By Geography") ||
            menu.children?.find(c => c.menuName === "By States");

          return (
            <Nav.Item
              key={menu.id}
              className="position-static mega-wrapper"
              onMouseEnter={() => isDesktop && setActiveMegaId(menu.id)}
              onMouseLeave={() => isDesktop && setActiveMegaId(null)}
            >
              <Nav.Link as={Link} to="#" onClick={e => isDesktop && e.preventDefault()}>
                {menu.menuName}
              </Nav.Link>

              {activeMegaId === menu.id && (
                <div className="mega-menu shadow">
                  <div className="container">

                    {/* ================= ROW 1 ================= */}
                    <div className="mega-top-inline">

                      {byFormat && (
                        <div className="mega-inline-section">
                          <h6 className="mega-title">{byFormat.menuName}</h6>
                          <div className="mega-inline-links">
                            {byFormat.children?.map((item, idx) => (
                              <React.Fragment key={item.id}>
                                <Link to={item.menuUrl} className="mega-link-inline">
                                  {item.menuName}
                                </Link>
                                {idx < byFormat.children.length - 1 && (
                                  <span className="mega-separator"></span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      )}

                      {byGenre && (
                        <div className="mega-inline-section">
                          <h6 className="mega-title">{byGenre.menuName}</h6>
                          <div className="mega-inline-links">
                            {byGenre.children?.map((item, idx) => (
                              <React.Fragment key={item.id}>
                                <Link to={item.menuUrl} className="mega-link-inline">
                                  {item.menuName}
                                </Link>
                                {idx < byGenre.children.length - 1 && (
                                  <span className="mega-separator"></span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>

                    {/* ================= ROW 2 ================= */}
                    {byGeography && (
                      <div className="mega-bottom">
                        <h6 className="mega-title">{byGeography.menuName}</h6>
                        <div className="mega-grid">
                          {byGeography.children?.map(item => (
                            <Link
                              key={item.id}
                              to={item.menuUrl}
                              className="mega-link"
                            >
                              {item.menuName}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              )}
            </Nav.Item>
          );
        }

        /* ================= NORMAL MENUS ================= */
        if (level === 0 && hasChildren) {
          return (
            <NavDropdown
              key={menu.id}
              title={menu.menuName}
              id={`nav-${menu.id}`}
            >
              <MenuRenderer
                items={menu.children}
                level={level + 1}
              />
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
          <NavDropdown.Item
            key={menu.id}
            as={Link}
            to={menu.menuUrl}
          >
            {menu.menuName}
          </NavDropdown.Item>
        );
      })}
    </>
  );
};

export default MenuRenderer;
