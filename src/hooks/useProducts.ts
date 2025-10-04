import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  clearError,
  clearProducts,
  updateProductLocally,
  updateProductCount,
  selectProducts,
  selectProductsLoading,
  selectProductsError,
  selectLastFetched,
} from '../store/productSlice';
import { Product } from '../data/products';

// Typed selectors
export const useProducts = () => useSelector(selectProducts);
export const useProductsLoading = () => useSelector(selectProductsLoading);
export const useProductsError = () => useSelector(selectProductsError);
export const useLastFetched = () => useSelector(selectLastFetched);

// Custom hook for product actions
export const useProductActions = () => {
  const dispatch = useDispatch<AppDispatch>();

  const getProducts = useCallback(() => {
    return dispatch(fetchProducts());
  }, [dispatch]);

  const addProduct = useCallback((product: Omit<Product, 'id'>) => {
    return dispatch(createProduct(product));
  }, [dispatch]);

  const editProduct = useCallback((product: Product) => {
    return dispatch(updateProduct(product));
  }, [dispatch]);

  const removeProduct = useCallback((productId: number) => {
    return dispatch(deleteProduct(productId));
  }, [dispatch]);

  const clearProductError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const clearProductData = useCallback(() => {
    dispatch(clearProducts());
  }, [dispatch]);

  const updateProductLocal = useCallback((product: Product) => {
    dispatch(updateProductLocally(product));
  }, [dispatch]);

  const updateCount = useCallback((id: number, currentCount: number) => {
    dispatch(updateProductCount({ id, currentCount }));
  }, [dispatch]);

  return {
    getProducts,
    addProduct,
    editProduct,
    removeProduct,
    clearProductError,
    clearProductData,
    updateProductLocal,
    updateCount,
  };
};

// Combined hook for both state and actions
export const useProductStore = () => {
  const products = useProducts();
  const loading = useProductsLoading();
  const error = useProductsError();
  const lastFetched = useLastFetched();
  const actions = useProductActions();

  return {
    products,
    loading,
    error,
    lastFetched,
    ...actions,
  };
}; 