"use client";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchQuotes } from "../store/quotesSlice";

export default function Quotes() {
  const dispatch = useDispatch();
  const quotes = useSelector((state) => state.quotes.quotes);

  useEffect(() => {
    dispatch(fetchQuotes());
  }, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quotes</h2>

      {quotes.slice(0, 5).map((q) => (
        <p key={q.id}>
          "{q.quote}" — {q.author}
        </p>
      ))}
    </div>
  );
}
