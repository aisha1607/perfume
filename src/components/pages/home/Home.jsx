import React, { useEffect } from "react";
import scss from "./Home.module.scss";
import { useProduct } from "../../context/MainContext";

const Home = () => {
  const { readProduct, data, deleteProduct } = useProduct();
  useEffect(() => {
    readProduct();
  }, []);
  return (
    <div>
      <div className={scss.ho}>
        {data.map((item, idx) => (
          <div key={idx}>
            <div className={scss.hom}>
              <img src={item.img} alt="" />
              <h2>{item.name}</h2>
              {/* <button onClick={() => deleteProduct(item.id)}>delete</button> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
