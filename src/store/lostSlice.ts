import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../api/axios';

// Define the lost item interface
export interface LostItem {
  productId: number;
  quantity: number;
}

// Define the state interface
interface LostState {
  items: LostItem[];
  loading: boolean;
  error: string | null;
}

// Async thunk for sending lost report to API
export const sendLostReport = createAsyncThunk(
  'lost/sendLostReport',
  async (lostData: LostItem[], { rejectWithValue }) => {
    try {
      const response = await api.post('/lost', lostData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to send lost report'
      );
    }
  }
);

// Initial state
const initialState: LostState = {
  items: [],
  loading: false,
  error: null,
};

// Lost slice
const lostSlice = createSlice({
  name: 'lost',
  initialState,
  reducers: {
    // Add a new item to the lost report
    addLostItem: (state, action: PayloadAction<LostItem>) => {
      const existingItem = state.items.find(item => item.productId === action.payload.productId);
      if (existingItem) {
        // If item exists, update the quantity
        existingItem.quantity = action.payload.quantity;
      } else {
        // If item doesn't exist, add it
        state.items.push(action.payload);
      }
    },

    // Remove an item from the lost report
    removeLostItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.productId !== action.payload);
    },

    // Update the quantity of an existing item
    updateLostItemQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const item = state.items.find(item => item.productId === action.payload.productId);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },

    // Clear all items from the lost report
    clearLostReport: (state) => {
      state.items = [];
    },

    // Set the entire lost report items list
    setLostItems: (state, action: PayloadAction<LostItem[]>) => {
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
    // Send lost report
    builder
      .addCase(sendLostReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendLostReport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // Optionally clear the lost report after successful send
        state.items = [];
      })
      .addCase(sendLostReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const {
  addLostItem,
  removeLostItem,
  updateLostItemQuantity,
  clearLostReport,
  setLostItems,
  setLoading,
  setError,
  clearError,
} = lostSlice.actions;

// Export selectors
export const selectLostItems = (state: { lost: LostState }) => state.lost.items;
export const selectLostLoading = (state: { lost: LostState }) => state.lost.loading;
export const selectLostError = (state: { lost: LostState }) => state.lost.error;
export const selectLostItemCount = (state: { lost: LostState }) => state.lost.items.length;
export const selectLostTotalQuantity = (state: { lost: LostState }) => 
  state.lost.items.reduce((total, item) => total + item.quantity, 0);

// Export reducer
export default lostSlice.reducer;
