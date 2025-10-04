import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TimePickerModalProps {
  isVisible: boolean;
  onClose: () => void;
  onTimeSelect: (time: string) => void;
  initialTime?: string;
}

export default function TimePickerModal({
  isVisible,
  onClose,
  onTimeSelect,
  initialTime
}: TimePickerModalProps) {
  const [selectedHour, setSelectedHour] = useState(
    initialTime ? parseInt(initialTime.split(':')[0]) : 12
  );
  const [selectedMinute, setSelectedMinute] = useState(
    initialTime ? Math.round(parseInt(initialTime.split(':')[1]) / 5) * 5 : 0
  );
  
  const hourScrollRef = useRef<ScrollView>(null);
  const minuteScrollRef = useRef<ScrollView>(null);
  
  // Height of each time item (paddingVertical: 12 + marginVertical: 2*2 = 16 total height per item)
  const ITEM_HEIGHT = 48;

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 12 }, (_, i) => i * 5); // 0, 5, 10, 15, ..., 55

  const predefinedTimes = [
    { label: '06h30', hour: 6, minute: 30 },
    { label: '09h00', hour: 9, minute: 0 },
    { label: '11h30', hour: 11, minute: 30 },
    { label: '15h30', hour: 15, minute: 30 },
    { label: '17h30', hour: 17, minute: 30 },
  ];

  const handleConfirm = () => {
    const formattedTime = `${selectedHour.toString().padStart(2, '0')}:${selectedMinute.toString().padStart(2, '0')}`;
    onTimeSelect(formattedTime);
    onClose();
  };

  const handlePredefinedTimeSelect = (hour: number, minute: number) => {
    setSelectedHour(hour);
    setSelectedMinute(minute);
    
    // Scroll to show the selected hour and minute
    setTimeout(() => {
      const hourScrollY = hour * ITEM_HEIGHT;
      const minuteIndex = minutes.findIndex(m => m === minute);
      const minuteScrollY = minuteIndex >= 0 ? minuteIndex * ITEM_HEIGHT : 0;
      
      hourScrollRef.current?.scrollTo({
        y: hourScrollY,
        animated: true,
      });
      
      minuteScrollRef.current?.scrollTo({
        y: minuteScrollY,
        animated: true,
      });
    }, 100); // Small delay to ensure state is updated
  };

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.container}>
          <View style={styles.modalContent}>
            <View style={styles.header}>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="#007AFF" />
              </TouchableOpacity>
              <Text style={styles.title}>Sélectionner l'heure</Text>
              <TouchableOpacity onPress={handleConfirm} style={styles.confirmButton}>
                <Text style={styles.confirmText}>OK</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.predefinedTimesContainer}>
              <Text style={styles.predefinedTimesLabel}>Heures prédéfinies :</Text>
              <View style={styles.predefinedTimesRow}>
                {predefinedTimes.map((time, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.predefinedTimeButton,
                      selectedHour === time.hour && selectedMinute === time.minute && styles.selectedPredefinedTimeButton
                    ]}
                    onPress={() => handlePredefinedTimeSelect(time.hour, time.minute)}
                  >
                    <Text style={[
                      styles.predefinedTimeText,
                      selectedHour === time.hour && selectedMinute === time.minute && styles.selectedPredefinedTimeText
                    ]}>
                      {time.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.timePickerContainer}>
              <View style={styles.pickerColumn}>
                <Text style={styles.columnLabel}>Heure</Text>
                <ScrollView 
                  ref={hourScrollRef}
                  style={styles.scrollView}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.scrollContent}
                >
                  {hours.map((hour) => (
                    <TouchableOpacity
                      key={hour}
                      style={[
                        styles.timeItem,
                        selectedHour === hour && styles.selectedTimeItem
                      ]}
                      onPress={() => setSelectedHour(hour)}
                    >
                      <Text
                        style={[
                          styles.timeText,
                          selectedHour === hour && styles.selectedTimeText
                        ]}
                      >
                        {hour.toString().padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <Text style={styles.separator}>:</Text>

              <View style={styles.pickerColumn}>
                <Text style={styles.columnLabel}>Minute</Text>
                <ScrollView 
                  ref={minuteScrollRef}
                  style={styles.scrollView}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.scrollContent}
                >
                  {minutes.map((minute) => (
                    <TouchableOpacity
                      key={minute}
                      style={[
                        styles.timeItem,
                        selectedMinute === minute && styles.selectedTimeItem
                      ]}
                      onPress={() => setSelectedMinute(minute)}
                    >
                      <Text
                        style={[
                          styles.timeText,
                          selectedMinute === minute && styles.selectedTimeText
                        ]}
                      >
                        {minute.toString().padStart(2, '0')}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            <View style={styles.selectedTimeDisplay}>
              <Text style={styles.selectedTimeLabel}>Heure sélectionnée:</Text>
              <Text style={styles.selectedTime}>
                {selectedHour.toString().padStart(2, '0')}:{selectedMinute.toString().padStart(2, '0')}
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  closeButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  confirmButton: {
    padding: 4,
  },
  confirmText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  predefinedTimesContainer: {
    marginBottom: 20,
  },
  predefinedTimesLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
    textAlign: 'center',
  },
  predefinedTimesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  predefinedTimeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectedPredefinedTimeButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  predefinedTimeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  selectedPredefinedTimeText: {
    color: '#FFFFFF',
  },
  timePickerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  pickerColumn: {
    flex: 1,
    alignItems: 'center',
  },
  columnLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
  },
  scrollView: {
    height: 200,
    width: '100%',
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  timeItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginVertical: 2,
    borderRadius: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  selectedTimeItem: {
    backgroundColor: '#007AFF',
  },
  timeText: {
    fontSize: 18,
    color: '#374151',
    fontWeight: '500',
  },
  selectedTimeText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  separator: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#374151',
    marginHorizontal: 10,
    marginTop: 40,
  },
  selectedTimeDisplay: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
  },
  selectedTimeLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  selectedTime: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
});