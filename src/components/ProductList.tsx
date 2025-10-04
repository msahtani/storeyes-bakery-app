import React, { useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useProductStore } from '../hooks/useProducts';
import { Product } from '../data/products';

export const ProductList: React.FC = () => {
  const {
    products,
    loading,
    error,
    lastFetched,
    getProducts,
    addProduct,
    editProduct,
    removeProduct,
    clearProductError,
  } = useProductStore();

  // Fetch products on component mount
  useEffect(() => {
    getProducts();
  }, [getProducts]);

  // Handle product deletion with confirmation
  const handleDeleteProduct = (product: Product) => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete "${product.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => removeProduct(product.id),
        },
      ]
    );
  };

  // Handle product count update
  const handleUpdateCount = (product: Product, newCount: number) => {
    const updatedProduct = { ...product, currentCount: newCount };
    editProduct(updatedProduct);
  };

  // Render product item
  const renderProduct = ({ item }: { item: Product }) => (
    <View style={{
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#e0e0e0',
      backgroundColor: 'white',
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#333' }}>
            {item.name}
          </Text>
          <Text style={{ fontSize: 14, color: '#666', marginTop: 4 }}>
            Category: {item.category}
          </Text>
          <Text style={{ fontSize: 14, color: '#666' }}>
            Price: ${item.price}
          </Text>
        </View>
        
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#007AFF' }}>
            Count: {item.currentCount}
          </Text>
          <View style={{ flexDirection: 'row', marginTop: 8 }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#007AFF',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 4,
                marginRight: 8,
              }}
              onPress={() => handleUpdateCount(item, item.currentCount + 1)}
            >
              <Text style={{ color: 'white', fontSize: 12 }}>+</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={{
                backgroundColor: '#FF3B30',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 4,
              }}
              onPress={() => handleDeleteProduct(item)}
            >
              <Text style={{ color: 'white', fontSize: 12 }}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  // Show loading state
  if (loading && products.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ marginTop: 16, fontSize: 16, color: '#666' }}>
          Loading products...
        </Text>
      </View>
    );
  }

  // Show error state
  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, color: '#FF3B30', textAlign: 'center', marginBottom: 16 }}>
          Error: {error}
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 8,
          }}
          onPress={() => {
            clearProductError();
            getProducts();
          }}
        >
          <Text style={{ color: 'white', fontSize: 16 }}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Show empty state
  if (products.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 16 }}>
          No products found
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 8,
          }}
          onPress={() => getProducts()}
        >
          <Text style={{ color: 'white', fontSize: 16 }}>Refresh</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Header with refresh button */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#f8f9fa',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
      }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#333' }}>
          Products ({products.length})
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 6,
          }}
          onPress={() => getProducts()}
          disabled={loading}
        >
          <Text style={{ color: 'white', fontSize: 14 }}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Last fetched info */}
      {lastFetched && (
        <Text style={{
          fontSize: 12,
          color: '#999',
          textAlign: 'center',
          paddingVertical: 8,
          backgroundColor: '#f8f9fa',
        }}>
          Last updated: {new Date(lastFetched).toLocaleTimeString()}
        </Text>
      )}

      {/* Products list */}
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};
