import React, { useState } from "react";
import { BasketItem } from "./BasketItem";

export const BasketList = ({
  allSumPrices,
  close,
  order,
  removeItemFromCard,
  addCounter ,
  removeCounter,
}) => {
  return (
    <div>
      <ul className="collection basket-list">
        <li className="collection-item active">Корзина</li>
        {order.length ? (
          order.map((item) => (
            <BasketItem
              key={item.offerId}
              {...item}
              removeItemFromCard={removeItemFromCard}
              addCounter ={addCounter }
              removeCounter={removeCounter}
            />
          ))
        ) : (
          <li className="collection-item active">Корзина пустая</li>
        )}
        <li className="collection-item active">
          Общая стоимость: {allSumPrices} грн.
        </li>
        <i onClick={close} className="material-icons basket-close">
          close
        </i>
      </ul>
    </div>
  );
};
