import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { generateRandomKey, getColorFromHash, formatTitle } from '../hooks/useInventoryUtils';
import { styles } from '../styles/InventoryItem.styles';

interface InventoryItemProps {
  item: string;
  levelIndex: number;
  selectedLevels: string[];
  isSelected: boolean;
  count: number;
  onPress: () => void;
  itemColor?: string;
  showCount?: boolean;
}

export const InventoryItem: React.FC<InventoryItemProps> = ({
  item,
  levelIndex,
  selectedLevels,
  isSelected,
  count,
  onPress,
  itemColor,
  showCount = true,
}) => {
  const backgroundColor = itemColor || getColorFromHash(item);
  
  // Apply different margins based on level
  const getItemStyle = () => {
    if (levelIndex === 2) { // Third level (0-indexed)
      return {
        ...styles.item,
        marginHorizontal: 2, // 2px left and right margins for third level
        backgroundColor
      };
    }
    return {
      ...styles.item,
      backgroundColor
    };
  };

  return (
    <TouchableOpacity 
      key={generateRandomKey()}
      style={[
        getItemStyle(),
        isSelected && {
          borderColor: '#007AFF',
          borderWidth: 2
        }
      ]}
      onPress={onPress}
    >
      {showCount && count > 0 && (
        <View style={[
          styles.countBadge,
          { backgroundColor: '#ffffff' }
        ]}>
          <Text style={styles.countBadgeText}>
            {count}
          </Text>
        </View>
      )}
      <Text style={[
        styles.itemText,
        { color: isSelected ? '#333333' : '#333333' }
      ]}>
        {formatTitle(item)}
      </Text>
    </TouchableOpacity>
  );
};
