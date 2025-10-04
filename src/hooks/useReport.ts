import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import {
  addReportItem,
  removeReportItem,
  updateReportItemQuantity,
  clearReport,
  setReportItems,
  setLoading,
  setError,
  clearError,
  sendReport,
  selectReportItems,
  selectReportLoading,
  selectReportError,
  selectReportItemCount,
  selectReportTotalQuantity,
  ReportItem,
} from '../store/reportSlice';

export const useReport = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Selectors
  const items = useSelector(selectReportItems);
  const loading = useSelector(selectReportLoading);
  const error = useSelector(selectReportError);
  const itemCount = useSelector(selectReportItemCount);
  const totalQuantity = useSelector(selectReportTotalQuantity);

  // Actions
  const addItem = (item: ReportItem) => {
    dispatch(addReportItem(item));
  };

  const removeItem = (productId: number) => {
    dispatch(removeReportItem(productId));
  };

  const updateItemQuantity = (productId: number, quantity: number) => {
    dispatch(updateReportItemQuantity({ productId, quantity }));
  };

  const clearAll = () => {
    dispatch(clearReport());
  };

  const setItems = (items: ReportItem[]) => {
    dispatch(setReportItems(items));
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

  const getItem = (productId: number): ReportItem | undefined => {
    return items.find(item => item.productId === productId);
  };

  const addReport = (reportData: ReportItem[]) => {
    return dispatch(sendReport(reportData));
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
    addReport,
    
    // Helper functions
    getItemQuantity,
    hasItem,
    getItem,
  };
};
