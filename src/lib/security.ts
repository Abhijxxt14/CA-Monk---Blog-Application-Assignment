import DOMPurify from 'dompurify';
import validator from 'validator';

/**
 * Sanitize HTML content to prevent XSS attacks
 * Uses DOMPurify to strip malicious content while preserving safe HTML
 */
export const sanitizeHTML = (html: string): string => {
  if (!html) return '';
  
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'a', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
    ALLOW_DATA_ATTR: false,
  });
};

/**
 * Sanitize ID to prevent injection attacks
 * Only allows alphanumeric characters and hyphens
 */
export const sanitizeId = (id: string): string => {
  if (!id) return '';
  return id.replace(/[^a-zA-Z0-9-]/g, '');
};

/**
 * Validate blog post input
 * Returns validation result with errors for each field
 */
export interface BlogValidation {
  isValid: boolean;
  errors: {
    title?: string;
    description?: string;
    content?: string;
    coverImage?: string;
    category?: string;
  };
}

const ALLOWED_IMAGE_DOMAINS = [
  'images.unsplash.com',
  'images.pexels.com',
  'cdn.pixabay.com',
  'img.freepik.com',
];

export const validateBlogInput = (input: {
  title: string;
  description: string;
  content: string;
  coverImage: string;
  category: string;
}): BlogValidation => {
  const errors: BlogValidation['errors'] = {};
  let isValid = true;

  // Title validation
  const trimmedTitle = input.title.trim();
  if (!trimmedTitle) {
    errors.title = 'Title is required';
    isValid = false;
  } else if (trimmedTitle.length < 5) {
    errors.title = 'Title must be at least 5 characters';
    isValid = false;
  } else if (trimmedTitle.length > 200) {
    errors.title = 'Title must be less than 200 characters';
    isValid = false;
  }

  // Description validation
  const trimmedDescription = input.description.trim();
  if (!trimmedDescription) {
    errors.description = 'Description is required';
    isValid = false;
  } else if (trimmedDescription.length < 10) {
    errors.description = 'Description must be at least 10 characters';
    isValid = false;
  } else if (trimmedDescription.length > 500) {
    errors.description = 'Description must be less than 500 characters';
    isValid = false;
  }

  // Content validation
  const trimmedContent = input.content.trim();
  if (!trimmedContent) {
    errors.content = 'Content is required';
    isValid = false;
  } else if (trimmedContent.length < 50) {
    errors.content = 'Content must be at least 50 characters';
    isValid = false;
  } else if (trimmedContent.length > 50000) {
    errors.content = 'Content must be less than 50,000 characters';
    isValid = false;
  }

  // Cover Image URL validation
  const trimmedImage = input.coverImage.trim();
  if (!trimmedImage) {
    errors.coverImage = 'Cover image URL is required';
    isValid = false;
  } else if (!validator.isURL(trimmedImage, { protocols: ['https'], require_protocol: true })) {
    errors.coverImage = 'Must be a valid HTTPS URL';
    isValid = false;
  } else {
    // Check if domain is whitelisted
    try {
      const url = new URL(trimmedImage);
      const isAllowedDomain = ALLOWED_IMAGE_DOMAINS.some(domain => url.hostname === domain || url.hostname.endsWith('.' + domain));
      if (!isAllowedDomain) {
        errors.coverImage = `Image must be from: ${ALLOWED_IMAGE_DOMAINS.join(', ')}`;
        isValid = false;
      }
    } catch {
      errors.coverImage = 'Invalid URL format';
      isValid = false;
    }
  }

  // Category validation
  const trimmedCategory = input.category.trim();
  if (!trimmedCategory) {
    errors.category = 'At least one category is required';
    isValid = false;
  } else {
    const categories = trimmedCategory.split(',').map(c => c.trim()).filter(c => c.length > 0);
    if (categories.length === 0) {
      errors.category = 'At least one category is required';
      isValid = false;
    } else if (categories.length > 5) {
      errors.category = 'Maximum 5 categories allowed';
      isValid = false;
    } else if (categories.some(cat => cat.length < 2 || cat.length > 30)) {
      errors.category = 'Each category must be 2-30 characters';
      isValid = false;
    }
  }

  return { isValid, errors };
};

/**
 * Safely format date to avoid crashes on invalid dates
 */
export const formatDateSafe = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Invalid date';
    }
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return 'Invalid date';
  }
};

/**
 * Debounce function to limit rapid function calls
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle function to limit execution frequency
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Check if the user is online
 */
export const isOnline = (): boolean => {
  return typeof navigator !== 'undefined' ? navigator.onLine : true;
};
