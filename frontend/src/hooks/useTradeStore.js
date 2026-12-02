import { useContext } from "react";
import { TradeContext } from "../context/tradeContextObject";

export function useTradeStore() {
  const ctx = useContext(TradeContext);
  if (!ctx) {
    throw new Error("useTradeStore must be used inside a <TradeProvider>.");
  }
  return ctx;
}
