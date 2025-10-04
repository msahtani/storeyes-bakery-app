import React from 'react';
import { View, FlatList, ScrollView, Text } from 'react-native';
import { DataItem } from '../hooks/useInventoryData';
import { generateRandomKey, getColorFromHash } from '../hooks/useInventoryUtils';
import { styles } from '../styles/ReportScreen.styles';
import { InventoryItem } from './InventoryItem';

interface LevelProps {
  levelIndex: number;
  data: DataItem[];
  selectedLevels: string[];
  itemCount: { [key: number]: number };
  onLevelSelect: (levelIndex: number, value: string) => void;
  filteredData: DataItem[];
  onLeafItemPress?: (item: DataItem) => void;
}

export const Level: React.FC<LevelProps> = ({
  levelIndex,
  data,
  selectedLevels,
  itemCount,
  onLevelSelect,
  filteredData,
  onLeafItemPress,
}) => {
  if (levelIndex === 0) {
    // First level - show unique first words from filtered data
    const firstWords = [...new Set(filteredData.map(item => item.name.split(' ')[0]))];
    
    return (
      <View style={styles.listContainer}>
        <Text style={styles.levelLabel}>Produits</Text>
        <ScrollView
          style={styles.wrappedLevelContainer}
          showsVerticalScrollIndicator={true}
          nestedScrollEnabled={true}
          contentContainerStyle={styles.firstLevelGridContainer}
        >
          <View style={styles.firstLevelGrid}>
            {firstWords.map((item) => {
              const isSelected = selectedLevels[0] === item;
              
              // Check if this is a leaf item (single word)
              const isLeaf = data.filter(dataItem => {
                const words = dataItem.name.split(' ');
                return words[0] === item && words.length === 1;
              }).length > 0;
              
              // Debug: Log leaf detection
              
              
              let count = 0;
              if (isLeaf) {
                // Show count for leaf item
                const leafItem = data.find(dataItem => dataItem.name === item);
                count = leafItem ? (itemCount[leafItem.id] || 0) : 0;
              } else {
                // Show sum of children for parent item
                const childrenItems = data.filter(dataItem => {
                  const words = dataItem.name.split(' ');
                  return words[0] === item;
                });
                count = childrenItems.reduce((sum, childItem) => {
                  return sum + (itemCount[childItem.id] || 0);
                }, 0);
              }
              
              return (
                <InventoryItem
                  key={generateRandomKey()}
                  item={item}
                  levelIndex={0}
                  selectedLevels={selectedLevels}
                  isSelected={isSelected}
                  count={count}
                  onPress={() => {
                    
                    if (isLeaf && onLeafItemPress) {
                      // If it's a leaf item, select it AND open the modal
                      const leafItem = data.find(dataItem => dataItem.name === item);
                      if (leafItem) {
                        
                        onLevelSelect(0, item); // Select it first
                        onLeafItemPress(leafItem); // Then open modal
                      }
                    } else {
                      // If it's not a leaf item, continue with level selection
                      
                      onLevelSelect(0, item);
                    }
                  }}
                  itemColor={getColorFromHash(item)}
                  showCount={true}
                />
              );
            })}
          </View>
        </ScrollView>
      </View>
    );
  } else if (levelIndex === 1 && selectedLevels[0]) {
    // Check if items with this first word have more than 1 word
    const itemsWithFirstWord = filteredData.filter(item => {
      const words = item.name.split(' ');
      return words[0] === selectedLevels[0];
    });
    
    // If all items have only 1 word, DON'T show level 2 - it's already a leaf at level 1
    const allSingleWord = itemsWithFirstWord.every(item => item.name.split(' ').length === 1);
    
    if (allSingleWord) {
      // Don't render level 2 for single-word items - they're already leaf at level 1
      return null;
    } else {
      // Show second words for multi-word items
      const secondWords = [...new Set(
        itemsWithFirstWord
          .filter(item => item.name.split(' ').length > 1)
          .map(item => item.name.split(' ')[1])
      )];
      
      return (
        <View style={styles.listContainer}>
          <Text style={styles.levelLabel}>Variants</Text>
          <ScrollView
            style={styles.secondLevelContainer}
            showsVerticalScrollIndicator={true}
            nestedScrollEnabled={true}
            contentContainerStyle={styles.secondLevelGridContainer}
          >
            <View style={styles.secondLevelGrid}>
              {secondWords.map((item) => {
                const itemColor = getColorFromHash(selectedLevels[0] + ' ' + item);
                const isSelected = selectedLevels[1] === item;
                
                // Check if this is a leaf item (two words)
                const isLeaf = data.filter(dataItem => {
                  const words = dataItem.name.split(' ');
                  return words[0] === selectedLevels[0] && words[1] === item && words.length === 2;
                }).length > 0;
                
                // Debug: Log leaf detection
                
                  
                let count = 0;
                if (isLeaf) {
                  // Show count for leaf item
                  const leafItem = data.find(dataItem => {
                    const words = dataItem.name.split(' ');
                    return words[0] === selectedLevels[0] && words[1] === item && words.length === 2;
                  });
                  count = leafItem ? (itemCount[leafItem.id] || 0) : 0;
                } else {
                  // Show sum of children for parent item
                  const childrenItems = data.filter(dataItem => {
                    const words = dataItem.name.split(' ');
                    return words[0] === selectedLevels[0] && words[1] === item;
                  });
                  count = childrenItems.reduce((sum, childItem) => {
                    return sum + (itemCount[childItem.id] || 0);
                  }, 0);
                }
                
                return (
                  <InventoryItem
                    key={generateRandomKey()}
                    item={item}
                    levelIndex={1}
                    selectedLevels={selectedLevels}
                    isSelected={isSelected}
                    count={count}
                    onPress={() => {
                      
                      if (isLeaf && onLeafItemPress) {
                        // If it's a leaf item, select it AND open the modal
                        const leafItem = data.find(dataItem => {
                          const words = dataItem.name.split(' ');
                          return words[0] === selectedLevels[0] && words[1] === item && words.length === 2;
                        });
                        if (leafItem) {
                          
                          onLevelSelect(1, item); // Select it first
                          onLeafItemPress(leafItem); // Then open modal
                        }
                      } else {
                        // If it's not a leaf item, continue with level selection
                        
                        onLevelSelect(1, item);
                      }
                    }}
                    itemColor={itemColor}
                    showCount={true}
                  />
                );
              })}
            </View>
          </ScrollView>
        </View>
      );
    }
  } else if (levelIndex === 2 && selectedLevels[0] && selectedLevels[1]) {
    // Check if items with this first+second word have more than 2 words
    const itemsWithFirstTwoWords = filteredData.filter(item => {
      const words = item.name.split(' ');
      return words[0] === selectedLevels[0] && words[1] === selectedLevels[1];
    });
    
    // If all items have only 2 words, DON'T show level 3 - it's already a leaf at level 2
    const allTwoWords = itemsWithFirstTwoWords.every(item => item.name.split(' ').length === 2);
    
    if (allTwoWords) {
      // Don't render level 3 for two-word items - they're already leaf at level 2
      return null;
    } else {
      // Show third words for items with more than 2 words
      const thirdWords = [...new Set(
        itemsWithFirstTwoWords
          .filter(item => item.name.split(' ').length > 2)
          .map(item => item.name.split(' ')[2])
      )];
      
      return (
        <View style={styles.listContainer}>
          <Text style={styles.levelLabel}>Sous variants</Text>
          <FlatList
            key={generateRandomKey()}
            data={thirdWords}
            renderItem={({ item }) => {
              const itemColor = getColorFromHash(selectedLevels[0] + ' ' + selectedLevels[1] + ' ' + item);
              const isSelected = selectedLevels[2] === item;
              
              // Check if this is a leaf item (three words)
              const isLeaf = data.filter(dataItem => {
                const words = dataItem.name.split(' ');
                return words[0] === selectedLevels[0] && words[1] === selectedLevels[1] && words[2] === item && words.length === 3;
              }).length > 0;
              
              // Debug: Log leaf detection
              
              
              let count = 0;
              if (isLeaf) {
                // Show count for leaf item
                const leafItem = data.find(dataItem => {
                  const words = dataItem.name.split(' ');
                  return words[0] === selectedLevels[0] && words[1] === selectedLevels[1] && words[2] === item && words.length === 3;
                });
                count = leafItem ? (itemCount[leafItem.id] || 0) : 0;
              } else {
                // Show sum of children for parent item
                const childrenItems = data.filter(dataItem => {
                  const words = dataItem.name.split(' ');
                  return words[0] === selectedLevels[0] && words[1] === selectedLevels[1];
                });
                count = childrenItems.reduce((sum, childItem) => {
                  return sum + (itemCount[childItem.id] || 0);
                }, 0);
              }
              
              return (
                <InventoryItem
                  key={generateRandomKey()}
                  item={item}
                  levelIndex={2}
                  selectedLevels={selectedLevels}
                  isSelected={isSelected}
                  count={count}
                  onPress={() => {
                    
                    if (isLeaf && onLeafItemPress) {
                      // If it's a leaf item, select it AND open the modal
                      const leafItem = data.find(dataItem => {
                        const words = dataItem.name.split(' ');
                        return words[0] === selectedLevels[0] && words[1] === selectedLevels[1] && words[2] === item && words.length === 3;
                      });
                      if (leafItem) {
                        
                        onLevelSelect(2, item); // Select it first
                        onLeafItemPress(leafItem); // Then open modal
                      }
                    } else {
                      // If it's not a leaf item, continue with level selection
                      
                      onLevelSelect(2, item);
                    }
                  }}
                  itemColor={itemColor}
                  showCount={true}
                />
              );
            }}
            keyExtractor={(item, index) => generateRandomKey()}
            horizontal={true}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      );
    }
  } else if (levelIndex === 3 && selectedLevels[0] && selectedLevels[1] && selectedLevels[2]) {
    // Show items with 3+ words as leaf
    const itemsWithFirstThreeWords = filteredData.filter(item => {
      const words = item.name.split(' ');
      return words[0] === selectedLevels[0] && 
             words[1] === selectedLevels[1] && 
             words[2] === selectedLevels[2];
    });
    
    return (
      <View style={styles.listContainer}>
        <FlatList
          key={generateRandomKey()}
          data={itemsWithFirstThreeWords}
          renderItem={({ item }) => {
            const itemColor = getColorFromHash(item.name);
            const isSelected = selectedLevels[3] === item.name;
            
            const count = itemCount[item.id] || 0;
            
                          return (
                <InventoryItem
                  key={generateRandomKey()}
                  item={item.name}
                  levelIndex={3}
                  selectedLevels={selectedLevels}
                  isSelected={isSelected}
                  count={count}
                  onPress={() => {
                    if (onLeafItemPress) {
                      // Level 3 is always a leaf level, so select it AND open the modal
                      
                      onLevelSelect(3, item.name); // Select it first
                      onLeafItemPress(item); // Then open modal
                    }
                  }}
                  itemColor={itemColor}
                  showCount={true}
                />
              );
          }}
          keyExtractor={(item) => generateRandomKey()}
          horizontal={true}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          scrollEnabled={true}
        />
      </View>
    );
  }
  
  return null;
};
