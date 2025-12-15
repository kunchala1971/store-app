import React from "react";
import { Increment, Decrement, Reset } from "./actions/actions";
import { useSelector, useDispatch } from "react-redux";
import ItemsList from "./ItemsList";
const Counter = () => {
  const dispatch = useDispatch();
  const { count, company } = useSelector((state) => state);
  return (
    <div>
      <h1>{company}</h1>
      <h1>Count:{count}</h1>
      <div>
        <button onClick={() => dispatch(Decrement())}>Decrement</button>
        <button onClick={() => dispatch(Reset())}>Reset</button>
        <button onClick={() => dispatch(Increment())}>Increment</button>
      </div>
     <ItemsList/>
    </div>
  );
};

export default Counter;
