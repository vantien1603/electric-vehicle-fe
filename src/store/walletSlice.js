import { createSlice } from "@reduxjs/toolkit";

const walletSlice = createSlice({
  name: "wallet",
  initialState: {
    balance: 0,
  },
  reducers: {
    setBalance: (state, action) => {
      state.balance = action.payload;
    },
    resetWallet: (state) => {
      state.balance = 0;
    },
  },
});

export const { setBalance, resetWallet } = walletSlice.actions;
export default walletSlice.reducer;
