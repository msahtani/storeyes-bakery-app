import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { fetchProducts, clearProducts } from '../store/slices/productSlice';
import { useEffect } from 'react';

export const useProducts = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { products, fetchLoading, editLoading, error } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
    return () => {
      dispatch(clearProducts());
    };
  }, [dispatch]);

  const refreshProducts = () => {
    dispatch(fetchProducts());
  };

  return {
    products,
    fetchLoading,
    editLoading,
    error,
    refreshProducts,
  };
}; 