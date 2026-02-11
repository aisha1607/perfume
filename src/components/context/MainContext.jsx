import axios from "axios";
import React, { createContext, useContext, useState } from "react";
const productContext = createContext();
export const useProduct = () => useContext(productContext);
// export const useOrder = () => useContext(orderContext);
const MainContext = ({ children }) => {
  // const [product, setProduct] = useState([]);

  // const [orders, setOrders] = useState([]);
  const API = "https://6961e92cd9d64c761906786f.mockapi.io/parfume";
  const ORDER_API = "https://6964856fe8ce952ce1f1ee80.mockapi.io/parfume";
  const CHECK_API =
    "https://api-crud.elcho.dev/api/v1/d18ec-30b60-07220/parfume";
  const [data, setData] = useState([]);
  const [order, setOrder] = useState([]);
  const [check, setCheck] = useState([]);
  async function addProduct(newProduct) {
    await axios.post(API, newProduct);
    readProduct();
  }
  async function readProduct() {
    let { data } = await axios.get(API);
    setData(data);
  }
  async function deleteProduct(id) {
    await axios.delete(`${API}/${id}`);
    readProduct();
  }

  async function addOrder(newOrder) {
    await axios.post(ORDER_API, newOrder);
    readOrder();
  }
  async function readOrder() {
    let { data } = await axios.get(ORDER_API);
    setOrder(data);
  }
  async function deleteOrder(id) {
    await axios.delete(`${ORDER_API}/${id}`);
    readOrder();
  }

  async function addCheck(newCheck) {
    await axios.post(CHECK_API, newCheck);
    readCheck();
  }
  async function readCheck() {
    let { data } = await axios.get(CHECK_API);
    setCheck(data.data);
  }
  async function deleteCheck(id) {
    await axios.delete(`${CHECK_API}/${id}`);
    readCheck();
  }
  async function increaseCount(id, count) {
    await axios.patch(`${CHECK_API}/${id}`, {
      count: count + 1,
    });
    readCheck();
  }
  async function decreaseCount(id, count) {
    if (count === 1) return;
    await axios.patch(`${CHECK_API}/${id}`, {
      count: count - 1,
    });
    readCheck();
  }
  const values = {
    addProduct,
    readProduct,
    data,
    // product,
    deleteProduct,
    addOrder,
    readOrder,
    deleteOrder,
    // setOrder,
    order,
    check,
    addCheck,
    readCheck,
    deleteCheck,
    decreaseCount,
    increaseCount,
  };

  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default MainContext;
