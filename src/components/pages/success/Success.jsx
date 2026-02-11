import React from "react";
import Suc from "../../../assets/icon-park-twotone_success.svg";
import scss from "./Success.module.scss";
const Success = () => {
  return (
    <div id={scss.sec}>
      <div className="container">
        <div className={scss.suc}>
          <img src={Suc} alt="" />
          <div className={scss.st}>
            <h2>Your order has been made!</h2>
          </div>
          <h3>Thank you for your payment.</h3>
          <h4>
            An automated payment reciept will be sent to your registered email.
          </h4>
        </div>
      </div>
    </div>
  );
};

export default Success;
