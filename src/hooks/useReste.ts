import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import {
  addResteItem,
  removeResteItem,
  updateResteItemQuantity,
  clearResteReport,
  setResteItems,
  setLoading,
  setError,
  clearError,
  sendResteReport,
  selectResteItems,
  selectResteLoading,
  selectResteError,
  selectResteItemCount,
  selectResteTotalQuantity,
  ResteItem,
} from '../store/resteSlice';

export const useReste = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Selectors
  const items = useSelector(selectResteItems);
  const loading = useSelector(selectResteLoading);
  const error = useSelector(selectResteError);
  const itemCount = useSelector(selectResteItemCount);
  const totalQuantity = useSelector(selectResteTotalQuantity);

  // Actions
  const addItem = (item: ResteItem) => {
    dispatch(addResteItem(item));
  };

  const removeItem = (productId: number) => {
    dispatch(removeResteItem(productId));
  };

  const updateItemQuantity = (productId: number, quantity: number) => {
    dispatch(updateResteItemQuantity({ productId, quantity }));
  };

  const clearAll = () => {
    dispatch(clearResteReport());
  };

  const setItems = (items: ResteItem[]) => {
    dispatch(setResteItems(items));
  };

  const setLoadingState = (loading: boolean) => {
    dispatch(setLoading(loading));
  };

  const setErrorState = (error: string | null) => {
    dispatch(setError(error));
  };

  const clearErrorState = () => {
    dispatch(clearError());
  };

  // Helper functions
  const getItemQuantity = (productId: number): number => {
    const item = items.find(item => item.productId === productId);
    return item ? item.quantity : 0;
  };

  const hasItem = (productId: number): boolean => {
    return items.some(item => item.productId === productId);
  };

  const getItem = (productId: number): ResteItem | undefined => {
    return items.find(item => item.productId === productId);
  };

  const addResteReport = (resteData: ResteItem[]) => {
    return dispatch(sendResteReport(resteData));
  };

  return {
    // State
    items,
    loading,
    error,
    itemCount,
    totalQuantity,
    
    // Actions
    addItem,
    removeItem,
    updateItemQuantity,
    clearAll,
    setItems,
    setLoadingState,
    setErrorState,
    clearErrorState,
    addResteReport,
    
    // Helper functions
    getItemQuantity,
    hasItem,
    getItem,
  };
};


