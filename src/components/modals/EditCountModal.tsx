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
  const [currentCount, setCurrentCount] = useState('');
  const [isTouched, setIsTouched] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setCurrentCount(product.currentCount === -1 ? product.desiredCount.toString() : product.currentCount.toString());
      setIsTouched(false);
    }
  }, [isVisible, product]);

  const currentIndex = inventory.findIndex(p => p.id === product.id);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < inventory.length - 1;

  const isCountValid = () => {
    const count = parseInt(currentCount, 10);
    return !isNaN(count) && count >= 0;
  };

  const handleTextChange = (text: string) => {
    setIsTouched(true);
    setCurrentCount(text);
  };

  const handleIncrement = () => {
    const count = parseInt(currentCount, 10);
    if (!isNaN(count)) {
      setCurrentCount((count + 1).toString());
      setIsTouched(true);
    }
  };

  const handleDecrement = () => {
    const count = parseInt(currentCount, 10);
    if (!isNaN(count) && count > 0) {
      setCurrentCount((count - 1).toString());
      setIsTouched(true);
    }
  };

  const handlePrevious = () => {
    const newCount = parseInt(currentCount, 10);
    if (!isNaN(newCount) && newCount >= 0) {
      onSave(newCount);
    }
    
    if (hasPrevious) {
      const prevProduct = inventory[currentIndex - 1];
      onProductChange(prevProduct);
    } else {
      onClose();
    }
  };

  const handleNext = () => {
    const newCount = parseInt(currentCount, 10);
    if (!isNaN(newCount) && newCount >= 0) {
      onSave(newCount);
    }
    
    if (hasNext) {
      const nextProduct = inventory[currentIndex + 1];
      onProductChange(nextProduct);
    } else {
      onClose();
    }
  };

  const handleSave = () => {
    const newCount = parseInt(currentCount, 10);
    if (!isNaN(newCount)) {
      onSave(newCount);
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
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.navigationContainer}>
            <TouchableOpacity 
              style={[styles.navButton, !hasPrevious && styles.disabledButton]} 
              onPress={handlePrevious}
              disabled={!hasPrevious}
            >
              <Ionicons name="chevron-back" size={24} color={hasPrevious ? '#007AFF' : '#999'} />
            </TouchableOpacity>
            
            <Text style={styles.modalTitle}>Edit Current Count</Text>
            
            <TouchableOpacity 
              style={[styles.navButton, !hasNext && styles.disabledButton]} 
              onPress={handleNext}
              disabled={!hasNext}
            >
              <Ionicons name="chevron-forward" size={24} color={hasNext ? '#007AFF' : '#999'} />
            </TouchableOpacity>
          </View>
          
          <View 
            style={styles.contentContainer}
            {...panResponder.panHandlers}
          >
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Product</Text>
              <TextInput
                style={[styles.input, styles.readOnlyInput]}
                value={product.name}
                editable={false}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Current Count</Text>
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
                    isTouched && !isCountValid() && styles.invalidInput
                  ]}
                  value={currentCount}
                  onChangeText={handleTextChange}
                  keyboardType="numeric"
                  placeholder="Enter current count"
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
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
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
}); 