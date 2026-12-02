import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App.jsx";
import { store } from "./Redux/store.js";
import { TradeProvider } from "./context/TradeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <TradeProvider>
        <App />
      </TradeProvider>
    </Provider>
  </StrictMode>
);
