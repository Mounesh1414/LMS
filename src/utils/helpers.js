/**
 * String Utilities
 */
export const stringUtils = {
  /**
   * Capitalize first letter of string
   */
  capitalize: (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  /**
   * Convert camelCase to readable text
   */
  camelCaseToWords: (str) => {
    return str
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (match) => match.toUpperCase())
      .trim();
  },

  /**
   * Truncate string with ellipsis
   */
  truncate: (str, maxLength = 50) => {
    if (!str) return '';
    return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
  },

  /**
   * Generate slug from string
   */
  slugify: (str) => {
    return str
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/^-+|-+$/g, '');
  },
};

/**
 * Number Utilities
 */
export const numberUtils = {
  /**
   * Format number as currency
   */
  formatCurrency: (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  },

  /**
   * Format number with commas
   */
  formatNumber: (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  },

  /**
   * Convert percentage
   */
  toPercentage: (value, total) => {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
  },

  /**
   * Round to specified decimal places
   */
  round: (value, decimals = 2) => {
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
  },
};

/**
 * Date Utilities
 */
export const dateUtils = {
  /**
   * Format date to readable string
   */
  formatDate: (date, format = 'MMM DD, YYYY') => {
    if (!date) return '';
    const d = new Date(date);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return d.toLocaleDateString('en-US', options);
  },

  /**
   * Format date time
   */
  formatDateTime: (date) => {
    if (!date) return '';
    const d = new Date(date);
    const dateStr = d.toLocaleDateString('en-US');
    const timeStr = d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
    return `${dateStr} ${timeStr}`;
  },

  /**
   * Get relative time (e.g., "2 hours ago")
   */
  getRelativeTime: (date) => {
    if (!date) return '';
    const d = new Date(date);
    const now = new Date();
    const seconds = Math.floor((now - d) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + ' years ago';

    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + ' months ago';

    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + ' days ago';

    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + ' hours ago';

    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + ' minutes ago';

    return Math.floor(seconds) + ' seconds ago';
  },

  /**
   * Check if date is today
   */
  isToday: (date) => {
    const today = new Date();
    const d = new Date(date);
    return d.toDateString() === today.toDateString();
  },

  /**
   * Check if date is in the past
   */
  isPast: (date) => {
    return new Date(date) < new Date();
  },

  /**
   * Check if date is in the future
   */
  isFuture: (date) => {
    return new Date(date) > new Date();
  },
};

/**
 * Validation Utilities
 */
export const validateUtils = {
  /**
   * Validate email
   */
  isEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate password strength
   */
  isStrongPassword: (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  },

  /**
   * Validate URL
   */
  isValidURL: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Validate phone number
   */
  isValidPhone: (phone) => {
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone);
  },

  /**
   * Validate username
   */
  isValidUsername: (username) => {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
  },

  /**
   * Check if required field is filled
   */
  isRequired: (value) => {
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return value != null;
  },

  /**
   * Check minimum length
   */
  minLength: (value, length) => {
    return value && value.length >= length;
  },

  /**
   * Check maximum length
   */
  maxLength: (value, length) => {
    return value && value.length <= length;
  },
};

/**
 * Object Utilities
 */
export const objectUtils = {
  /**
   * Deep clone object
   */
  deepClone: (obj) => {
    return JSON.parse(JSON.stringify(obj));
  },

  /**
   * Merge objects
   */
  merge: (...objects) => {
    return objects.reduce((acc, obj) => {
      return { ...acc, ...obj };
    }, {});
  },

  /**
   * Filter out null/undefined values
   */
  compact: (obj) => {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value != null)
    );
  },

  /**
   * Extract specific keys from object
   */
  pick: (obj, keys) => {
    return keys.reduce((result, key) => {
      if (obj.hasOwnProperty(key)) {
        result[key] = obj[key];
      }
      return result;
    }, {});
  },

  /**
   * Omit specific keys from object
   */
  omit: (obj, keys) => {
    const result = { ...obj };
    keys.forEach(key => delete result[key]);
    return result;
  },

  /**
   * Group array by key
   */
  groupBy: (array, key) => {
    return array.reduce((groups, item) => {
      const groupKey = item[key];
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(item);
      return groups;
    }, {});
  },
};

/**
 * Array Utilities
 */
export const arrayUtils = {
  /**
   * Remove duplicates
   */
  unique: (array, key) => {
    if (key) {
      return [...new Map(array.map(item => [item[key], item])).values()];
    }
    return [...new Set(array)];
  },

  /**
   * Flatten array
   */
  flatten: (array) => {
    return array.reduce((flat, toFlatten) => {
      return flat.concat(Array.isArray(toFlatten) ? arrayUtils.flatten(toFlatten) : toFlatten);
    }, []);
  },

  /**
   * Sort array
   */
  sort: (array, key, order = 'asc') => {
    const sorted = [...array];
    sorted.sort((a, b) => {
      const aVal = key ? a[key] : a;
      const bVal = key ? b[key] : b;
      
      if (aVal < bVal) return order === 'asc' ? -1 : 1;
      if (aVal > bVal) return order === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  },

  /**
   * Chunk array into smaller arrays
   */
  chunk: (array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  },
};

/**
 * Local Storage Utilities
 */
export const storageUtils = {
  /**
   * Set item in localStorage
   */
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error setting localStorage:', error);
      return false;
    }
  },

  /**
   * Get item from localStorage
   */
  getItem: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error getting localStorage:', error);
      return defaultValue;
    }
  },

  /**
   * Remove item from localStorage
   */
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing localStorage:', error);
      return false;
    }
  },

  /**
   * Clear localStorage
   */
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },
};

/**
 * Class Utilities
 */
export const classUtils = {
  /**
   * Merge CSS classes
   */
  merge: (...classes) => {
    return classes
      .filter(cls => typeof cls === 'string' && cls.trim())
      .join(' ');
  },

  /**
   * Conditionally add classes
   */
  conditional: (defaultClass, conditions) => {
    return Object.entries(conditions).reduce((classes, [condition, className]) => {
      return condition ? classes + ' ' + className : classes;
    }, defaultClass);
  },
};
