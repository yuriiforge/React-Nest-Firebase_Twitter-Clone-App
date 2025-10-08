import { formatDistanceToNow } from 'date-fns';

export const formatTimeAgo = (date: string | Date): string => {
  if (!date) {
    return '';
  }

  try {
    const dateObject = typeof date === 'string' ? new Date(date) : date;

    if (isNaN(dateObject.getTime())) {
      console.error('Invalid date provided to formatTimeAgo:', date);
      return '';
    }

    return formatDistanceToNow(dateObject, { addSuffix: true });
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};
