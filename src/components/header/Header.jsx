import React from "react";
import { NavLink } from "react-router-dom";
import scss from "./Header.module.scss";
import logo from "../../assets/enscent-logo__1_-removebg-preview 1.svg";
import user from "../../assets/user (8).svg";
import heart from "../../assets/heart.svg";
import orders from "../../assets/shopping-cart (1).svg";
const Header = () => {
  return (
    <div id={scss.header}>
      <div className="container">
        <div className={scss.headerlogo}>
          <img src={logo} alt="" />
          <div className={scss.headertext}>
            <NavLink to="/">
              <h3>HOME</h3>
            </NavLink>
            <NavLink to="/products">
              <h3>PRODUCTS</h3>
            </NavLink>
            <NavLink to="/about">
              <h3>ABOUT</h3>
            </NavLink>
            <NavLink to="./addproduct">
              <h3>add </h3>
            </NavLink>
            <div className={scss.headericons}>
              <NavLink to="/login">
                <img src={user} alt="" />
              </NavLink>
              <NavLink to="/heart">
                <img src={heart} alt="" />
              </NavLink>
              <NavLink to="/order">
                <img src={orders} alt="" />
              </NavLink>
              <NavLink to={"/checkout"}>
                <h3>Check</h3>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
