import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_URL, API_KEY } from "../config";
const initialState = {
  goods: [],
  loading: false,
  order: [],
  alertName: "",
  isBasketShow: false,
};
let alertTimeout;
export const fetchGoods = createAsyncThunk(
  "shop/fetchGoods",

  async function (arg, thunkAPI) {
    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: API_KEY,
        },
      });

      if (!response.ok) {
        throw new Error("Server Error");
      }

      const data = await response.json();
      return data.shop;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
export const showAlertWithTimeout = (name) => (dispatch) => {
  dispatch(showAlert(name));

  if (alertTimeout) {
    clearTimeout(alertTimeout);
  }

  alertTimeout = setTimeout(() => {
    dispatch(clearAlert());
    alertTimeout = null;
  }, 3000);
};

export const shopSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    toggleBasket: (state) => {
      state.isBasketShow = !state.isBasketShow;
    },
    clearAlert: (state) => {
      state.alertName = "";
    },
    showAlert: (state, action) => {
      state.alertName = action.payload;
    },
    addToOrder: (state, action) => {
      const item = action.payload;
      const itemIndex = state.order.findIndex(
        (orderItem) => orderItem.id === item.id,
      );
      if (itemIndex < 0) {
        const newItemProduct = {
          ...item,
          quantity: 1,
        };
        state.order.push(newItemProduct);
      } else {
        state.order[itemIndex].quantity += 1;
      }
    },
    removeFromOrder: (state, action) => {
      state.order = state.order.filter((item) => item.id !== action.payload);
    },

    increaseQuantity: (state, action) => {
      const item = state.order.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.order.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGoods.pending, (state) => {
        state.loading = true;
        
      })
      .addCase(fetchGoods.fulfilled, (state, action) => {
        state.loading = false;
        state.goods = action.payload;
      })
      .addCase(fetchGoods.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const shopReducer = shopSlice.reducer;
export const {
  toggleBasket,
  addToOrder,
  showAlert,
  clearAlert,
  removeFromOrder,
  increaseQuantity,
  decreaseQuantity,
} = shopSlice.actions;
