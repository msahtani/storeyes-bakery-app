import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal, PanResponder } from 'react-native';
import { Product } from '../../data/products';
import { Ionicons } from '@expo/vector-icons';

interface EditCountModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: (newCount: number) => void;
  product: Product;
  inventory: Product[];
  onProductChange: (product: Product) => void;
}

export default function EditCountModal({
  isVisible,
  onClose,
  onSave,
  product,
  inventory,
  onProductChange
}: EditCountModalProps) {
  const [currentCount, setCurrentCount] = useState(0);
  const [inputText, setInputText] = useState('');
  const [isTouched, setIsTouched] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const count = product.currentCount === -1 ? 0 : product.currentCount;
      setCurrentCount(count);
      setInputText(count.toString());
      setIsTouched(false);
    }
  }, [isVisible, product]);

  const currentIndex = inventory.findIndex(p => p.id === product.id);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < inventory.length - 1;

  const isCountValid = () => {
    return currentCount >= 0 && inputText.trim() !== '';
  };

  const handleTextChange = (text: string) => {
    setIsTouched(true);
    setInputText(text);
    // Only allow numeric input
    const numericValue = text.replace(/[^0-9]/g, '');
    if (numericValue === '') {
      setCurrentCount(0);
    } else {
      setCurrentCount(parseInt(numericValue, 10));
    }
  };

  const handleIncrement = () => {
    if (!isNaN(currentCount)) {
      const newCount = currentCount + 1;
      setCurrentCount(newCount);
      setInputText(newCount.toString());
      setIsTouched(true);
    }
  };

  const handleDecrement = () => {
    if (currentCount > 0) {
      const newCount = currentCount - 1;
      setCurrentCount(newCount);
      setInputText(newCount.toString());
      setIsTouched(true);
    }
  };

  const handlePrevious = () => {
    if (isCountValid()) {
      onSave(currentCount);
    }
    
    if (hasPrevious) {
      const prevProduct = inventory[currentIndex - 1];
      onProductChange(prevProduct);
    } else {
      onClose();
    }
  };

  const handleNext = () => {
    if (isCountValid()) {
      onSave(currentCount);
    }
    
    if (hasNext) {
      const nextProduct = inventory[currentIndex + 1];
      onProductChange(nextProduct);
    } else {
      onClose();
    }
  };

  const handleSave = () => {
    if (isCountValid()) {
      onSave(currentCount);
    }
    onClose();
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, gestureState) => {
      return Math.abs(gestureState.dx) > 10;
    },
    onPanResponderRelease: (_, gestureState) => {
      const swipeThreshold = 50;
      const swipeDistance = gestureState.dx;

      if (Math.abs(swipeDistance) > swipeThreshold) {
        if (swipeDistance > 0) {
          handlePrevious();
        } else if (swipeDistance < 0) {
          handleNext();
        }
      }
    },
  });

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          style={styles.modalContent}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.navigationContainer}>
            <TouchableOpacity
              style={[styles.navButton, (!hasPrevious || !isCountValid()) && styles.disabledButton]} 
              onPress={handlePrevious}
              disabled={!hasPrevious || !isCountValid()}
            >
              <Ionicons name="chevron-back" size={24} color={(hasPrevious && isCountValid()) ? '#007AFF' : '#999'} />
            </TouchableOpacity>
            
            <Text style={styles.modalTitle}>Edit Current Count</Text>
            
            <TouchableOpacity
              style={[styles.navButton, (!hasNext || !isCountValid()) && styles.disabledButton]} 
              onPress={handleNext}
              disabled={!hasNext || !isCountValid()}
            >
              <Ionicons name="chevron-forward" size={24} color={(hasNext && isCountValid()) ? '#007AFF' : '#999'} />
            </TouchableOpacity>
          </View>
          
          <View
            style={styles.contentContainer}
            {...panResponder.panHandlers}
          >
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Produit</Text>
              <TextInput
                style={[styles.input, styles.readOnlyInput]}
                value={product.name}
                editable={false}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Quantité Actuelle</Text>
              <View style={styles.countInputContainer}>
                <TouchableOpacity
                  style={styles.countButton}
                  onPress={handleDecrement}
                >
                  <Ionicons name="remove" size={24} color="#007AFF" />
                </TouchableOpacity>
                <TextInput
                  style={[
                    styles.input,
                    styles.countInput,
                    (isTouched && !isCountValid()) && styles.invalidInput
                  ]}
                  value={inputText}
                  onChangeText={handleTextChange}
                  keyboardType="numeric"
                  placeholder="Entrez la quantité actuelle"
                  maxLength={4}
                  returnKeyType="done"
                />
                <TouchableOpacity
                  style={styles.countButton}
                  onPress={handleIncrement}
                >
                  <Ionicons name="add" size={24} color="#007AFF" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onClose}>
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.saveButton, !isCountValid() && styles.disabledButton]} 
                onPress={handleSave}
                disabled={!isCountValid()}
              >
                <Text style={[styles.buttonText, !isCountValid() && styles.disabledButtonText]}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  contentContainer: {
    width: '100%',
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  navButton: {
    padding: 8,
    borderRadius: 8,
  },
  disabledButton: {
    opacity: 0.5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  readOnlyInput: {
    backgroundColor: '#f5f5f5',
    color: '#666',
  },
  countInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countInput: {
    flex: 1,
    textAlign: 'center',
  },
  countButton: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    marginHorizontal: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  cancelButton: {
    backgroundColor: '#E5E5EA',
  },
  saveButton: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  invalidInput: {
    borderColor: '#FF3B30',
  },
  disabledButtonText: {
    opacity: 0.5,
  },
});