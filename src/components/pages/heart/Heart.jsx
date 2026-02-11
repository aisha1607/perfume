import React, { useEffect, useState } from "react";
import { useProduct } from "../../context/MainContext";
import scss from "./Heart.module.scss";

// import trash from "../../../assets/trash.svg";
import heart from "../../../assets/heart (2).svg";
const Heart = () => {
  const { readCheck, check, deleteCheck } = useProduct();

  useEffect(() => {
    readCheck();
  }, []);
  return (
    <div>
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
                    <div className={scss.del}>
                      {/* </div> */}
                      <h3>{item.price}сом</h3>
                      <div className={scss.del1}>
                        <button onClick={() => deleteCheck(item._id)}>
                          delete
                        </button>
                      </div>
                      {/* <button onClick={() => deleteCheck(item._id)}>
                        delete
                      </button> */}
                      <div className={scss.del2}>
                        {/* <input type="" /> */}
                        <button>
                          <img src={heart} alt="" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Heart;
