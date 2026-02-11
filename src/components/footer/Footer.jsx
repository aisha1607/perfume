import React from "react";
import scss from "./Footer.module.scss";
import instagram from "../../assets/ph_instagram-logo.svg";
import facebook from "../../assets/Vector (6).svg";
const Footer = () => {
  return (
    <div id={scss.footer}>
      <div className="container">
        <div className={scss.footertext}>
          <div className={scss.footertext1}>
            <h2>OFFERS AND TRENDS</h2>
            <h1>Newsletter Application</h1>
            <p>
              Enter your email address and let us notify you <br /> about news
              and discounts...
            </p>
            <div className={scss.inputtext}>
              <input type="text" />
              <button>SIGN UP</button>
            </div>
          </div>
          <div className={scss.footertext2}>
            <h2>STAY UP TO DATE</h2>
            <h1>Follow Us</h1>
            <p>
              Become part of our friends on social networks and <br />
              find out first about the discounts and novelties that <br /> we
              announce...
            </p>
            <div className={scss.footerlogo}>
              <img src={instagram} alt="" />
              <img src={facebook} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
