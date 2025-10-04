import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ApiConfigModal from '../components/modals/ApiConfigModal';

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp<any>>();
  const [isConfigModalVisible, setIsConfigModalVisible] = useState(false);

  const handleNavigateToReport = () => {
    navigation.navigate('Report');
  };

  const handleNavigateToPerte = () => {
    navigation.navigate('Perte');
  };

  const handleNavigateToRecycle = () => {
    navigation.navigate('Recycle');
  };

  const handleNavigateToReste = () => {
    navigation.navigate('Reste');
  };

  const handleNavigateToReports = () => {
    navigation.navigate('Reports');
  };

  const handleNavigateToImageUpload = () => {
    navigation.navigate('ImageUpload');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventaire Lendy's</Text>
      
      <TouchableOpacity
        style={styles.reportButton}
        onPress={handleNavigateToReport}
      >
        <Text style={styles.reportButtonText}>ajouter un rapport</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.perteButton}
        onPress={handleNavigateToPerte}
      >
        <Text style={styles.perteButtonText}>ajouter une perte</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.resteButton}
        onPress={handleNavigateToReste}
      >
        <Text style={styles.resteButtonText}>ajouter un reste </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.reportsButton}
        onPress={handleNavigateToReports}
      >
        <Text style={styles.reportsButtonText}>les rapports</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.imageUploadButton}
        onPress={handleNavigateToImageUpload}
      >
        <Text style={styles.imageUploadButtonText}>télécharger des images</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.configButton}
        onPress={() => setIsConfigModalVisible(true)}
      >
        <Ionicons name="settings-outline" size={24} color="#007AFF" />
      </TouchableOpacity>

      <ApiConfigModal
        isVisible={isConfigModalVisible}
        onClose={() => setIsConfigModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 25,
  },
  reportButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginBottom: 12,
    width: 280,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  reportButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  perteButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginBottom: 12,
    width: 280,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  perteButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  recycleButton: {
    backgroundColor: '#FF9500',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginBottom: 12,
    width: 280,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  recycleButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  resteButton: {
    backgroundColor: '#8E44AD',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginBottom: 12,
    width: 280,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resteButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  configButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportsButton: {
    backgroundColor: '#34C759',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginBottom: 12,
    width: 280,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  reportsButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  imageUploadButton: {
    backgroundColor: '#FF9500',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginBottom: 12,
    width: 280,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imageUploadButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
}); 