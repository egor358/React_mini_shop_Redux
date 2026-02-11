import React from "react";
import { BasketList } from "./BasketList";
import { useState } from "react";

export const Card = ({ quantity, close }) => {
  return (
    <div onClick={close} className="cart blue darken-4 white-text">
      <i  className="material-icons">
        shopping_cart
      </i>
      {quantity ? <span className="cart-quantity">{quantity}</span> : null}
 
    </div>
  );
};
