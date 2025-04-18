import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchReports } from '../store/slices/reportSlice';
import { Ionicons } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';

type ReportDetailsRouteProp = RouteProp<RootStackParamList, 'ReportDetails'>;

export default function ReportDetailsScreen() {
  const route = useRoute<ReportDetailsRouteProp>();
  const dispatch = useAppDispatch();
  const { reportId } = route.params;
  const { reports, loading: reportsLoading, error: reportsError } = useAppSelector(state => state.reports);
  const { products, fetchLoading: productsLoading } = useAppSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchReports());
  }, [dispatch]);

  const report = reports?.find(r => r.id === reportId);
  const loading = reportsLoading || productsLoading;
  const error = reportsError;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const exportToCSV = async (saveToLocal: boolean = false) => {
    if (!report) return;

    try {
      // Create CSV content
      const headers = ['Product Name', 'Current Count', 'Desired Count', 'Difference', 'Status'];
      const rows = report.items.map(item => {
        const difference = item.currentCount - item.desiredCount;
        const status = difference > 0 ? 'Surplus' : difference < 0 ? 'Deficit' : 'Balanced';
        return [
          `"${item.productName}"`,
          item.currentCount,
          item.desiredCount,
          Math.abs(difference),
          status
        ];
      });

      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
      ].join('\n');

      // Create a temporary file
      const filename = `report_${new Date().toISOString().split('T')[0]}.csv`;
      const filepath = `${FileSystem.cacheDirectory}${filename}`;
      
      // Write the CSV content to the file
      await FileSystem.writeAsStringAsync(filepath, csvContent, {
        encoding: FileSystem.EncodingType.UTF8
      });

      if (saveToLocal) {
        // Save to local storage
        const documentDirectory = FileSystem.documentDirectory;
        const localFilePath = `${documentDirectory}${filename}`;
        await FileSystem.copyAsync({
          from: filepath,
          to: localFilePath
        });
        Alert.alert('Success', 'Report saved to local storage');
      } else {
        // Share the file
        await Sharing.shareAsync(filepath, {
          mimeType: 'text/csv',
          dialogTitle: 'Export Report as CSV',
          UTI: 'public.comma-separated-values-text'
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to export CSV file. Please try again.');
      console.error('Export CSV error:', error);
    }
  };

  const renderItem = ({ item }: { item: typeof report.items[0] }) => {
    const difference = item.currentCount - item.desiredCount;
    const isSurplus = difference > 0;
    const differenceText = Math.abs(difference);
    
    return (
      <View style={styles.itemContainer}>
        <View style={styles.itemHeader}>
          <Text style={styles.productName}>{item.productName}</Text>
          <View style={styles.countContainer}>
            <Text style={styles.countText}>Current: {item.currentCount}</Text>
            <Text style={styles.countText}>Desired: {item.desiredCount}</Text>
          </View>
        </View>
        <View style={styles.differenceContainer}>
          <Ionicons 
            name={isSurplus ? "arrow-up" : "arrow-down"} 
            size={20} 
            color={isSurplus ? "#34C759" : "#FF3B30"} 
          />
          <Text style={[
            styles.differenceText,
            { color: isSurplus ? "#34C759" : "#FF3B30" }
          ]}>
            {differenceText} {isSurplus ? 'extra' : 'missing'}
          </Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading report...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !report) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            {error || 'Report not found'}
          </Text>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={() => dispatch(fetchReports())}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>Report Details</Text>
          <Text style={styles.date}>{formatDate(report.createdAt)}</Text>
        </View>
        <View style={styles.exportButtonsContainer}>
          <TouchableOpacity style={styles.exportButton} onPress={() => exportToCSV(true)}>
            <Ionicons name="save" size={24} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.exportButton} onPress={() => exportToCSV(false)}>
            <Ionicons name="share" size={24} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={report.items}
        renderItem={renderItem}
        keyExtractor={(item) => item.productId.toString()}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 16,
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
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  date: {
    fontSize: 16,
    color: '#666666',
  },
  exportButtonsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  exportButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F7',
    padding: 10,
    borderRadius: 8,
    width: 44,
    height: 44,
  },
  listContainer: {
    padding: 20,
  },
  itemContainer: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
    marginRight: 10,
  },
  countContainer: {
    alignItems: 'flex-end',
  },
  countText: {
    fontSize: 14,
    color: '#666666',
  },
  differenceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  differenceText: {
    fontSize: 14,
    fontWeight: '600',
  },
}); 