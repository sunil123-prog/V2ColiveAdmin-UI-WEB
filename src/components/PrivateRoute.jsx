// PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const PrivateRoute = ({ children }) => {
  const { loggedInUser } = useSelector((state) => state.auth);

  if (!loggedInUser) {
    // Redirect to login if not logged in
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
