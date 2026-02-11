import React, { useEffect, useState } from "react";
import scss from "./Order.module.scss";
import { useProduct } from "../../context/MainContext";
const Order = () => {
  const { deleteOrder, readOrder, order, addCheck } = useProduct();
  const [counts, setCounts] = useState(() => {
    const saved = localStorage.getItem("ordersCounts");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    readOrder();
  }, []);
  useEffect(() => {
    localStorage.setItem("orderCount", JSON.stringify(counts));
  });
  const increse = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1,
    }));
  };
  const decrease = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) > 1 ? prev[id] - 1 : 1,
    }));
  };

  return (
    <div id={scss.ord1}>
      <div className="container">
        <div className={scss.or}>
          <h3>PRODUCT</h3>
          <h3>QUANTITY</h3>
          <h3>PRICE</h3>
        </div>
        <div className={scss.order}>
          {order.map((item) => {
            const quantity = counts[item.id] || 1;
            return (
              <div>
                <div key={item.id} className={scss.content}>
                  <div className={scss.orde}>
                    {/* </div> */}
                    <img src={item.img} alt={item.name} />
                    <h3>{item.name}</h3>
                  </div>
                  {/* <h2>{item.price}</h2> */}
                  <div className={scss.btn}>
                    <button onClick={() => decrease(item.id)}>-</button>
                    <p>{quantity}</p>
                    <button onClick={() => increse(item.id)}>+</button>
                  </div>
                  <div className={scss.btn1}>
                    <h2>{item.price * quantity}</h2>
                    <button onClick={() => deleteOrder(item.id)}>delete</button>
                  </div>
                  <button onClick={() => addCheck(item)}>
                    PROCEED TO CHECKOUT
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        {/* <div className={scss.ord}>
          {order.map((item) => (
            <div key={item.id}>
              <div className={scss.na}>
                <div className={scss.na1}>
                  <img src={item.img} alt="" />
                  <br />
                  <button onClick={() => deleteOrder(item.id)}> delete</button>
                  <br />
                  <button onClick={() => addCheck(item)}>
                    PROCEED TO CHECKOUT
                  </button>
                </div>
                <div className={scss.but}>
                  <h2>{item.name}</h2>

                  <h3>{item.price}сом</h3>
                </div>
              </div>
              <div className={scss.but}>
                <h3>{item.price}сом</h3>
              </div>
              <div className={scss.btnplus}>
          
              </div>
              <button onClick={() => addCheck(item)}>
                PROCEED TO CHECKOUT
              </button>
            </div>
          ))}
        </div> */}
      </div>
      <div className={scss.btn}>
        <button>CONTINUE SHOPING</button>
      </div>
    </div>
  );
};

export default Order;
