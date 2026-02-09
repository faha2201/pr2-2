import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  models: [
    { id: 1, name: "Mercedes-Benz S-Class", price: "от $110 000" },
    { id: 2, name: "Mercedes-Benz E-Class", price: "от $65 000" },
    { id: 3, name: "Mercedes-Benz G-Class", price: "от $140 000" },
  ],
};

const carSlice = createSlice({
  name: "cars",
  initialState,
  reducers: {},
});

export default carSlice.reducer;
