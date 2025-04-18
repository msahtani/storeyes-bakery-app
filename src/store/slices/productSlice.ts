import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { Product } from '../../data/products';

interface ProductState {
  products: Product[];
  fetchLoading: boolean;
  editLoading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  fetchLoading: false,
  editLoading: false,
  error: null,
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/products');
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch products');
    }
  }
);

export const addProduct = createAsyncThunk(
  'products/addProduct',
  async (product: Omit<Product, 'id'>, { rejectWithValue }) => {
    try {
      const response = await api.post('/products', product);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add product');
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, name, desiredCount, price, hidden }: { 
    id: string; 
    name: string; 
    desiredCount: number; 
    price: number;
    hidden: boolean;
  }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/products/${id}`, { name, desiredCount, price, hidden });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update product');
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProducts: (state) => {
      state.products = [];
      state.error = null;
    },
    updateProductCount: (state, action) => {
      const { productId, currentCount } = action.payload;
      const product = state.products.find(p => p.id === productId);
      if (product) {
        product.currentCount = currentCount;
      }
    },
    resetAllCounts: (state) => {
      state.products = state.products.map(product => ({
        ...product,
        currentCount: product.desiredCount
      }));
    },
    updateProductOptimistically: (state, action) => {
      const { id, name, desiredCount, price, hidden } = action.payload;
      const product = state.products.find(p => p.id === id);
      if (product) {
        product.name = name;
        product.desiredCount = desiredCount;
        product.price = price;
        product.hidden = hidden;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.fetchLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.products = action.payload.map(
          (product: Product) => ({
            ...product,
            currentCount: product.desiredCount
          }));
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload as string;
      })
      .addCase(addProduct.pending, (state) => {
        state.editLoading = true;
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.editLoading = false;
        state.products.push(action.payload);
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.editLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProduct.pending, (state, action) => {
        state.editLoading = true;
        state.error = null;
        const { id, name, desiredCount, price, hidden } = action.meta.arg;
        const product = state.products.find(p => p.id === id);
        if (product) {
          product.name = name;
          product.desiredCount = desiredCount;
          product.price = price;
          product.hidden = hidden;
        }
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.editLoading = false;
        const index = state.products.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.products[index] = action.payload;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.editLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearProducts, updateProductCount, resetAllCounts, updateProductOptimistically } = productSlice.actions;
export default productSlice.reducer; 