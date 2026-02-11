import React, { useState, useEffect } from "react";
import { API_URL, API_KEY } from "../config";
import { Preloader } from "./Preloader";
import { ProductList } from "./ProductList";
import { Card } from "./Card";
import { BasketList } from "./BasketList";
import { Alert } from "./Alert";

export const Shop = () => {
  const [goods, setGoods] = useState([]);
  const [loading, setloading] = useState(false);
  const [order, setOrder] = useState([]); //массив товаров, которые добавили в корзину
  const [alertName, setAlertName] = useState(""); //строка для названия товара, который показываем в уведомлении/алерте
  const [isBuscketShow, setBuscketShow] = useState(false); //булево, показывать корзину или нет

  console.log(order);

  const addTooCard = (item) => {
    const itemIndex = order.findIndex((orderItem) => orderItem.id === item.id);
    if (itemIndex < 0) {
      const newItemProduct = {
        ...item,
        quantity: 1,
      };
      setOrder([...order, newItemProduct]);
    } else {
      const newOrder = order.map((ord) =>
        ord.id === item.id ? { ...ord, quantity: ord.quantity + 1 } : ord,
      );
      setOrder(newOrder);
    }
    setAlertName(item.displayName)
  };

  useEffect(() => {
    setloading(true);
    fetch(API_URL, {
      headers: {
        Authorization: API_KEY,
      },
    })
      .then((responce) => responce.json())
      .then((data) => {
        console.log(data);
        data.shop && setGoods(data.shop);
      })
      .finally(() => {
        setloading(false);
      });
  }, []);

  const close = () => {
    setBuscketShow(!isBuscketShow);
  };
  const removeItemFromCard = (id) => {
    console.log(id);

    const newOrder = order.filter((item) => item.id !== id);
    setOrder(newOrder);
  };

  const allSumPrices = order.reduce(
    (acc, object) => acc + object.clientPrice * object.quantity,
    0,
  );

  const addCounter = (id) => {
    const newAdd = order.map((ord) =>
      ord.id === id ? { ...ord, quantity: ord.quantity + 1 } : ord,
    );
    setOrder(newAdd);
  };

  const removeCounter = (id) => {
    const updateOrder = order.map((ord) => {
      if (ord.id === id) {
        const newQoantity = ord.quantity - 1;
        return {
          ...ord,
          quantity: newQoantity >= 0 ? newQoantity : 0,
        };
      } else {
        return ord;
      }
    });
    setOrder(updateOrder);
  };

  const closeAlertName = ()=>{
    setAlertName("")
  }

  return (
    <main className="container contant">
      <Card quantity={order.length} close={close} />

      {loading ? (
        <Preloader />
      ) : (
        <ProductList goods={goods} addTooCard={addTooCard} />
      )}
      {isBuscketShow && (
        <BasketList
          allSumPrices={allSumPrices}
          close={close}
          order={order}
          removeCounter={removeCounter}
          addCounter={addCounter}
          removeItemFromCard={removeItemFromCard}
        />
      )}
      {alertName && <Alert alertName={alertName} closeAlertName={closeAlertName}/>}
    </main>
  );
};
