import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, FlatList, ActivityIndicator, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Product } from '../data/products';
import { Report } from '../data/reports';
import EditCountModal from '../components/modals/EditCountModal';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts, updateProductCount, resetAllCounts } from '../store/slices/productSlice';
import { saveReport, fetchTodaysReport } from '../store/slices/reportSlice';
import { Ionicons } from '@expo/vector-icons';

type AddReportScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'AddReport'>;

export default function AddReportScreen() {
  const navigation = useNavigation<AddReportScreenNavigationProp>();
  const dispatch = useAppDispatch();
  const { products: inventory, fetchLoading: loading, error } = useAppSelector(state => state.products);
  const { reports: todaysReport, loading: todaysReportLoading } = useAppSelector(state => state.reports);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [showOnlyDifferences, setShowOnlyDifferences] = useState(false);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  useEffect(() => {
    if (inventory.length === 0) {
      dispatch(fetchProducts());
    }
    dispatch(fetchTodaysReport());
  }, [dispatch, inventory.length]);

  useEffect(() => {
    if (todaysReport && todaysReport[0]?.items) {
      todaysReport[0].items.forEach(item => {
        dispatch(updateProductCount({
          productId: item.productId.toString(),
          currentCount: item.currentCount
        }));
      });
    }
  }, [dispatch, todaysReport]);

  const handleSaveReport = () => {
    // TODO: Implement saving the report
    console.log('Saving report');
    navigation.goBack();
  };

  const handleItemPress = (product: Product) => {
    setSelectedProduct(product);
    setIsModalVisible(true);
  };

  const handleSaveCount = (newCount: number) => {
    if (selectedProduct) {
      dispatch(updateProductCount({
        productId: selectedProduct.id,
        currentCount: newCount
      }));
      setSelectedProduct({ ...selectedProduct, currentCount: newCount });
    }
  };

  const handleProductChange = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleResetCounts = () => {
    dispatch(resetAllCounts());
  };

  const filteredInventory = [...(showOnlyDifferences
    ? inventory.filter(product => 
        product.currentCount !== -1 && 
        product.currentCount !== product.desiredCount
      )
    : inventory)].sort((a, b) => {
      const idA = parseInt(a.id);
      const idB = parseInt(b.id);
      return idA - idB;
    });

  const renderItem = ({ item }: { item: Product }) => {
    const formattedCount = item.currentCount === -1 
      ? '--'
      : item.currentCount === item.desiredCount
        ? `${item.currentCount}`
        : `${item.currentCount} (${item.currentCount - item.desiredCount > 0 ? '+' : ''}${item.currentCount - item.desiredCount})`;
    const countColor = item.currentCount === -1 
      ? '#6B7280' 
      : item.currentCount === item.desiredCount
        ? '#3B82F6'
        : item.currentCount < item.desiredCount
          ? '#EF4444'
          : '#10B981';

    return (
      <TouchableOpacity style={styles.row} onPress={() => handleItemPress(item)}>
        <Text style={styles.productName}>{item.name}</Text>
        <View style={styles.countContainer}>
          <Text style={[styles.countText, { color: countColor }]}>{formattedCount}</Text>
          <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
        </View>
      </TouchableOpacity>
    );
  };

  const handleSave = async () => {
    try {
      // Filter inventory to only include items with count differences
      const itemsWithDifferences = inventory.filter(product => 
        product.currentCount !== -1 && 
        product.currentCount !== product.desiredCount
      );
      
      await dispatch(saveReport(itemsWithDifferences)).unwrap();
      navigation.goBack();
    } catch (error) {
      console.error('Save report error:', error);
      Alert.alert('Error', 'Failed to save report. Please try again.');
    }
  };

  const allCountsSet = inventory.every(product => product.currentCount !== -1);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Inventory Report</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.resetButton]} 
            onPress={handleResetCounts}
          >
            <Ionicons name="refresh" size={24} color="#007AFF" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, showOnlyDifferences ? styles.filterButtonActive : styles.filterButton]} 
            onPress={() => setShowOnlyDifferences(!showOnlyDifferences)}
          >
            <Ionicons name={showOnlyDifferences ? "eye" : "eye-off"} size={24} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.date}>{currentDate}</Text>
      
      <View style={styles.formContainer}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>Loading products...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error: {error}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={() => dispatch(fetchProducts())}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : filteredInventory.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              {showOnlyDifferences 
                ? "No products with count differences" 
                : "No products available"}
            </Text>
            <Text style={styles.emptyStateSubtext}>
              {showOnlyDifferences 
                ? "All products match their desired counts" 
                : "Please add products to your inventory"}
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.header}>
              <Text style={styles.headerText}>Product Name</Text>
              <Text style={styles.headerText}>Current Count</Text>
            </View>
            <FlatList
              data={filteredInventory}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              style={styles.table}
            />
          </>
        )}

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.cancelButton]} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.button, styles.saveButton, (!allCountsSet || inventory.length === 0) && styles.disabledButton]} 
            onPress={handleSave}
            disabled={!allCountsSet || inventory.length === 0}
          >
            <Text style={styles.buttonText}>Save Report</Text>
          </TouchableOpacity>
        </View>
      </View>

      {selectedProduct && (
        <EditCountModal
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
          onSave={handleSaveCount}
          product={selectedProduct}
          inventory={inventory}
          onProductChange={handleProductChange}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  date: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 8,
    marginBottom: 4,
  },
  headerText: {
    flex: 1,
    fontWeight: '600',
    fontSize: 16,
    color: '#374151',
  },
  table: {
    flex: 1,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cell: {
    fontSize: 15,
    color: '#1F2937',
  },
  productName: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '500',
  },
  countContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  countText: {
    fontSize: 15,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
  },
  cancelButton: {
    backgroundColor: '#F2F2F7',
  },
  saveButton: {
    backgroundColor: '#F2F2F7',
  },
  buttonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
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
    marginBottom: 16,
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
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
  },
  resetButton: {
    backgroundColor: '#F2F2F7',
  },
  filterButton: {
    backgroundColor: '#F2F2F7',
  },
  filterButtonActive: {
    backgroundColor: '#F2F2F7',
  },
}); 