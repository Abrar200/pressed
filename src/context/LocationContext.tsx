import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Location, locations, getLocationById } from '@/data/locationData';

interface LocationContextType {
  selectedLocationId: string | null;
  selectedLocation: Location | null;
  setSelectedLocationId: (id: string | null) => void;
  locations: Location[];
  isLocationSelectorOpen: boolean;
  setIsLocationSelectorOpen: (open: boolean) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

const STORAGE_KEY = 'pressed_selected_location';

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) throw new Error('useLocation must be used within LocationProvider');
  return context;
};

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedLocationId, setSelectedLocationIdState] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [isLocationSelectorOpen, setIsLocationSelectorOpen] = useState(false);

  const setSelectedLocationId = useCallback((id: string | null) => {
    setSelectedLocationIdState(id);
    try {
      if (id) {
        localStorage.setItem(STORAGE_KEY, id);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // localStorage not available
    }
  }, []);

  const selectedLocation = selectedLocationId ? getLocationById(selectedLocationId) || null : null;

  return (
    <LocationContext.Provider
      value={{
        selectedLocationId,
        selectedLocation,
        setSelectedLocationId,
        locations,
        isLocationSelectorOpen,
        setIsLocationSelectorOpen,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};
