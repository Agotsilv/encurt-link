import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  // Get from local storage then parse stored json or return initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

export const useShortenedLinks = () => {
  const [links, setLinks] = useLocalStorage('shortenedLinks', []);

  const addLink = (linkData) => {
    const newLink = {
      id: Date.now().toString(),
      ...linkData,
      clickCount: 0,
      createdAt: new Date().toISOString(),
    };
    setLinks(prev => [newLink, ...prev]);
    return newLink;
  };

  const incrementClickCount = (id) => {
    setLinks(prev => prev.map(link => 
      link.id === id 
        ? { ...link, clickCount: link.clickCount + 1 }
        : link
    ));
  };

  const deleteLink = (id) => {
    setLinks(prev => prev.filter(link => link.id !== id));
  };

  const clearHistory = () => {
    setLinks([]);
  };

  return {
    links,
    addLink,
    incrementClickCount,
    deleteLink,
    clearHistory
  };
};