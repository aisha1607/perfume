import React, { useEffect } from "react";
import scss from "./Products.module.scss";
import { useProduct } from "../../context/MainContext";

const Products = () => {
  const { readProduct, data, deleteProduct, addOrder } = useProduct();
  useEffect(() => {
    readProduct();
  }, []);
  return (
    <div id={scss.category1}>
      <div className="container">
        <div className={scss.pro1}>
          <div className={scss.pro}>
            <div className={scss.category}>
              <h2>CATEGORY</h2>
              <h4>MALE PERFUMES</h4>
              <h4>FEMALE PERFUMES</h4>
              <h4>UNISEX</h4>
            </div>
            <div className={scss.pri}>
              <h2>PRICE</h2>
              <div className={scss.fiter}>
                <h4>Filter</h4>
              </div>
            </div>
            <div className={scss.brend}>
              <h2>BRAND</h2>
              <h4>DIOR</h4>
              <h4>VERSACE</h4>
              <h4>PRADA</h4>
              <h4>TOM FORD</h4>
            </div>
            <div className={scss.type}>
              <h2>TYPE</h2>
              <h4>ELIXIR</h4>
              <h4>COLOGNE</h4>
              <h4>PERFUME</h4>
              <h4>EAU DE TOILETTE</h4>
            </div>
          </div>
          <div id={scss.prd1}>
            {data.map((item, idx) => (
              <div key={idx}>
                <div className={scss.prds}>
                  <img src={item.img} alt="" />
                  <h2>{item.name}</h2>
                  <h3>{item.price}сом</h3>
                  <h2>{item.brend}</h2>
                  <button onClick={() => addOrder({ ...item })}>
                    ADD TO BASKED
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
