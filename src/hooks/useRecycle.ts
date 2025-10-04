import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import {
  addRecycleItem,
  removeRecycleItem,
  updateRecycleItemQuantity,
  clearRecycleReport,
  setRecycleItems,
  setLoading,
  setError,
  clearError,
  sendRecycleReport,
  selectRecycleItems,
  selectRecycleLoading,
  selectRecycleError,
  selectRecycleItemCount,
  selectRecycleTotalQuantity,
  RecycleItem,
} from '../store/recycleSlice';

export const useRecycle = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Selectors
  const items = useSelector(selectRecycleItems);
  const loading = useSelector(selectRecycleLoading);
  const error = useSelector(selectRecycleError);
  const itemCount = useSelector(selectRecycleItemCount);
  const totalQuantity = useSelector(selectRecycleTotalQuantity);

  // Actions
  const addItem = (item: RecycleItem) => {
    dispatch(addRecycleItem(item));
  };

  const removeItem = (productId: number) => {
    dispatch(removeRecycleItem(productId));
  };

  const updateItemQuantity = (productId: number, quantity: number) => {
    dispatch(updateRecycleItemQuantity({ productId, quantity }));
  };

  const clearAll = () => {
    dispatch(clearRecycleReport());
  };

  const setItems = (items: RecycleItem[]) => {
    dispatch(setRecycleItems(items));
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

  const getItem = (productId: number): RecycleItem | undefined => {
    return items.find(item => item.productId === productId);
  };

  const addRecycleReport = (recycleData: RecycleItem[]) => {
    return dispatch(sendRecycleReport(recycleData));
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
    addRecycleReport,
    
    // Helper functions
    getItemQuantity,
    hasItem,
    getItem,
  };
};


