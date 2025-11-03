import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { countA: 0, countB: 0 },
  reducers: {
    incrementA: (state) => {
      state.countA += 1;
    },
    decrementA: (state) => {
      state.countA -= 1;
    },
    incrementB: (state) => {
      state.countB += 1;
    },
    decrementB: (state) => {
      state.countB -= 1;
    },
  },
});

export const { incrementA, decrementA, incrementB, decrementB } =
  counterSlice.actions;
// console.log(counterSlice.actions.decrementA);
export default counterSlice.reducer;
