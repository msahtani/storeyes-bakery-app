import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import {
  addLostItem,
  removeLostItem,
  updateLostItemQuantity,
  clearLostReport,
  setLostItems,
  setLoading,
  setError,
  clearError,
  sendLostReport,
  selectLostItems,
  selectLostLoading,
  selectLostError,
  selectLostItemCount,
  selectLostTotalQuantity,
  LostItem,
} from '../store/lostSlice';

export const useLost = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Selectors
  const items = useSelector(selectLostItems);
  const loading = useSelector(selectLostLoading);
  const error = useSelector(selectLostError);
  const itemCount = useSelector(selectLostItemCount);
  const totalQuantity = useSelector(selectLostTotalQuantity);

  // Actions
  const addItem = (item: LostItem) => {
    dispatch(addLostItem(item));
  };

  const removeItem = (productId: number) => {
    dispatch(removeLostItem(productId));
  };

  const updateItemQuantity = (productId: number, quantity: number) => {
    dispatch(updateLostItemQuantity({ productId, quantity }));
  };

  const clearAll = () => {
    dispatch(clearLostReport());
  };

  const setItems = (items: LostItem[]) => {
    dispatch(setLostItems(items));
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

  const getItem = (productId: number): LostItem | undefined => {
    return items.find(item => item.productId === productId);
  };

  const addLostReport = (lostData: LostItem[]) => {
    return dispatch(sendLostReport(lostData));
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
    addLostReport,
    
    // Helper functions
    getItemQuantity,
    hasItem,
    getItem,
  };
};
