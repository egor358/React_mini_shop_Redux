import React from "react";

export const BasketItem = ({
  id,
  displayName: name,
  clientPrice: price,
  quantity,
  removeItemFromCard,
  addCounter,
  removeCounter,
}) => {
  return (
    <li className="collection-item">
      <span collection-item__span>{name}</span>
      <i
        onClick={() => {
          removeCounter(id);
        }}
        className="material-icons basket-quantity"
      >
        remove_circle
      </i>
      x{quantity}
      <i
        onClick={() => addCounter(id)}
        className="material-icons basket-quantity"
      >
        add_box
      </i>
      ={quantity * price} грн.
      <span
        onClick={() => removeItemFromCard(id)}
        className="secondary-content"
      >
        <i className="material-icons basket-delete">close</i>
      </span>
    </li>
  );
};
