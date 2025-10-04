import { useState, useMemo } from 'react';

export interface DataItem {
  id: number;
  name: string;
  category: string;
}

export const useInventoryData = (data: DataItem[]) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [itemCount, setItemCount] = useState<{ [key: number]: number }>({});

  // Filter data based on selected category
  const filteredData = useMemo(() => {
    return selectedCategory 
      ? data.filter(item => item.category === selectedCategory)
      : data;
  }, [data, selectedCategory]);

  // Get unique categories
  const categories = useMemo(() => {
    return [...new Set(data.map(item => item.category))];
  }, [data]);

  // Get first level words from filtered data
  const firstLevelWords = useMemo(() => {
    return [...new Set(filteredData.map(item => item.name.split(' ')[0]))];
  }, [filteredData]);

  // Calculate max levels based on filtered data
  const maxLevels = useMemo(() => {
    return Math.max(...filteredData.map(item => item.name.split(' ').length));
  }, [filteredData]);

  // Handle category selection
  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
    // Clear selected levels when category changes
    setSelectedLevels([]);
  };

  // Handle level selection
  const handleLevelSelect = (levelIndex: number, value: string) => {
    const newSelectedLevels = [...selectedLevels];
    newSelectedLevels[levelIndex] = value;
    
    // Clear subsequent levels when a level changes
    for (let i = levelIndex + 1; i < newSelectedLevels.length; i++) {
      newSelectedLevels[i] = '';
    }
    
    setSelectedLevels(newSelectedLevels);
  };

  // Handle count changes
  const handleCountChange = (itemId: number, newCount: number) => {
    if (newCount < 0) newCount = 0;
    setItemCount(prev => ({
      ...prev,
      [itemId]: newCount
    }));
  };

  // Get current item ID based on selected path
  const getCurrentItemId = () => {
    const selectedPath = selectedLevels.filter(level => level);
    if (selectedPath.length === 0) return null;
    
    const matchingItem = filteredData.find(item => {
      const words = item.name.split(' ');
      return selectedPath.length === words.length && 
             selectedPath.every((selectedWord, index) => words[index] === selectedWord);
    });
    
    return matchingItem?.id || null;
  };

  // Find matching item for display
  const getMatchingItem = () => {
    const selectedPath = selectedLevels.filter(level => level);
    if (selectedPath.length === 0) return null;
    
    return filteredData.find(item => {
      const words = item.name.split(' ');
      return selectedPath.length === words.length && 
             selectedPath.every((selectedWord, index) => words[index] === selectedWord);
    });
  };

  return {
    selectedCategory,
    selectedLevels,
    itemCount,
    filteredData,
    categories,
    firstLevelWords,
    maxLevels,
    handleCategorySelect,
    handleLevelSelect,
    handleCountChange,
    getCurrentItemId,
    getMatchingItem,
  };
};
