import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AddOrderModalProps {
  isVisible: boolean;
  onClose: () => void;
  onRetrieveOrders: (dateType: 'yesterday' | 'lastWeek') => void;
  onCreateNewOrder: (type: 'normal' | 'exceptional') => void;
  selectedTab: 'today' | 'tomorrow';
}

export default function AddOrderModal({
  isVisible,
  onClose,
  onRetrieveOrders,
  onCreateNewOrder,
  selectedTab,
}: AddOrderModalProps) {
  const getDateLabel = (dateType: 'yesterday' | 'lastWeek') => {
    if (selectedTab === 'today') {
      return dateType === 'yesterday' ? 'Hier (J-1)' : 'La semaine dernière (J-7)';
    } else {
      return dateType === 'yesterday' ? 'Aujourd\'hui (J)' : 'La semaine dernière (J-6)';
    }
  };

  const getRetrieveLabel = (dateType: 'yesterday' | 'lastWeek') => {
    if (selectedTab === 'today') {
      return dateType === 'yesterday' ? 'Récupérer d\'hier' : 'Récupérer de la semaine dernière';
    } else {
      return dateType === 'yesterday' ? 'Récupérer aujourd\'hui' : 'Récupérer de la semaine dernière';
    }
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#007AFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Ajouter une commande</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Récupérer des commandes</Text>
            <Text style={styles.sectionSubtitle}>
              Cloner les commandes d'une date précédente
            </Text>
            
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.optionCard}
                onPress={() => onRetrieveOrders('yesterday')}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name="calendar-outline" size={24} color="#007AFF" />
                </View>
                <View style={styles.optionContent}>
                  <Text style={styles.optionTitle}>{getRetrieveLabel('yesterday')}</Text>
                  <Text style={styles.optionSubtitle}>{getDateLabel('yesterday')}</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.optionCard}
                onPress={() => onRetrieveOrders('lastWeek')}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name="calendar-outline" size={24} color="#007AFF" />
                </View>
                <View style={styles.optionContent}>
                  <Text style={styles.optionTitle}>{getRetrieveLabel('lastWeek')}</Text>
                  <Text style={styles.optionSubtitle}>{getDateLabel('lastWeek')}</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Créer une nouvelle commande</Text>
            <Text style={styles.sectionSubtitle}>
              Créer une commande personnalisée
            </Text>
            
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.optionCard}
                onPress={() => onCreateNewOrder('normal')}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name="add-circle-outline" size={24} color="#007AFF" />
                </View>
                <View style={styles.optionContent}>
                  <Text style={styles.optionTitle}>Commande normale</Text>
                  <Text style={styles.optionSubtitle}>Créer une commande standard</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.optionCard, styles.exceptionalCard]}
                onPress={() => onCreateNewOrder('exceptional')}
                activeOpacity={0.7}
              >
                <View style={[styles.optionIcon, styles.exceptionalIcon]}>
                  <Ionicons name="star-outline" size={24} color="#FF69B4" />
                </View>
                <View style={styles.optionContent}>
                  <Text style={[styles.optionTitle, styles.exceptionalTitle]}>
                    Commande exceptionnelle
                  </Text>
                  <Text style={[styles.optionSubtitle, styles.exceptionalSubtitle]}>
                    Créer une commande spéciale
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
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
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  optionCard: {
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    minHeight: 120,
  },
  exceptionalCard: {
    borderWidth: 2,
    borderColor: '#FF69B4',
    backgroundColor: '#FFF0F5',
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  exceptionalIcon: {
    backgroundColor: '#FFE6F0',
  },
  optionContent: {
    alignItems: 'center',
    flex: 1,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    textAlign: 'center',
  },
  exceptionalTitle: {
    color: '#FF69B4',
  },
  optionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  exceptionalSubtitle: {
    color: '#FF69B4',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 24,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
}); 