import React, { useState, useEffect, useRef, useContext } from "react";
import Product from "./Product";
import { FiLoader } from "react-icons/fi";
import ProductNotFound from "./ProductNotFound";
import {useDispatch} from "react-redux";
import {getAllProducts} from "../Utility/ProductSlice"
import { useSelector } from "react-redux";


const ProductContainer = () => {
  const dispatch = useDispatch()
 const {productList,isLoading}= useSelector((state)=>state.productSlice)

  useEffect(() => {
    dispatch(getAllProducts());
  }, []);

  const handleSearch = () => {};

  return (
    <div className="container">
      <div className="row">
        {isLoading == true ? (
          <div className="d-flex justify-content-center align-items-center" style={{height:"90vh"}}>
          <FiLoader />
          </div>
        ) : isLoading == false && productList.length == 0 ?(
          <ProductNotFound />
          ) : (
            productList.map((elm, ind) => <Product key={ind} elm={elm} />
          )
        )}
      </div>
    </div>
  );
};

export default ProductContainer;
