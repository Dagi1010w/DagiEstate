import React, { createContext, useContext, useState, ReactNode } from 'react';

// Property shape used across the app (kept minimal and compatible with existing components)
export interface Property {
  id: number;
  title: string;
  type: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  featured?: boolean;
}

interface SavedPropertiesContextValue {
  saved: Property[];
  toggleSaved: (property: Property) => void;
  removeSaved: (id: number) => void;
  isSaved: (id: number) => boolean;
  clearSaved: () => void;
}

const SavedPropertiesContext = createContext<SavedPropertiesContextValue | undefined>(undefined);

export function useSavedProperties() {
  const ctx = useContext(SavedPropertiesContext);
  if (!ctx) throw new Error('useSavedProperties must be used within a SavedPropertiesProvider');
  return ctx;
}

export function SavedPropertiesProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Property[]>([]);

  // optional: persist to AsyncStorage would go here

  const isSaved = (id: number) => saved.some((p) => p.id === id);

  const toggleSaved = (property: Property) => {
    setSaved((curr) => {
      if (curr.some((p) => p.id === property.id)) {
        return curr.filter((p) => p.id !== property.id);
      }
      return [property, ...curr];
    });
  };

  const removeSaved = (id: number) => setSaved((curr) => curr.filter((p) => p.id !== id));

  const clearSaved = () => setSaved([]);

  return (
    <SavedPropertiesContext.Provider value={{ saved, toggleSaved, removeSaved, isSaved, clearSaved }}>
      {children}
    </SavedPropertiesContext.Provider>
  );
}

export default SavedPropertiesContext;
