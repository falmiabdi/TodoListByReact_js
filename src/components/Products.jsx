import React from "react";

function Products({ name, price, isAvailable, features, onBuy }) {
  return (
    <div className={`product ${isAvailable ? "available" : "sold-out"}`}>
      <h3>{name}</h3>
      <p>Price: ${price}</p>
      <button
        className="text-xl border border-light-500 px-3 py-2 rounded-md hover:bg-amber-100 "
        onClick={onBuy}
        disabled={!isAvailable}
      >
        {isAvailable ? "Buy Now" : "Sold Out"}
      </button>
      <ul>
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </div>
  );
}

export default Products;
