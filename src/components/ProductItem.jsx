import React from "react";
import styles from "./ProductItem.module.css";

export const ProductItem = ({
  displayAssets,
  displayName,
  displayDescription,
  price,
  offerId,
  addTooCard,
}) => {
  const image = displayAssets[0]?.full_background;
  const clientPrice = price.finalPrice;

  const allData = {
    displayName,
    clientPrice,
    id:offerId,
  };

  return (
    <div className={styles.cards}>
      <img src={image} />

      <div className={styles.padding}>
        <h5 className={styles.title}>{displayName}</h5>

        <p className={styles.productsLine}>
          {displayDescription ? displayDescription : "some text"}
          {displayDescription}
        </p>
      </div>
      <div className={styles.button}>
        <button onClick={() => addTooCard(allData)}>Купить</button>
        <span>{clientPrice}.грн</span>
      </div>
    </div>
  );
};
