// src/layouts/MainLayout.tsx
// import { ReactNode } from "react";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import Header from "../components/header/Index";
import Footer from "../components/footer/Index";
import Login from "../pages/login/Index";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const [showLogin, setShowLogin] = useState(false);
  useEffect(() => {
    const openLogin = () => setShowLogin(true);
    window.addEventListener("openLoginModal", openLogin);

    return () => {
      window.removeEventListener("openLoginModal", openLogin);
    };
  }, []);

  return (
    <div className="mainWrapper">
      <Header />
      <main>{children}</main>
      <Footer />
      <Login
        show={showLogin}
        handleClose={() => setShowLogin(false)}
        handleOpen={() => setShowLogin(true)}
      />
    </div>
  );
};

export default MainLayout;