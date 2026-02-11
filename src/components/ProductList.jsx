import React from "react";
import { ProductItem } from "./ProductItem";

export const ProductList = ({ goods, addTooCard }) => {
  if (!goods.length) {
    <h2>Product not found</h2>;
  }
  return (
    <div className="goods">
      {goods.map((good) => (
        <ProductItem key={good.offerId} {...good} addTooCard={addTooCard} />
      ))}
    </div>
  );
};
