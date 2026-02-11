import React from "react";

import MainRoutes from "../routes/MainRoutes";
import Header from "./header/Header";
import Footer from "./footer/Footer";

const Layout = () => {
  return (
    <div>
      <Header />
      <MainRoutes />
      {/* <AddProduct /> */}
      <Footer />
    </div>
  );
};

export default Layout;
