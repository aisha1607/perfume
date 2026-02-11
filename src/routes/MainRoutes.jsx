import React from "react";
import Home from "../components/pages/home/Home";
import Products from "../components/pages/products/Products";
import About from "../components/pages/about/About";
import AddProduct from "../components/pages/addProduct/AddProduct";
import Login from "../components/pages/login/Login";
import Heart from "../components/pages/heart/Heart";
import Order from "../components/pages/order/Order";
import { Routes, Route } from "react-router-dom";
import Checkout from "../components/pages/checkout/Checkout";
import Success from "../components/pages/success/Success";
const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },
    {
      link: "/products",
      element: <Products />,
    },
    {
      link: "/about",
      element: <About />,
    },
    {
      link: "/addproduct",
      element: <AddProduct />,
    },
    {
      link: "/login",
      element: <Login />,
    },
    {
      link: "/heart",
      element: <Heart />,
    },
    {
      link: "/order",
      element: <Order />,
    },
    {
      link: "/checkout",
      element: <Checkout />,
    },
    {
      link: "/success",
      element: <Success />,
    },
  ];
  return (
    <Routes>
      {routes.map((item) => (
        <Route path={item.link} element={item.element} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
