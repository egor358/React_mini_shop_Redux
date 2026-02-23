import React, { useEffect } from "react";
import { Preloader } from "./Preloader";
import { ProductList } from "./ProductList";
import { Card } from "./Card";
import { BasketList } from "./BasketList";
import { Alert } from "./Alert";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchGoods,
  addToOrder,
  toggleBasket,
  clearAlert,
  removeFromOrder,
  increaseQuantity,
  decreaseQuantity,
  showAlertWithTimeout,
} from "../state/shopSlice";

export const Shop = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.shop.loading);
  const isBasketShow = useSelector((state) => state.shop.isBasketShow);
  const alert = useSelector((state) => state.shop.alertName);
  const order = useSelector((state) => state.shop.order);
  const goods = useSelector((state) => state.shop.goods);

  useEffect(() => {
    dispatch(fetchGoods());
  }, [dispatch]);

  const addTooCard = (item) => {
    dispatch(addToOrder(item));
    dispatch(showAlertWithTimeout(item.displayName));
  };

  const closeAlertName = () => {
    dispatch(clearAlert());
  };

  const close = () => {
    dispatch(toggleBasket());
  };

  const allSumPrices = order.reduce(
    (acc, object) => acc + object.clientPrice * object.quantity,
    0,
  );

  const removeItemFromCard = (id) => {
    dispatch(removeFromOrder(id));
  };

  const addCounter = (id) => {
    dispatch(increaseQuantity(id));
  };

  const removeCounter = (id) => {
    dispatch(decreaseQuantity(id));
  };

  return (
    <main className="container contant">
      <Card quantity={order.length} close={close} />

      {loading ? (
        <Preloader />
      ) : (
        <ProductList goods={goods} addTooCard={addTooCard} />
      )}
      {isBasketShow && (
        <BasketList
          allSumPrices={allSumPrices}
          close={close}
          order={order}
          removeItemFromCard={removeItemFromCard}
          addCounter={addCounter}
          removeCounter={removeCounter}
        />
      )}
      {alert && <Alert alertName={alert} closeAlertName={closeAlertName} />}
    </main>
  );
};
