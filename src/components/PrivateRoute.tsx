import { Navigate, useLocation } from "react-router-dom";
import { isLoggedIn } from "../utils/auth";
import type { JSX } from "react";

const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const location = useLocation();

  if (!isLoggedIn()) {
    window.dispatchEvent(new Event("openLoginModal"));
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
};

export default PrivateRoute;
