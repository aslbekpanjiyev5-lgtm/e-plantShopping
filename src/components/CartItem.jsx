import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  removeItem,
  updateQuantity,
} from "../redux/CartSlice";

function CartItem() {
  const dispatch = useDispatch();

  const [quantity, setQuantity] =
    useState(1);

  const plant = {
    id: 1,
    name: "Snake Plant",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1545241047-6083a3684587",
  };

  const totalCost =
    quantity * plant.price;

  const increaseQuantity = () => {
    const newQuantity =
      quantity + 1;

    setQuantity(newQuantity);

    dispatch(
      updateQuantity({
        id: plant.id,
        quantity: newQuantity,
      })
    );
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      const newQuantity =
        quantity - 1;

      setQuantity(newQuantity);

      dispatch(
        updateQuantity({
          id: plant.id,
          quantity: newQuantity,
        })
      );
    }
  };

  const handleRemoveItem = () => {
    dispatch(removeItem(plant.id));

    alert(
      "Item removed from cart"
    );
  };

  const handleCheckout = () => {
    alert(
      "Checkout Successful"
    );
  };

  return (
    <div
      style={{
        border: "1px solid white",
        padding: "20px",
        marginTop: "30px",
      }}
    >
      <h1>Shopping Cart</h1>

      <img
        src={plant.image}
        alt={plant.name}
        width="200"
      />

      <h2>{plant.name}</h2>

      <p>
        Unit Price: $
        {plant.price}
      </p>

      <p>
        Quantity: {quantity}
      </p>

      <p>
        Total Cost: $
        {totalCost}
      </p>

      <div>
        <button
          onClick={
            decreaseQuantity
          }
        >
          -
        </button>

        <button
          onClick={
            increaseQuantity
          }
        >
          +
        </button>
      </div>

      <br />

      <button
        onClick={
          handleRemoveItem
        }
      >
        Delete Item
      </button>

      <h2>
        Total Cart Amount:
        ${totalCost}
      </h2>

      <button>
        Continue Shopping
      </button>

      <button
        onClick={handleCheckout}
        style={{
          marginLeft: "10px",
        }}
      >
        Checkout
      </button>
    </div>
  );
}

export default CartItem;