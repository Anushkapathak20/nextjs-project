"use client";
import { useContext, useEffect, useState } from "react";
import { LoaderContext } from "../context/LoaderContext";

export default function LoaderExample() {
  const { loading, setLoading } = useContext(LoaderContext);
  const [data, setData] = useState([]);

  useEffect(() => {
    setLoading(true);

    fetch("https://dummyjson.com/products?limit=5")
      .then((res) => res.json())
      .then((result) => {
        setData(result.products);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Loader Example</h2>

      {loading && <p>Loading...</p>}

      {data.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </div>
  );
}
