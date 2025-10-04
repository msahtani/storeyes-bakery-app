import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../api/axios';

// Define the recycle item interface
export interface RecycleItem {
  productId: number;
  quantity: number;
}

// Define the state interface
interface RecycleState {
  items: RecycleItem[];
  loading: boolean;
  error: string | null;
}

// Async thunk for sending recycle report to API
export const sendRecycleReport = createAsyncThunk(
  'recycle/sendRecycleReport',
  async (recycleData: RecycleItem[], { rejectWithValue }) => {
    try {
      const response = await api.post('/recycle', recycleData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to send recycle report'
      );
    }
  }
);

// Initial state
const initialState: RecycleState = {
  items: [],
  loading: false,
  error: null,
};

// Recycle slice
const recycleSlice = createSlice({
  name: 'recycle',
  initialState,
  reducers: {
    // Add a new item to the recycle report
    addRecycleItem: (state, action: PayloadAction<RecycleItem>) => {
      const existingItem = state.items.find(item => item.productId === action.payload.productId);
      if (existingItem) {
        // If item exists, update the quantity
        existingItem.quantity = action.payload.quantity;
      } else {
        // If item doesn't exist, add it
        state.items.push(action.payload);
      }
    },

    // Remove an item from the recycle report
    removeRecycleItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.productId !== action.payload);
    },

    // Update the quantity of an existing item
    updateRecycleItemQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const item = state.items.find(item => item.productId === action.payload.productId);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },

    // Clear all items from the recycle report
    clearRecycleReport: (state) => {
      state.items = [];
    },

    // Set the entire recycle report items list
    setRecycleItems: (state, action: PayloadAction<RecycleItem[]>) => {
      state.items = action.payload;
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Set error state
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Send recycle report
    builder
      .addCase(sendRecycleReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendRecycleReport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // Optionally clear the recycle report after successful send
        state.items = [];
      })
      .addCase(sendRecycleReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const {
  addRecycleItem,
  removeRecycleItem,
  updateRecycleItemQuantity,
  clearRecycleReport,
  setRecycleItems,
  setLoading,
  setError,
  clearError,
} = recycleSlice.actions;

// Export selectors
export const selectRecycleItems = (state: { recycle: RecycleState }) => state.recycle.items;
export const selectRecycleLoading = (state: { recycle: RecycleState }) => state.recycle.loading;
export const selectRecycleError = (state: { recycle: RecycleState }) => state.recycle.error;
export const selectRecycleItemCount = (state: { recycle: RecycleState }) => state.recycle.items.length;
export const selectRecycleTotalQuantity = (state: { recycle: RecycleState }) => 
  state.recycle.items.reduce((total, item) => total + item.quantity, 0);

// Export reducer
export default recycleSlice.reducer;

