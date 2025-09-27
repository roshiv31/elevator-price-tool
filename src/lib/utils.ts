// Utility functions for elevator parts processing

export function extractBrandFromTitle(title: string): string | null {
  const commonBrands = [
    'Otis', 'KONE', 'Schindler', 'ThyssenKrupp', 'Mitsubishi', 'Hitachi',
    'Fujitec', 'Toshiba', 'Hyundai', 'LG', 'Samsung', 'Sigma', 'Express',
    'Falconi', 'Kleemann', 'Stannah', 'Schumacher', 'Wittur', 'Kale',
    'Bosch', 'Siemens', 'ABB', 'Schneider', 'Eaton', 'GE', 'Westinghouse'
  ];

  const titleUpper = title.toUpperCase();
  
  for (const brand of commonBrands) {
    if (titleUpper.includes(brand.toUpperCase())) {
      return brand;
    }
  }

  return null;
}

export function extractPartNumber(title: string): string | null {
  // Common patterns for part numbers
  const patterns = [
    /[A-Z]{2,4}\d{3,6}[A-Z]?/g, // e.g., OT1234, KONE5678A
    /\d{3,6}[A-Z]{2,4}/g, // e.g., 1234OT, 5678KONE
    /[A-Z]\d{2,4}[A-Z]\d{2,4}/g, // e.g., A123B456
    /[A-Z]{2,3}-\d{3,6}/g, // e.g., OT-1234, KN-5678
    /\d{3,6}-\d{2,4}/g, // e.g., 1234-56, 5678-90
  ];

  for (const pattern of patterns) {
    const matches = title.match(pattern);
    if (matches && matches.length > 0) {
      return matches[0];
    }
  }

  return null;
}

export function cleanPrice(price: string): string {
  // Remove currency symbols and normalize price format
  return price
    .replace(/[^\d.,]/g, '') // Remove non-numeric characters except . and ,
    .replace(/,/g, '') // Remove commas
    .trim();
}

export function normalizePrice(price: string): number {
  const cleaned = cleanPrice(price);
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

export function categorizePart(title: string): string {
  const titleLower = title.toLowerCase();
  
  const categories = {
    'Motor': ['motor', 'drive', 'traction', 'gear'],
    'Sensor': ['sensor', 'detector', 'switch', 'limit'],
    'Controller': ['controller', 'board', 'pcb', 'circuit'],
    'Button': ['button', 'call', 'panel', 'keypad'],
    'Cable': ['cable', 'wire', 'harness', 'rope'],
    'Door': ['door', 'gate', 'operator'],
    'Brake': ['brake', 'braking', 'coil'],
    'Safety': ['safety', 'emergency', 'overspeed'],
    'Display': ['display', 'indicator', 'led', 'lcd'],
    'Power': ['power', 'supply', 'transformer', 'inverter']
  };

  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => titleLower.includes(keyword))) {
      return category;
    }
  }

  return 'Other';
}

export function validateUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
} 