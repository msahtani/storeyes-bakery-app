import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useProductStore } from '../hooks/useProducts';
import { useReste } from '../hooks/useReste';
import { generateRandomKey, getColorFromHash } from '../hooks/useInventoryUtils';
import { styles } from '../styles/ReportScreen.styles';
import { InventoryItem } from '../components/InventoryItem';
import { Level } from '../components/Level';
import EditCountModal from '../components/modals/EditCountModal';
import { Product } from '../data/products';
import { RootStackParamList } from '../navigation/AppNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Reste'>;

// Transform Product to DataItem for compatibility with existing UI
const transformProductToDataItem = (product: Product) => ({
  id: product.id,
  name: product.name,
  category: product.category,
});

export default function ResteScreen() {
  const navigation = useNavigation<NavigationProp>();
  
  const {
    products,
    loading,
    error,
    getProducts,
    updateCount,
  } = useProductStore();

  const {
    addItem,
    items: resteItems,
    itemCount: resteItemCount,
    totalQuantity: resteTotalQuantity,
    addResteReport,
    loading: resteLoading,
    error: resteError,
  } = useReste();

  // Transform products to DataItem format for existing UI logic
  const data = products.map(transformProductToDataItem);

  // State for item counts (mapped by product ID)
  const [itemCount, setItemCount] = useState<{ [key: number]: number }>({});

  // Fetch products on component mount
  useEffect(() => {
    getProducts();
  }, [getProducts]);

  // Initialize item counts from products
  useEffect(() => {
    const initialCounts: { [key: number]: number } = {};
    products.forEach(product => {
      initialCounts[product.id] = product.currentCount;
    });
    setItemCount(initialCounts);
  }, [products]);

  // Get categories from products
  const categories = Array.from(new Set(products.map(p => p.category)));

  // Filter data based on selected category
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Set first category as selected by default
  useEffect(() => {
    if (categories.length > 0 && selectedCategory === null) {
      setSelectedCategory(categories[0]);
    }
  }, [categories]);
  const filteredData = selectedCategory 
    ? data.filter(item => item.category === selectedCategory)
    : data;

  // Level selection logic
  const [selectedLevels, setSelectedLevels] = useState<(string | null)[]>([]);
  
  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    setSelectedLevels([]); // Reset levels when category changes
  };

  const handleLevelSelect = (levelIndex: number, word: string) => {
    const newLevels = [...selectedLevels];
    newLevels[levelIndex] = word;
    setSelectedLevels(newLevels);
  };

  const handleCountChange = (itemId: number, newCount: number) => {
    setItemCount(prev => ({ ...prev, [itemId]: newCount }));
    
    // Update the product in the store
    const product = products.find(p => p.id === itemId);
    if (product) {
      updateCount(product.id, newCount);
    }
  };

  const getMatchingItem = () => {
    const selectedPath = selectedLevels.filter(level => level);
    if (selectedPath.length === 0) return null;
    
    // Find item that matches the selected path
    return filteredData.find(item => {
      const itemWords = item.name.toLowerCase().split('_');
      return selectedPath.every((word, index) => 
        itemWords[index]?.includes(word?.toLowerCase() || '')
      );
    });
  };

  // Modal state
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [currentEditingItem, setCurrentEditingItem] = useState<any | null>(null);

  // Modal handlers
  const handleOpenEditModal = (item: any) => {
    console.log(`ResteScreen - Opening modal for item: "${item.name}" (ID: ${item.id})`);
    setCurrentEditingItem(item);
    setIsEditModalVisible(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalVisible(false);
    setCurrentEditingItem(null);
  };

  const handleSaveCount = (newCount: number) => {
    if (currentEditingItem) {
      handleCountChange(currentEditingItem.id, newCount);
      
      // Add item to report when OK is clicked on EditCountModal
      addItem({
        productId: currentEditingItem.id,
        quantity: newCount
      });
      
    }
  };

  // Function to send reste report to API
  const handleSendReport = async () => {
    if (resteItems.length > 0) {
      try {
        await addResteReport(resteItems);
        console.log('✅ Reste report sent successfully to /reste endpoint');
        Alert.alert('Succès', 'Rapport de reste boutique envoyé avec succès !', [{ text: 'OK', onPress: () => navigation.navigate('Home') }]);
      } catch (error) {
        console.error('❌ Failed to send reste report:', error);
        Alert.alert('Erreur', 'Échec de l\'envoi du rapport de reste boutique. Veuillez réessayer.');
      }
    } else {
      console.log('⚠️ No items in reste report to send');
      Alert.alert('Attention', 'Aucun élément dans le rapport de reste boutique à envoyer.');
    }
  };

  // Enhanced save function
  const handleSave = () => {
    // Now print the updated reste report data from the reducer
    console.log('📊 === RESTE REDUCER DATA ===');
    console.log('Reste items:', resteItems);
    resteItems.forEach(item => {
      console.log(`Product ${item.productId}: Quantity: ${item.quantity}`);
    });
    console.log('Total items in reste report:', resteItemCount);
    console.log('Total quantity:', resteTotalQuantity);
    console.log('==============================');
  };

  // Show loading state
  if (loading && products.length === 0) {
    return (
      <View style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={{ marginTop: 16, fontSize: 16, color: '#666' }}>
            Loading products...
          </Text>
        </View>
      </View>
    );
  }

  // Show error state
  if (error) {
    return (
      <View style={styles.container}>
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
            onPress={() => getProducts()}
          >
            <Text style={{ color: 'white', fontSize: 16 }}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reste Boutique</Text>
      <Text style={styles.dateText}>{new Date().toLocaleDateString('fr-FR', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}</Text>
      
      {/* Category Selector */}
      <View style={styles.categoryContainer}>
        <FlatList
          data={categories}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScrollContainer}
          renderItem={({ item: category }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonSelected
              ]}
              onPress={() => handleCategorySelect(category)}
            >
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === category && styles.categoryButtonTextSelected
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(category) => generateRandomKey()}
        />
      </View>
      
      <View style={styles.listsContainer}>
        {Array.from({ length: 3 }, (_, index) => (
          <Level
            key={generateRandomKey()}
            levelIndex={index}
            data={data}
            selectedLevels={selectedLevels}
            itemCount={itemCount}
            onLevelSelect={handleLevelSelect}
            filteredData={filteredData}
            onLeafItemPress={handleOpenEditModal}
          />
        ))}
      </View>
      
      {/* Save Button - always visible */}
      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSendReport}
        disabled={resteLoading || resteItems.length === 0}
      >
        <Text style={styles.saveButtonText}>
          {resteLoading ? 'Envoi...' : 'Sauvegarder'}
        </Text>
      </TouchableOpacity>



      {/* Edit Count Modal */}
      {currentEditingItem && (
        <EditCountModal
          isVisible={isEditModalVisible}
          onClose={handleCloseEditModal}
          onSave={handleSaveCount}
          product={{
            id: currentEditingItem.id,
            name: currentEditingItem.name,
            currentCount: itemCount[currentEditingItem.id] || 0,
            price: 0,
            category: currentEditingItem.category
          }}
          inventory={products.map(product => ({
            id: product.id,
            name: product.name,
            currentCount: product.currentCount,
            price: product.price,
            category: product.category
          }))}
          onProductChange={(product) => {
            const dataItem = data.find(item => item.id === product.id);
            if (dataItem) {
              setCurrentEditingItem(dataItem);
            }
          }}
        />
      )}

      {/* Success Message */}
      {/* The success message state variables were removed, so this block is no longer needed. */}
    </View>
  );
}


