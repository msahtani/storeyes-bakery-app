import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchOrdersByDaysOffset, clearRetrieveOrders, loadOrderCounts } from '../../store/slices/orderSlice';
import { Order } from '../../data/orders';
import { formatDateGMT1 } from '../../utils/dateUtils';
import { formatOrderTime } from '../../utils/timeUtils';

interface RetrieveOrdersModalProps {
  isVisible: boolean;
  onClose: () => void;
  onOrderSelect: (order: Order) => void;
  daysOffset: number;
  dateLabel: string;
}

export default function RetrieveOrdersModal({
  isVisible,
  onClose,
  onOrderSelect,
  daysOffset,
  dateLabel,
}: RetrieveOrdersModalProps) {
  console.log('🎯 RetrieveOrdersModal Props:', {
    isVisible,
    daysOffset,
    dateLabel,
    onClose: typeof onClose,
    onOrderSelect: typeof onOrderSelect
  });
  const dispatch = useAppDispatch();
  const { retrieveOrders: orders, retrieveLoading: loading, retrieveError: error } = useAppSelector(state => state.orders);
  
  // Debug the entire orders state
  const fullOrdersState = useAppSelector(state => state.orders);
  console.log('🔍 Full Orders State:', {
    mainOrders: fullOrdersState.orders?.length || 0,
    mainLoading: fullOrdersState.loading,
    mainError: fullOrdersState.error,
    retrieveOrders: fullOrdersState.retrieveOrders?.length || 0,
    retrieveLoading: fullOrdersState.retrieveLoading,
    retrieveError: fullOrdersState.retrieveError,
    fullState: fullOrdersState
  });

  useEffect(() => {
    console.log('🔍 RetrieveOrdersModal useEffect:', { 
      isVisible, 
      daysOffset, 
      dateLabel,
      currentOrders: orders?.length || 0,
      loading,
      error 
    });
    
    if (isVisible && daysOffset !== undefined) {
      console.log('📡 Dispatching fetchOrdersByDaysOffset with daysOffset:', daysOffset);
      dispatch(fetchOrdersByDaysOffset(daysOffset));
    } else if (!isVisible) {
      console.log('🧹 Modal closed, clearing retrieve orders');
      dispatch(clearRetrieveOrders());
    }
  }, [isVisible, daysOffset]);

  // Monitor state changes
  useEffect(() => {
    console.log('📊 State Change Detected:', {
      orders: orders?.length || 0,
      loading,
      error,
      timestamp: new Date().toISOString()
    });
  }, [orders, loading, error]);

  // Use the shared time formatting utility
  const formatTime = (orderTime: string) => {
    return formatOrderTime(orderTime);
  };

  const renderOrderItem = ({ item }: { item: Order }) => {
    console.log('🎯 Rendering order item:', {
      id: item.id,
      orderTime: item.orderTime,
      manager: item.manager,
      itemsCount: item.items?.length || 0
    });
    
    const handleOrderSelect = () => {
      console.log('📦 ===== ORDER SELECTION STARTED =====');
      console.log('📦 Order selected, loading counts:', {
        orderId: item.id,
        items: item.items,
        orderTime: item.orderTime,
        itemsCount: item.items?.length || 0,
        timestamp: new Date().toISOString()
      });
      
      // Log each item in detail
      if (item.items && item.items.length > 0) {
        console.log('📦 Order items details:');
        item.items.forEach((orderItem: any, index: number) => {
          console.log(`📦   [${index + 1}] Product ID: ${orderItem.productId}, Quantity: ${orderItem.quantity}, Name: ${orderItem.productName || 'Unknown'}`);
        });
      } else {
        console.log('❌ No items in selected order!');
      }
      
      // Dispatch action to load the order counts and time into the store
      console.log('📡 Dispatching loadOrderCounts...');
      dispatch(loadOrderCounts({
        items: item.items,
        orderTime: item.orderTime
      }));
      console.log('✅ loadOrderCounts dispatched');
      
      // Call the original onOrderSelect callback
      console.log('📞 Calling onOrderSelect callback...');
      onOrderSelect(item);
      console.log('📦 ===== ORDER SELECTION COMPLETED =====');
    };
    
    return (
      <TouchableOpacity
        style={styles.orderItem}
        onPress={handleOrderSelect}
        activeOpacity={0.7}
      >
        <View style={styles.orderHeader}>
          <Text style={styles.orderTime}>{formatTime(item.orderTime)}</Text>
          <Text style={styles.orderManager}>{item.manager}</Text>
        </View>
        <View style={styles.orderDetails}>
          <Text style={styles.orderItems}>
            {item.items?.length || 0} article{(item.items?.length || 0) > 1 ? 's' : ''}
          </Text>
          <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={() => {
        dispatch(clearRetrieveOrders());
        onClose();
      }}
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.container}>
          <View style={styles.modalContent}>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => {
                dispatch(clearRetrieveOrders());
                onClose();
              }} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="#007AFF" />
              </TouchableOpacity>
              <Text style={styles.title}>Commandes du {dateLabel} ({orders?.length || 0})</Text>
              <TouchableOpacity 
                onPress={() => dispatch(fetchOrdersByDaysOffset(daysOffset))} 
                style={styles.refreshButton}
                disabled={loading}
              >
                <Ionicons name="refresh" size={24} color="#007AFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.content}>
              {(() => {
                console.log('🎨 UI Render State:', { 
                  loading, 
                  error, 
                  ordersLength: orders?.length || 0,
                  orders: orders?.slice(0, 2) // Log first 2 orders for debugging
                });
                
                if (loading) {
                  return (
                    <View style={styles.loadingContainer}>
                      <ActivityIndicator size="large" color="#007AFF" />
                      <Text style={styles.loadingText}>Chargement des commandes...</Text>
                    </View>
                  );
                } else if (error) {
                  return (
                    <View style={styles.errorContainer}>
                      <Ionicons name="alert-circle" size={48} color="#EF4444" />
                      <Text style={styles.errorText}>Erreur : {error}</Text>
                      <TouchableOpacity 
                        style={styles.retryButton}
                        onPress={() => dispatch(fetchOrdersByDaysOffset(daysOffset))}
                      >
                        <Text style={styles.retryButtonText}>Réessayer</Text>
                      </TouchableOpacity>
                    </View>
                  );
                } else if (!orders || orders.length === 0) {
                  return (
                    <View style={styles.emptyContainer}>
                      <Ionicons name="document-outline" size={48} color="#9CA3AF" />
                      <Text style={styles.emptyText}>Aucune commande trouvée</Text>
                      <Text style={styles.emptySubtext}>
                        Aucune commande n'a été créée pour cette date
                      </Text>
                    </View>
                  );
                } else {
                  console.log('🎯 Rendering FlatList with', orders.length, 'orders');
                  return (
                    <FlatList
                      data={orders}
                      renderItem={renderOrderItem}
                      keyExtractor={item => item.id.toString()}
                      style={styles.ordersList}
                      contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
                      showsVerticalScrollIndicator={false}
                      bounces={false}
                      removeClippedSubviews={false}
                    />
                  );
                }
              })()}
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    minHeight: '60%',
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  closeButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
    textAlign: 'center',
  },
  refreshButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 16,
    minHeight: 200,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  errorText: {
    marginTop: 16,
    fontSize: 16,
    color: '#EF4444',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
  emptySubtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  ordersList: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingVertical: 8,
  },
  orderItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: 80,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderTime: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  orderManager: {
    fontSize: 14,
    color: '#6B7280',
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderItems: {
    fontSize: 14,
    color: '#6B7280',
  },
}); 