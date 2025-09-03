// Mock data for link shortener
export const mockShortenedLinks = [
  {
    id: '1',
    originalUrl: 'https://www.google.com/search?q=react+development+best+practices',
    shortCode: 'abc123',
    customAlias: '',
    shortUrl: 'https://short.ly/abc123',
    clickCount: 15,
    createdAt: new Date('2025-01-15T10:30:00').toISOString(),
  },
  {
    id: '2',
    originalUrl: 'https://github.com/facebook/react',
    shortCode: 'react-repo',
    customAlias: 'react-repo',
    shortUrl: 'https://short.ly/react-repo',
    clickCount: 8,
    createdAt: new Date('2025-01-14T15:45:00').toISOString(),
  },
  {
    id: '3',
    originalUrl: 'https://tailwindcss.com/docs/installation',
    shortCode: 'xyz789',
    customAlias: '',
    shortUrl: 'https://short.ly/xyz789',
    clickCount: 3,
    createdAt: new Date('2025-01-13T09:15:00').toISOString(),
  }
];

// Mock function to generate short codes
export const generateShortCode = () => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Mock function to validate URL
export const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};