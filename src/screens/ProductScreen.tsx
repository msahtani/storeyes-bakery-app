import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Product } from '../data/products';
import AddProductModal from '../components/modals/AddProductModal';
import EditProductModal from '../components/modals/EditProductModal';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useProducts } from '../hooks/useProducts';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../store/store';
import { updateProduct } from '../store/slices/productSlice';
import { Ionicons } from '@expo/vector-icons';

export default function ProductScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useDispatch<AppDispatch>();
  const { products, fetchLoading, error, refreshProducts } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showHidden, setShowHidden] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Extract unique categories from products
  const categories = useMemo(() => {
    if (!products) return [];
    const uniqueCategories = new Set(products.map(product => product.category));
    return Array.from(uniqueCategories).sort();
  }, [products]);

  useEffect(() => {
    if (products) {
      let filtered = products;
      
      // Apply search filter
      if (searchQuery) {
        filtered = filtered.filter(product =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // Apply category filter
      if (selectedCategory) {
        filtered = filtered.filter(product => product.category === selectedCategory);
      }

      // Apply hidden filter
      if (!showHidden) {
        filtered = filtered.filter(product => !product.hidden);
      }

      setFilteredProducts(filtered);
    }
  }, [products, searchQuery, showHidden, selectedCategory]);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };

  const handleAddProducts = () => {
    setIsModalVisible(true);
  };

  const handleAddReport = () => {
    navigation.navigate('AddReport');
  };

  const handleSaveProduct = (name: string, count: string) => {
    // TODO: Implement saving the new product
    setIsModalVisible(false);
    refreshProducts();
  };

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
    setIsEditModalVisible(true);
  };

  const handleEditSave = async (name: string, count: number, price: number, hidden: boolean) => {
    if (selectedProduct) {
      try {
        const result = await dispatch(updateProduct({
          id: selectedProduct.id,
          name,
          desiredCount: count,
          price,
          hidden
        }));
        
        if (updateProduct.fulfilled.match(result)) {
          setIsEditModalVisible(false);
          // Update the filtered products list immediately
          const updatedProducts = products.map(p => 
            p.id === selectedProduct.id 
              ? { ...p, name, desiredCount: count, price, hidden }
              : p
          );
          const sortedProducts = [...updatedProducts].sort((a, b) => parseInt(a.id) - parseInt(b.id));
          setFilteredProducts(sortedProducts);
        }
      } catch (err) {
        console.error('Failed to update product:', err);
      }
    }
  };

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity 
      style={[styles.row, item.hidden && styles.hiddenRow]} 
      onPress={() => handleProductPress(item)}
    >
      <Text style={[styles.cell, styles.idCell]}>{String(item.id)}</Text>
      <Text style={[styles.cell, styles.nameCell]}>{item.name}</Text>
      <Text style={[styles.cell, styles.countCell]}>{item.desiredCount}</Text>
    </TouchableOpacity>
  );

  if (fetchLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={refreshProducts}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Products</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={[styles.toggleButton, showHidden && styles.toggleButtonActive]} 
            onPress={() => setShowHidden(!showHidden)}
          >
            <Ionicons 
              name={showHidden ? "eye" : "eye-off"} 
              size={20} 
              color={showHidden ? "#007AFF" : "#9CA3AF"} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.addButton} onPress={handleAddProducts}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.categoryContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory(selectedCategory === category ? null : category)}
            >
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === category && styles.categoryButtonTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={handleSearch}
        />

        <View style={styles.tableHeader}>
          <Text style={[styles.headerText, styles.idHeader]}>ID</Text>
          <Text style={[styles.headerText, styles.nameHeader]}>Name</Text>
          <Text style={[styles.headerText, styles.countHeader]}>Count</Text>
        </View>

        <FlatList
          data={filteredProducts}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          style={styles.table}
        />

        <AddProductModal
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
        />

        {selectedProduct && (
          <EditProductModal
            isVisible={isEditModalVisible}
            onClose={() => setIsEditModalVisible(false)}
            product={selectedProduct}
            onSave={handleEditSave}
          />
        )}
      </View>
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
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#007AFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#F9FAFB',
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingBottom: 8,
    marginBottom: 4,
  },
  headerText: {
    fontWeight: '600',
    fontSize: 16,
    color: '#374151',
  },
  idHeader: {
    width: 50,
    textAlign: 'center',
  },
  nameHeader: {
    flex: 1,
    paddingHorizontal: 8,
  },
  countHeader: {
    width: 80,
    textAlign: 'right',
    paddingRight: 8,
  },
  table: {
    flex: 1,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  hiddenRow: {
    backgroundColor: '#F9FAFB',
  },
  cell: {
    fontSize: 15,
    color: '#1F2937',
  },
  idCell: {
    width: 50,
    textAlign: 'center',
  },
  nameCell: {
    flex: 1,
    paddingHorizontal: 8,
  },
  countCell: {
    width: 80,
    textAlign: 'right',
    paddingRight: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  toggleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#E5F0FF',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
  },
  categoryButtonText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: '#FFFFFF',
  },
}); 