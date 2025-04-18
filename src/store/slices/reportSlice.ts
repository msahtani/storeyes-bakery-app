import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { Product } from '../../data/products';

interface ReportItem {
  productId: number;
  productName: string;
  currentCount: number;
  desiredCount: number;
}

interface Report {
  id: string;
  createdAt: string;
  items: ReportItem[];
}

interface ReportState {
  reports: Report[];
  loading: boolean;
  error: string | null;
}

const initialState: ReportState = {
  reports: [],
  loading: false,
  error: null,
};

export const fetchReports = createAsyncThunk(
  'reports/fetchReports',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/reports');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reports');
    }
  }
);

export const saveReport = createAsyncThunk(
  'reports/saveReport',
  async (products: Product[], { rejectWithValue }) => {
    try {
      const items = products
        .filter(product => product.currentCount !== -1)
        .map(product => ({
          productId: parseInt(product.id),
          currentCount: product.currentCount
        }));

      const report = {
        items
      };

      console.log('Sending report:', JSON.stringify(report, null, 2));
      const response = await api.post('/reports', report);
      console.log('Response:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('Save report error:', error.response?.data || error);
      return rejectWithValue(error.response?.data?.message || 'Failed to save report');
    }
  }
);

const reportSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    clearReports: (state) => {
      state.reports = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReports.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReports.fulfilled, (state, action) => {
        state.loading = false;
        state.reports = action.payload;
      })
      .addCase(fetchReports.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(saveReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveReport.fulfilled, (state, action) => {
        state.loading = false;
        state.reports.push(action.payload);
      })
      .addCase(saveReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearReports } = reportSlice.actions;
export default reportSlice.reducer; 