import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  portfolio: {},       // { BTC: { qty, avgPrice }, ETH: {...} }
  history: [],         // [{type:'BUY', symbol:'BTC', qty, price, time}, ...]
  status: 'idle',
  error: null,
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    // Add a transaction (buy/sell)
    addFill: (state, action) => {
      const { type, symbol, qty, price, time = Date.now() } = action.payload;

      // Add to history (latest first)
      state.history.unshift({ type, symbol, qty, price, time });

      // Keep history capped (optional: last 500)
      if (state.history.length > 500) {
        state.history.pop();
      }

      // BUY logic
      if (type === 'BUY') {
        const prev = state.portfolio[symbol] || { qty: 0, avgPrice: 0 };
        const newQty = prev.qty + qty;
        const newAvgPrice =
          newQty === 0
            ? 0
            : (prev.qty * prev.avgPrice + qty * price) / newQty;

        state.portfolio[symbol] = {
          qty: newQty,
          avgPrice: newAvgPrice,
        };
      }

      // SELL logic
      if (type === 'SELL') {
        const prev = state.portfolio[symbol];
        if (prev) {
          // Prevent overselling
          if (qty > prev.qty) {
            state.error = `Not enough ${symbol} to sell`;
            return;
          }

          const newQty = prev.qty - qty;

          if (newQty <= 0) {
            // Remove coin if all sold
            delete state.portfolio[symbol];
          } else {
            state.portfolio[symbol] = {
              ...prev,
              qty: newQty,
            };
          }
        } else {
          state.error = `No holdings found for ${symbol}`;
        }
      }
    },

    // Replace full portfolio (useful for API sync)
    setPortfolio: (state, action) => {
      state.portfolio = { ...action.payload };
    },

    // Reset everything (on logout)
    resetTransactions: () => ({ ...initialState }),
  },
});

export const { addFill, setPortfolio, resetTransactions } =
  transactionSlice.actions;

export default transactionSlice.reducer;
