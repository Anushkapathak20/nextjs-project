"use client";
import { useReducer, useEffect, useState } from "react";
const initialState = {
  products: [],
};
function reducer(state, action) {
  switch (action.type) {
    case "GET_PRODUCTS":
      return { products: action.payload };
    case "ADD_PRODUCT":
      return {
        products: [...state.products, action.payload],
      };
    case "DELETE_PRODUCT":
      return {
        products: state.products.filter(
          (item) => item.id !== action.payload
        ),
      };
    default:
      return state;
  }
}
export default function Products() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [title, setTitle] = useState("");
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=5")
      .then((res) => res.json())
      .then((data) =>
        dispatch({ type: "GET_PRODUCTS", payload: data.products })
      );
  }, []);
  const addProduct = () => {
    if (!title.trim()) return;
    dispatch({
      type: "ADD_PRODUCT",
      payload: { id: Date.now(), title },
    });
    setTitle("");
  };
  const deleteProduct = (id) => {
    dispatch({ type: "DELETE_PRODUCT", payload: id });
  };

  
  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter product"
      />
      <button onClick={addProduct}>Add</button>
      <ul>
        {state.products.map((item) => (
          <li key={item.id}>
            {item.title}
            <button onClick={() => deleteProduct(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
