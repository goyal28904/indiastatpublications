// src/layouts/MainLayout.tsx
// import { ReactNode } from "react";
import type { ReactNode } from "react";
import Header from "../components/header/Index";
import Footer from "../components/footer/Index";

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="mainWrapper">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;