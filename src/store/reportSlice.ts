import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../api/axios';

// Define the report item interface
export interface ReportItem {
  productId: number;
  quantity: number;
}

// Define the state interface
interface ReportState {
  items: ReportItem[];
  loading: boolean;
  error: string | null;
}

// Async thunk for sending report to API
export const sendReport = createAsyncThunk(
  'report/sendReport',
  async (reportData: ReportItem[], { rejectWithValue }) => {
    try {
      const response = await api.post('/reports', reportData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to send report'
      );
    }
  }
);

// Initial state
const initialState: ReportState = {
  items: [],
  loading: false,
  error: null,
};

// Report slice
const reportSlice = createSlice({
  name: 'report',
  initialState,
  reducers: {
    // Add a new item to the report
    addReportItem: (state, action: PayloadAction<ReportItem>) => {
      const existingItem = state.items.find(item => item.productId === action.payload.productId);
      if (existingItem) {
        // If item exists, update the quantity
        existingItem.quantity = action.payload.quantity;
      } else {
        // If item doesn't exist, add it
        state.items.push(action.payload);
      }
    },

    // Remove an item from the report
    removeReportItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.productId !== action.payload);
    },

    // Update the quantity of an existing item
    updateReportItemQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const item = state.items.find(item => item.productId === action.payload.productId);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },

    // Clear all items from the report
    clearReport: (state) => {
      state.items = [];
    },

    // Set the entire report items list
    setReportItems: (state, action: PayloadAction<ReportItem[]>) => {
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
    // Send report
    builder
      .addCase(sendReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendReport.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // Optionally clear the report after successful send
        state.items = [];
      })
      .addCase(sendReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const {
  addReportItem,
  removeReportItem,
  updateReportItemQuantity,
  clearReport,
  setReportItems,
  setLoading,
  setError,
  clearError,
} = reportSlice.actions;

// Export selectors
export const selectReportItems = (state: { report: ReportState }) => state.report.items;
export const selectReportLoading = (state: { report: ReportState }) => state.report.loading;
export const selectReportError = (state: { report: ReportState }) => state.report.error;
export const selectReportItemCount = (state: { report: ReportState }) => state.report.items.length;
export const selectReportTotalQuantity = (state: { report: ReportState }) => 
  state.report.items.reduce((total, item) => total + item.quantity, 0);

// Export reducer
export default reportSlice.reducer;
