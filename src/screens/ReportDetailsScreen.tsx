import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp as NavigationRouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { styles } from '../styles/ReportScreen.styles';
import { Level } from '../components/Level';
import { generateRandomKey } from '../hooks/useInventoryUtils';
import api from '../api/axios';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'ReportDetails'>;
type RouteProp = NavigationRouteProp<RootStackParamList, 'ReportDetails'>; 

interface ReportItem {
  productId: number;
  productName: string;
  category: string;
  quantity: number;
}

// Transform ReportItem to DataItem for compatibility with Level components
const transformReportItemToDataItem = (reportItem: ReportItem) => ({
  id: reportItem.productId,
  name: reportItem.productName,
  category: reportItem.category,
});

export default function ReportDetailsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const { reportId, reportLabel } = route.params;

  const [reportItems, setReportItems] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchReportDetails();
  }, [reportId]);

  const fetchReportDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await api.get(`/reports/${reportId}/items`);
      console.log('📊 Report details fetched successfully:', response.data);
      
      setReportItems(response.data);
    } catch (err: any) {
      console.error('❌ Error fetching report details:', err);
      setError(err.response?.data?.message || 'Erreur lors de la récupération des détails du rapport');
    } finally {
      setLoading(false);
    }
  };

  // Transform report items to DataItem format for existing UI logic
  const data = reportItems.map(transformReportItemToDataItem);

  // Create itemCount mapping from report items to show quantities on badges
  const itemCount = reportItems.reduce((acc, item) => {
    acc[item.productId] = item.quantity;
    return acc;
  }, {} as { [key: number]: number });

  // Get categories from report items
  const categories = Array.from(new Set(reportItems.map(item => item.category)));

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

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    setSelectedLevels([]); // Reset levels when category changes
  };

  // Level selection logic
  const [selectedLevels, setSelectedLevels] = useState<(string | null)[]>([]);
  
  const handleLevelSelect = (levelIndex: number, word: string) => {
    const newLevels = [...selectedLevels];
    newLevels[levelIndex] = word;
    setSelectedLevels(newLevels);
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  // Show loading state
  if (loading) {
    return (
      <View style={styles.container}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={{ marginTop: 16, fontSize: 16, color: '#666' }}>
            Chargement des détails...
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
            Erreur: {error}
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: '#007AFF',
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 8,
            }}
            onPress={fetchReportDetails}
          >
            <Text style={{ color: 'white', fontSize: 16 }}>Réessayer</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Détails du Rapport</Text>
      <Text style={styles.dateText}>{reportLabel}</Text>
      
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
          keyExtractor={(category) => category}
        />
      </View>
      
      {/* Level Components - exactly like ReportScreen */}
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
            onLeafItemPress={undefined}
          />
        ))}
      </View>
      
      {/* Back Button */}
      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleBackPress}
      >
        <Text style={styles.saveButtonText}>
          Retour
        </Text>
      </TouchableOpacity>
    </View>
  );
}
