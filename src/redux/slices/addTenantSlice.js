import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASEURL } from "../../constants";

// Dynamic API call to add tenant
export const addTenant = createAsyncThunk(
  "tenant/addTenant",
  async (tenantData, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      for (const key in tenantData) {
        formData.append(key, tenantData[key]);
      }
      const response = await axios.post(`${BASEURL}9491/api/v1/tenants/register`, formData, {
        headers: {  },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error adding tenant");
    }
  }
);

const tenantSlice = createSlice({
  name: "tenant",
  initialState: {
    tenants: [],
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    resetState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTenant.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addTenant.fulfilled, (state, action) => {
        state.loading = false;
        state.tenants.push(action.payload);
        state.success = true;
      })
      .addCase(addTenant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetState } = tenantSlice.actions;
export default tenantSlice.reducer;
