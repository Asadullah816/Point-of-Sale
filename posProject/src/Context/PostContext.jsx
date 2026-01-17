import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import Addcategory from "./../components/forms/AddCategory";
const api = axios.create({
  baseURL: "http://localhost:8000",
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
  withCredentials: true,
});
const PostContext = createContext();
export const PostProvider = ({ children }) => {
  const addBike = async (
    chassis_no,
    name,
    image,
    engine_no,
    category_id,
    price,
    sale_price = ""
  ) => {
    try {
      const res = await api.post(
        "api/addbike",
        {
          chassis_no: chassis_no,
          name: name,
          image: image,
          engine_no: engine_no,
          category_id: category_id,
          price: price,
          sale_price: sale_price,
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(res.data);
      return res.data;
    } catch (err) {
      console.log(err.response.data.message);
    }
  };
  const bikeDetails = async (id) => {
    try {
      const res = await api.get(`api/bike/${id}`);
      return res.data.bike;
    } catch (err) {
      console.log(err.message);
    }
  };
  const addCategory = async (name, brand_name) => {
    console.log("this function called");
    try {
      const res = await api.post("api/addcategory", {
        name: name,
        brand_name: brand_name,
      });
      console.log("Add category ", res);
      return res;
    } catch (err) {
      console.log(err.message);
    }
  };
  return (
    <PostContext.Provider value={{ addBike, addCategory, bikeDetails }}>
      {children}
    </PostContext.Provider>
  );
};
export const usePost = () => useContext(PostContext);
