import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal, ActivityIndicator, Switch } from 'react-native';
import { Product } from '../../data/products';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../store/store';
import { updateProduct } from '../../store/slices/productSlice';
import { Ionicons } from '@expo/vector-icons';

interface EditProductModalProps {
  isVisible: boolean;
  onClose: () => void;
  product: Product;
  onSave: (name: string, count: number, price: number, hidden: boolean) => Promise<void>;
}

export default function EditProductModal({ isVisible, onClose, product, onSave }: EditProductModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { editLoading, error } = useSelector((state: RootState) => state.products);
  
  const [name, setName] = useState(product.name);
  const [count, setCount] = useState(product.desiredCount.toString());
  const [price, setPrice] = useState(product.price?.toString() || '0');
  const [hidden, setHidden] = useState(product.hidden);

  // Update local state when product prop changes
  useEffect(() => {
    setName(product.name);
    setCount(product.desiredCount.toString());
    setPrice(product.price?.toString() || '0');
    setHidden(product.hidden);
  }, [product]);

  const handleIncrement = () => {
    const currentCount = parseInt(count, 10);
    if (!isNaN(currentCount)) {
      setCount((currentCount + 1).toString());
    }
  };

  const handleDecrement = () => {
    const currentCount = parseInt(count, 10);
    if (!isNaN(currentCount) && currentCount > 0) {
      setCount((currentCount - 1).toString());
    }
  };

  const handleSave = async () => {
    try {
      await onSave(
        name.trim(),
        parseInt(count, 10),
        parseFloat(price || '0'),
        hidden
      );
      onClose();
    } catch (err) {
      console.error('Failed to update product:', err);
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Modifier le Produit</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nom du Produit</Text>
            <TextInput
              style={styles.input}
              placeholder="Entrez le nom du produit"
              value={name}
              onChangeText={setName}
              placeholderTextColor="#9CA3AF"
              editable={!editLoading}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Quantité Désirée</Text>
            <View style={styles.countInputContainer}>
              <TouchableOpacity 
                style={[styles.countButton, editLoading && styles.disabledButton]} 
                onPress={handleDecrement}
                disabled={editLoading}
              >
                <Ionicons name="remove" size={24} color={editLoading ? "#9CA3AF" : "#007AFF"} />
              </TouchableOpacity>
              <TextInput
                style={[styles.input, styles.countInput]}
                placeholder="Entrez la quantité désirée"
                value={count}
                onChangeText={setCount}
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
                editable={!editLoading}
              />
              <TouchableOpacity 
                style={[styles.countButton, editLoading && styles.disabledButton]} 
                onPress={handleIncrement}
                disabled={editLoading}
              >
                <Ionicons name="add" size={24} color={editLoading ? "#9CA3AF" : "#007AFF"} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Prix</Text>
            <TextInput
              style={styles.input}
              placeholder="Entrez le prix"
              value={price}
              onChangeText={setPrice}
              keyboardType="decimal-pad"
              placeholderTextColor="#9CA3AF"
              editable={!editLoading}
            />
          </View>
          <View style={styles.switchContainer}>
            <Text style={styles.label}>Masqué</Text>
            <Switch
              value={hidden}
              onValueChange={setHidden}
              trackColor={{ false: '#E5E7EB', true: '#007AFF' }}
              thumbColor="#FFFFFF"
              disabled={editLoading}
            />
          </View>
          {error && <Text style={styles.errorText}>{error}</Text>}
          <View style={styles.modalButtons}>
            <TouchableOpacity 
              style={[styles.modalButton, styles.cancelButton]} 
              onPress={onClose}
              disabled={editLoading}
            >
              <Text style={[styles.modalButtonText, styles.cancelButtonText]}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.modalButton, 
                styles.saveButton,
                editLoading && styles.savingButton
              ]} 
              onPress={handleSave}
              disabled={editLoading}
            >
              {editLoading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator color="#fff" size="small" />
                  <Text style={styles.modalButtonText}>Enregistrement...</Text>
                </View>
              ) : (
                <Text style={styles.modalButtonText}>Enregistrer</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 4,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F9FAFB',
    fontSize: 16,
    color: '#1F2937',
  },
  countInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countInput: {
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  countButton: {
    height: 40,
    width: 40,
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#F2F2F7',
  },
  saveButton: {
    backgroundColor: '#007AFF',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  cancelButtonText: {
    color: '#000000',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  savingButton: {
    backgroundColor: '#007AFF',
    opacity: 0.8,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
}); 