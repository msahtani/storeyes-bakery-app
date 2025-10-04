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
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchOrders } from '../../store/slices/orderSlice';
import { Order } from '../../data/orders';
import { formatDateGMT1 } from '../../utils/dateUtils';

interface OrderListModalProps {
  isVisible: boolean;
  onClose: () => void;
  onOrderSelect: (order: Order) => void;
}

export default function OrderListModal({
  isVisible,
  onClose,
  onOrderSelect,
}: OrderListModalProps) {
  const dispatch = useAppDispatch();
  const { orders, loading, error } = useAppSelector(state => state.orders);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  useEffect(() => {
    if (isVisible) {
      dispatch(fetchOrders());
      setSelectedDay(null); // Reset to allow auto-selection of first day
    }
  }, [isVisible, dispatch]);

  // Set first day as selected when orders are loaded
  useEffect(() => {
    if (orders.length > 0 && selectedDay === null) {
      const uniqueDays = orders.map(order => {
        const date = new Date(order.orderTime);
        return date.toISOString().split('T')[0];
      });
      const sortedDays = [...new Set(uniqueDays)].sort().reverse();
      if (sortedDays.length > 0) {
        setSelectedDay(sortedDays[0]);
      }
    }
  }, [orders, selectedDay]);

  const formatDate = (orderTime: string) => {
    return formatDateGMT1(orderTime);
  };

  const formatTime = (orderTime: string) => {
    const date = new Date(orderTime);
    return date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: 'Europe/Paris'
    });
  };

  // Get unique days from orders
  const getUniqueDays = () => {
    const days = orders.map(order => {
      const date = new Date(order.orderTime);
      return date.toISOString().split('T')[0]; // YYYY-MM-DD format
    });
    return [...new Set(days)].sort().reverse(); // Most recent first
  };

  // Format day for display
  const formatDayLabel = (dayString: string) => {
    const date = new Date(dayString + 'T12:00:00');
    return date.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', '');
  };

  // Filter orders by selected day
  const filteredOrders = selectedDay 
    ? orders.filter(order => {
        const orderDate = new Date(order.orderTime).toISOString().split('T')[0];
        return orderDate === selectedDay;
      })
    : orders;

  const handleOrderPress = (order: Order) => {
    onOrderSelect(order);
    onClose();
  };

  const renderOrderItem = ({ item }: { item: Order }) => {
    const itemCount = item.items?.length || 0;
    const totalQuantity = item.items?.reduce((sum, orderItem) => sum + orderItem.quantity, 0) || 0;

    return (
      <TouchableOpacity 
        style={styles.orderItem}
        onPress={() => handleOrderPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.orderHeader}>
          <View style={styles.orderInfo}>
            <Text style={styles.orderDate}>{formatDate(item.orderTime)}</Text>
            <Text style={styles.orderTime}>{formatTime(item.orderTime)}</Text>
            <Text style={styles.orderManager}>Par: {item.manager}</Text>
          </View>
          <View style={styles.orderStats}>
            <Text style={styles.statsText}>{itemCount} produit{itemCount > 1 ? 's' : ''}</Text>
            <Text style={styles.statsText}>Qté: {totalQuantity}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.container}>
          <View style={styles.modalContent}>
            <View style={styles.header}>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="#007AFF" />
              </TouchableOpacity>
              <Text style={styles.title}>Liste des Commandes</Text>
              <TouchableOpacity 
                onPress={() => dispatch(fetchOrders())} 
                style={styles.refreshButton}
                disabled={loading}
              >
                <Ionicons name="refresh" size={24} color="#007AFF" />
              </TouchableOpacity>
            </View>

            {!loading && !error && orders.length > 0 && (
              <View style={styles.daySelector}>
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.dayScrollContent}
                >
                  {getUniqueDays().map((day) => (
                    <TouchableOpacity
                      key={day}
                      style={[
                        styles.dayButton,
                        selectedDay === day && styles.selectedDayButton
                      ]}
                      onPress={() => setSelectedDay(day)}
                    >
                      <Text style={[
                        styles.dayButtonText,
                        selectedDay === day && styles.selectedDayButtonText
                      ]}>
                        {formatDayLabel(day)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}

            <View style={styles.content}>
              {loading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color="#007AFF" />
                  <Text style={styles.loadingText}>Chargement des commandes...</Text>
                </View>
              ) : error ? (
                <View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={48} color="#EF4444" />
                  <Text style={styles.errorText}>Erreur : {error}</Text>
                  <TouchableOpacity 
                    style={styles.retryButton}
                    onPress={() => dispatch(fetchOrders())}
                  >
                    <Text style={styles.retryButtonText}>Réessayer</Text>
                  </TouchableOpacity>
                </View>
              ) : filteredOrders.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Ionicons name="document-outline" size={48} color="#9CA3AF" />
                  <Text style={styles.emptyText}>
                    {orders.length === 0 ? 'Aucune commande trouvée' : 'Aucune commande pour ce jour'}
                  </Text>
                  <Text style={styles.emptySubtext}>
                    {orders.length === 0 
                      ? 'Les commandes créées apparaîtront ici'
                      : 'Essayez de sélectionner un autre jour'}
                  </Text>
                </View>
              ) : (
                <FlatList
                  data={filteredOrders}
                  renderItem={renderOrderItem}
                  keyExtractor={item => item.id.toString()}
                  style={styles.ordersList}
                  showsVerticalScrollIndicator={false}
                />
              )}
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
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
    minHeight: '60%',
  },
  modalContent: {
    flex: 1,
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  closeButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  refreshButton: {
    padding: 4,
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6B7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    marginVertical: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 20,
    paddingVertical: 10,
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
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  ordersList: {
    flex: 1,
  },
  orderItem: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderInfo: {
    flex: 1,
  },
  orderDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  orderTime: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  orderManager: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  orderStats: {
    alignItems: 'flex-end',
  },
  statsText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  daySelector: {
    paddingVertical: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  dayScrollContent: {
    marginVertical: 10,
    gap: 6,
  },
  dayButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minWidth: 70,
    alignItems: 'center',
  },
  selectedDayButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  dayButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  selectedDayButtonText: {
    color: '#FFFFFF',
  },
});