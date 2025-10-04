// Simple random key generator
export const generateRandomKey = () => Math.random().toString(36).substr(2, 9);

// Function to get color based on string hash (0-19)
export const getColorFromHash = (str: string): string => {
  const lightColors = [
    '#FFFDE7', // Light Amber
    '#E8EAF6', // Light Indigo
    '#FCE4EC', // Light Magenta
    '#E0F2F1', // Light Teal
    '#F9FBE7', // Light Lime Green
    '#E3F2FD', // Light Blue Grey
    '#FFF8E1', // Light Yellow
    '#E8F5E8', // Light Emerald
    '#F3E5F5', // Light Deep Purple
    '#FBE9E7', // Light Deep Orange
    '#E1F5FE', // Light Cyan
    '#FCE4EC', // Light Pink
    '#F1F8E9', // Light Light Green
    '#E0F7FA', // Light Aqua
    '#FFF3E0', // Light Orange
    '#F3E5F5', // Light Violet
    '#E8F5E8', // Light Green
    '#F3E5F5', // Light Purple
    '#F1F8E9', // Light Lime
    '#E3F2FD'  // Light Blue
  ];

  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) & 0xffffffff;
  }
  return lightColors[Math.abs(hash) % 20];
};

// Function to format title by replacing underscores with spaces
export const formatTitle = (title: string) => {
  return title.replace(/_/g, ' ');
};

// Function to get dark version of light color
export const getDarkColor = (lightColor: string): string => {
  // Convert hex to RGB and darken
  const hex = lightColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Darken by reducing brightness to 40%
  const darkR = Math.round(r * 0.4);
  const darkG = Math.round(g * 0.4);
  const darkB = Math.round(b * 0.4);
  
  return `rgb(${darkR}, ${darkG}, ${darkB})`;
};
