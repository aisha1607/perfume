import React, { useState } from "react";
import upload from "../../../assets/upload.svg";
import scss from "./Addproduct.module.scss";
import post from "../../../assets/375x500 7.svg";
import { useProduct } from "../../context/MainContext";
const AddProduct = () => {
  const { addProduct } = useProduct();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [brand, setBrand] = useState("");
  const [available, setAvailable] = useState("");
  const handleClick = () => {
    const newProduct = {
      name: name,
      price: price,
      img: img,
      brand: brand,
      available: available,
      id: Date.now(),
    };
    addProduct(newProduct);
  };
  return (
    <div id={scss.addtext}>
      {/* <h1>PRODUCT INFORMATION</h1> */}
      <div className="container">
        {/* </div> */}
        <div className={scss.add}>
          <h1>PRODUCT INFORMATION</h1>
        </div>
        <div className={scss.product}>
          <div className={scss.producttext}>
            <h2>PRODUCT NAME:</h2>
            <h2>PRODTUCT PRICE:</h2>
            <h2>PRODUCT DESCRIPTION:</h2>
            <h2>PRODUCT BRAND:</h2>
            <h2>NO.OF BATCHES AVAILABLE:</h2>
          </div>
          <div className={scss.productin}>
            <input onChange={(e) => setName(e.target.value)} type="name" />{" "}
            <br />
            <input
              onChange={(e) => setPrice(e.target.value)}
              type="price"
            />{" "}
            <br />
            <input
              onChange={(e) => setImg(e.target.value)}
              type="description"
            />{" "}
            <br />
            <input
              onChange={(e) => setBrand(e.target.value)}
              type="brand"
            />{" "}
            <br />
            <input
              onChange={(e) => setAvailable(e.target.value)}
              type="batches"
            />{" "}
            <br />
          </div>
          <div className={scss.producttop}>
            <h4>UPLOAD PRODUCT IMAGE:</h4>
            <img src={upload} alt="" />
            <button onClick={handleClick}>PREVIEW PRODUCT</button>
          </div>
        </div>
        <div className={scss.add1}>
          <h1>PRODUCT INFORMATION</h1>
        </div>
        <div className={scss.product1}>
          <div className={scss.producttext1}>
            <h2>PRODUCT NAME:</h2>
            <h2>PRODTUCT PRICE:</h2>
            <h2>PRODUCT DESCRIPTION:</h2>
            <h2>PRODUCT BRAND:</h2>
            <h2>NO.OF BATCHES AVAILABLE:</h2>
          </div>
          <div className={scss.productin1}>
            <input type="name" />
            <br />
            <input type="price" />
            <br />
            <input type="product" />
            <br />
            <input type="brand" />
            <br />
            <input type="batches" />
            <br />
          </div>
          <div className={scss.producttop1}>
            <h4>UPLOAD PRODUCT IMAGE:</h4>
            <img src={post} alt="" />
            <button>POST PRODUCT</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
