import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct } from '../../store/slices/productSlice';
import { RootState, AppDispatch } from '../../store/store';

interface AddProductModalProps {
  isVisible: boolean;
  onClose: () => void;
}

export default function AddProductModal({ isVisible, onClose }: AddProductModalProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { editLoading, error } = useSelector((state: RootState) => state.products);
  
  const [newProductName, setNewProductName] = React.useState('');
  const [newProductCount, setNewProductCount] = React.useState('');
  const [newProductPrice, setNewProductPrice] = React.useState('');
  const [touchedFields, setTouchedFields] = React.useState({
    name: false,
    count: false
  });

  const isFormValid = React.useMemo(() => {
    const nameValid = newProductName.trim().length > 0;
    const countValid = !isNaN(parseInt(newProductCount, 10)) && parseInt(newProductCount, 10) > 0;
    return nameValid && countValid;
  }, [newProductName, newProductCount]);

  const handleSave = async () => {
    if (!isFormValid) {
      // Mark all fields as touched to show errors
      setTouchedFields({ name: true, count: true });
      return;
    }
    
    try {
      const result = await dispatch(addProduct({
        name: newProductName.trim(),
        desiredCount: parseInt(newProductCount, 10),
        currentCount: 0,
        price: parseFloat(newProductPrice),
        hidden: false,
        category: 'Other'
      }));
      
      if (addProduct.fulfilled.match(result)) {
        setNewProductName('');
        setNewProductCount('');
        setNewProductPrice('');
        setTouchedFields({ name: false, count: false });
        onClose();
      }
    } catch (err) {
      console.error('Failed to add product:', err);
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
          <Text style={styles.modalTitle}>Ajouter un Nouveau Produit</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nom du Produit *</Text>
            <TextInput
              style={[styles.input, touchedFields.name && !newProductName.trim() && styles.inputError]}
              placeholder="Entrez le nom du produit"
              value={newProductName}
              onChangeText={setNewProductName}
              onBlur={() => setTouchedFields(prev => ({ ...prev, name: true }))}
              placeholderTextColor="#9CA3AF"
              editable={!editLoading}
            />
            {touchedFields.name && !newProductName.trim() && (
              <Text style={styles.errorText}>Le nom du produit est requis</Text>
            )}
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Quantité Désirée *</Text>
            <TextInput
              style={[styles.input, touchedFields.count && (!newProductCount || isNaN(parseInt(newProductCount, 10)) || parseInt(newProductCount, 10) <= 0) && styles.inputError]}
              placeholder="Entrez la quantité désirée"
              value={newProductCount}
              onChangeText={setNewProductCount}
              onBlur={() => setTouchedFields(prev => ({ ...prev, count: true }))}
              keyboardType="numeric"
              placeholderTextColor="#9CA3AF"
              editable={!editLoading}
            />
            {touchedFields.count && (!newProductCount || isNaN(parseInt(newProductCount, 10)) || parseInt(newProductCount, 10) <= 0) && (
              <Text style={styles.errorText}>La quantité doit être supérieure à 0</Text>
            )}
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Price</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter price"
              value={newProductPrice}
              onChangeText={setNewProductPrice}
              keyboardType="decimal-pad"
              placeholderTextColor="#9CA3AF"
              editable={!editLoading}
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
                (!isFormValid || editLoading) && styles.disabledButton
              ]} 
              onPress={handleSave}
              disabled={!isFormValid || editLoading}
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
  savingButton: {
    backgroundColor: '#007AFF',
    opacity: 0.8,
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
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  disabledButton: {
    opacity: 0.5,
  },
}); 