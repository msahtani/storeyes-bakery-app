import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useReports } from '../hooks/useReports';
import { useTodayLost, TodayLostItem } from '../hooks/useTodayLost';
import { Report } from '../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Reports'>;

export default function ReportsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { reports, loading, error, refreshReports } = useReports();
  const { lostItems, loading: lostLoading, error: lostError, refreshLostItems } = useTodayLost();
  const [activeTab, setActiveTab] = useState<'cadencier' | 'perte'>('cadencier');

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleRefresh = () => {
    if (activeTab === 'cadencier') {
      refreshReports();
    } else {
      refreshLostItems();
    }
  };

  const renderReportItem = ({ item }: { item: Report }) => (
    <TouchableOpacity 
      style={styles.reportItem}
      onPress={() => navigation.navigate('ReportDetails', { 
        reportId: item.id, 
        reportLabel: item.label 
      })}
    >
      <View style={styles.reportHeader}>
        <View style={styles.labelSection}>
          <Text style={styles.reportLabel}>{item.label}</Text>
          <Text style={styles.elementCount}>{item.itemCount} éléments</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
      </View>
    </TouchableOpacity>
  );

  const renderLostItem = ({ item }: { item: TodayLostItem }) => (
    <TouchableOpacity 
      style={styles.reportItem}
      onPress={() => {
        // Navigate to lost items details if needed
        // navigation.navigate('LostDetails', { lostId: item.id, lostLabel: item.label });
      }}
    >
      <View style={styles.reportHeader}>
        <View style={styles.labelSection}>
          <Text style={styles.reportLabel}>{item.label}</Text>
          <Text style={styles.elementCount}>{item.itemCount} éléments perdus</Text>
        </View>
        <Ionicons name="alert-circle" size={20} color="#FF6B6B" />
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons 
        name={activeTab === 'cadencier' ? "document-text-outline" : "alert-circle-outline"} 
        size={64} 
        color="#CCCCCC" 
      />
      <Text style={styles.emptyStateTitle}>
        {activeTab === 'cadencier' ? 'Aucun rapport aujourd\'hui' : 'Aucune perte aujourd\'hui'}
      </Text>
      <Text style={styles.emptyStateSubtitle}>
        {activeTab === 'cadencier' 
          ? 'Les rapports de la journée apparaîtront ici'
          : 'Les pertes de la journée apparaîtront ici'
        }
      </Text>
    </View>
  );

  const isLoading = (activeTab === 'cadencier' && loading && reports.length === 0) || 
                   (activeTab === 'perte' && lostLoading && lostItems.length === 0);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <Ionicons name="arrow-back" size={24} color="#007AFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Les Rapports</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>
            {activeTab === 'cadencier' ? 'Chargement des rapports...' : 'Chargement des pertes...'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Ionicons name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Les Rapports</Text>
        <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
          <Ionicons name="refresh" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'cadencier' && styles.activeTab]}
          onPress={() => setActiveTab('cadencier')}
        >
          <Text style={[styles.tabText, activeTab === 'cadencier' && styles.activeTabText]}>
            Cadencier
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'perte' && styles.activeTab]}
          onPress={() => setActiveTab('perte')}
        >
          <Text style={[styles.tabText, activeTab === 'perte' && styles.activeTabText]}>
            Perte
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content based on active tab */}
      {activeTab === 'cadencier' ? (
        error ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={48} color="#FF3B30" />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={refreshReports}>
              <Text style={styles.retryButtonText}>Réessayer</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={reports}
            renderItem={renderReportItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={loading} onRefresh={refreshReports} />
            }
            ListEmptyComponent={renderEmptyState}
          />
        )
      ) : (
        lostError ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={48} color="#FF3B30" />
            <Text style={styles.errorText}>{lostError}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={refreshLostItems}>
              <Text style={styles.retryButtonText}>Réessayer</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={lostItems}
            renderItem={renderLostItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={lostLoading} onRefresh={refreshLostItems} />
            }
            ListEmptyComponent={renderEmptyState}
          />
        )
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
  },
  refreshButton: {
    padding: 8,
  },
  placeholder: {
    width: 40,
  },
  listContainer: {
    padding: 16,
    flexGrow: 1,
  },
  reportItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reportLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 4,
  },
  labelSection: {
    flex: 1,
    marginRight: 12,
  },
  elementCount: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '400',
  },
  reportId: {
    fontSize: 12,
    color: '#8E8E93',
    fontFamily: 'monospace',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#8E8E93',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8E8E93',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Tab styles
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#8E8E93',
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  // Lost item styles
  lostItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  lostItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lostItemInfo: {
    flex: 1,
    marginRight: 12,
  },
  lostItemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 4,
  },
  lostItemQuantity: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: '500',
    marginBottom: 2,
  },
  lostItemDate: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '400',
  },
  lostItemIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
