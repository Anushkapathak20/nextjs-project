"use client";

import { Provider } from "react-redux";
import { store } from "./store/store";
import { LoaderProvider } from "./context/LoaderContext";

export default function Providers({ children }) {
  return (
    <Provider store={store}>
      <LoaderProvider>
        {children}
      </LoaderProvider>
    </Provider>
  );
}
