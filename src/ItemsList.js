import React from "react";
import { useSelector } from "react-redux";
const ItemsList = () => {
  const { items } = useSelector((state) => state);
  return (
    <div>
      <u>
        {items.map((item) => {
          return (
            <li key={item.id}>
              {item.id}--{item.name}--{item.price}
            </li>
          );
        })}
      </u>
    </div>
  );
};

export default ItemsList;
