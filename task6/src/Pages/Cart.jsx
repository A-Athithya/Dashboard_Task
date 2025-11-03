import React, { useContext, useMemo } from "react";
import Navbar from "../Components/Navbar";
import { CartContext } from "../Context/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  return (
    <>
      <Navbar />
      <div className="cart">
        <h1>Your Cart</h1>
        {cart.length === 0 ? (
          <p>No items in the cart</p>
        ) : (
          <>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.name} - ₹{item.price}
                </li>
              ))}
            </ul>
            <h3>Total: ₹{total}</h3>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;
