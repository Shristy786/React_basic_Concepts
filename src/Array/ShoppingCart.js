import React from "react";
import { useState } from "react";
import { initialProducts } from "./products";

export default function ShoppingCart() {
  const [products, setProducts] = useState(initialProducts);

  function handleIncreaseClick(productId) {
    setProducts(
      products.map((pro) => {
        if (pro.id === productId) {
          return {
            ...pro,
            count: pro.count + 1,
          };
        } else {
          return pro;
        }
      })
    );
  }
  return (
    <ul>
      {products.map(product=> (
        <li key={product.id}>
          {product.name}
          {''}
        (<b>{product.count}</b>)
          <button
            onClick={() => {
              handleIncreaseClick(product.id);
            }}
          >
            +
          </button>
        </li>
      ))}
    </ul>
  );
}
