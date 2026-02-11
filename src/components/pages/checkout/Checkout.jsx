import React, { useEffect, useState } from "react";
import scss from "./Checkout.module.scss";
import { useProduct } from "../../context/MainContext";
import { useNavigate } from "react-router-dom";
const Checkout = () => {
  const { readCheck, check, deleteCheck } = useProduct();
  useEffect(() => {
    readCheck();
  }, []);
  const subtotal = check.reduce((sum, item) => sum + Number(item.price), 0);
  const [shipping, setShipping] = useState(0);
  const total = subtotal + shipping;
  const navigate = useNavigate();
  const handlePay = () => {
    navigate("/success");
  };
  return (
    <div id={scss.chek}>
      {/* </div> */}
      <div className="container">
        <div className={scss.che}>
          {check.map(
            (item, idx) => (
              console.log(check),
              (
                <div key={idx}>
                  <div className={scss.ch}>
                    <img src={item.img} alt="" />
                    <h2>{item.name}</h2>
                    <h3>{item.price}сом</h3>
                    <button onClick={() => deleteCheck(item._id)}>
                      delete
                    </button>
                  </div>
                </div>
              )
            )
          )}
        </div>

        <div className={scss.details}>
          <div className={scss.details1}>
            <h1>PAYMENT DETAILS</h1>
          </div>
          <div className={scss.details3}>
            <div className={scss.in}>
              <div className={scss.in1}>
                <h3>Full Name:</h3>
                <input type="text" placeholder="name" />
              </div>
              <div className={scss.in1}>
                <h3>E-mail address: </h3>
                <input type="text" />
              </div>
              <div className={scss.in1}>
                <h3>Card Details </h3>
                <input type="text" />
              </div>
              <div className={scss.in1}>
                <h3>Card Details</h3>
                <input type="text" />
              </div>
            </div>
            <div className={scss.method}>
              <h2>Shipping Method</h2>
              <div className={scss.free}>
                <input type="checkbox" />
                <h3>Pick up in Post Office</h3>
                <p>FREE</p>
              </div>
              <div className={scss.free}>
                <input type="checkbox" />
                <h3>At Home Delivery</h3>
                <h4>10$</h4>
              </div>

              <div className={scss.total}>
                <div className={scss.shop}>
                  <h3>Subtotal</h3>
                  <h5>{subtotal}сом</h5>
                </div>
                <div className={scss.shop1}>
                  <h3>Shipping</h3>
                  <h5>{shipping}ден</h5>
                </div>
                <div className={scss.shop2}>
                  <h3>Total</h3>
                  <h5>{total}сом</h5>
                </div>
              </div>
              <button onClick={handlePay}>PAY NOW</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
