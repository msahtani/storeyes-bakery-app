// Utility functions for handling dates in GMT+1 timezone

export const GMT1_TIMEZONE = 'Europe/Paris';

/**
 * Creates a new Date object in GMT+1 timezone
 */
export const createGMT1Date = (dateInput?: string | Date): Date => {
  const date = dateInput ? new Date(dateInput) : new Date();
  return new Date(date.toLocaleString("en-US", { timeZone: GMT1_TIMEZONE }));
};

/**
 * Formats a date string or Date object to display in GMT+1 timezone
 */
export const formatDateGMT1 = (dateInput: string | Date, options?: Intl.DateTimeFormatOptions): string => {
  const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: GMT1_TIMEZONE,
    ...options
  };
  
  return date.toLocaleDateString('fr-FR', defaultOptions);
};

/**
 * Creates a LocalDateTime string (yyyy-MM-ddTHH:mm:ss) in GMT+1 timezone
 */
export const createLocalDateTime = (time: string): string => {
  const gmt1Date = createGMT1Date();
  const [hours, minutes] = time.split(':').map(Number);
  gmt1Date.setHours(hours, minutes, 0, 0);
  
  const year = gmt1Date.getFullYear();
  const month = String(gmt1Date.getMonth() + 1).padStart(2, '0');
  const day = String(gmt1Date.getDate()).padStart(2, '0');
  const formattedHours = String(hours).padStart(2, '0');
  const formattedMinutes = String(minutes).padStart(2, '0');
  
  return `${year}-${month}-${day}T${formattedHours}:${formattedMinutes}:00`;
};