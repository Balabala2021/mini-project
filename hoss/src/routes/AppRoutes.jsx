// routes/AppRoutes.js
import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/AuthPage/Login/Login";
import Register from "../pages/AuthPage/Signin/Signin";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);

export default router;
