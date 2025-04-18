import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ApiConfigModal from '../components/modals/ApiConfigModal';

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp<any>>();
  const [isConfigModalVisible, setIsConfigModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lendy's Inventory</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Products')}
        >
          <Text style={styles.buttonText}>Products</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('AddReport')}
        >
          <Text style={styles.buttonText}>Add Report</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('ReportHistory')}
        >
          <Text style={styles.buttonText}>Report History</Text>
        </TouchableOpacity>
      </View>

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
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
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
}); 