import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../api/axios';

// Define the reste item interface
export interface ResteItem {
  productId: number;
  quantity: number;
}

// Define the state interface
interface ResteState {
  items: ResteItem[];
  loading: boolean;
  error: string | null;
}

// Async thunk for sending reste report to API
export const sendResteReport = createAsyncThunk(
  'reste/sendResteReport',
  async (resteData: ResteItem[], { rejectWithValue }) => {
    try {
      const response = await api.post('/reste-boutique', resteData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to send reste report'
      );
    }
  }
);

// Initial state
const initialState: ResteState = {
  items: [],
  loading: false,
  error: null,
};

// Reste slice
const resteSlice = createSlice({
  name: 'reste',
  initialState,
  reducers: {
    // Add a new item to the reste report
    addResteItem: (state, action: PayloadAction<ResteItem>) => {
      const existingItem = state.items.find(item => item.productId === action.payload.productId);
      if (existingItem) {
        // If item exists, update the quantity
        existingItem.quantity = action.payload.quantity;
      } else {
        // If item doesn't exist, add it
        state.items.push(action.payload);
      }
    },

    // Remove an item from the reste report
    removeResteItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.productId !== action.payload);
    },

    // Update the quantity of an existing item
    updateResteItemQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const item = state.items.find(item => item.productId === action.payload.productId);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },

    // Clear all items from the reste report
    clearResteReport: (state) => {
      state.items = [];
    },

    // Set the entire reste report items list
    setResteItems: (state, action: PayloadAction<ResteItem[]>) => {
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
    // Send reste report
    builder
      .addCase(sendResteReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendResteReport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // Optionally clear the reste report after successful send
        state.items = [];
      })
      .addCase(sendResteReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const {
  addResteItem,
  removeResteItem,
  updateResteItemQuantity,
  clearResteReport,
  setResteItems,
  setLoading,
  setError,
  clearError,
} = resteSlice.actions;

// Export selectors
export const selectResteItems = (state: { reste: ResteState }) => state.reste.items;
export const selectResteLoading = (state: { reste: ResteState }) => state.reste.loading;
export const selectResteError = (state: { reste: ResteState }) => state.reste.error;
export const selectResteItemCount = (state: { reste: ResteState }) => state.reste.items.length;
export const selectResteTotalQuantity = (state: { reste: ResteState }) => 
  state.reste.items.reduce((total, item) => total + item.quantity, 0);

// Export reducer
export default resteSlice.reducer;

