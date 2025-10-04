/**
 * Utility functions for consistent time formatting across the app
 * Avoids timezone conversion issues by extracting time directly from ISO strings
 */

export const formatOrderTime = (orderTime: string): string => {
  console.log('🕐 Formatting order time:', orderTime);
  
  try {
    // Direct time extraction approach to avoid timezone issues
    if (orderTime.includes('T')) {
      const timePart = orderTime.split('T')[1];
      if (timePart) {
        const timeOnly = timePart.split('.')[0]; // Remove milliseconds if present
        const [hours, minutes] = timeOnly.split(':');
        const formatted = `${hours}:${minutes}`;
        console.log('🕐 Direct extraction result:', formatted);
        return formatted;
      }
    }
    
    // Fallback to date parsing without forced timezone
    const date = new Date(orderTime);
    const formatted = date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit'
    });
    console.log('🕐 Date parsing fallback:', formatted);
    return formatted;
  } catch (error) {
    console.error('🕐 Time formatting error:', error);
    return '12:00'; // Default fallback
  }
};