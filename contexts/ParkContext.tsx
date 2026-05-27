import React, { createContext, ReactNode, useContext, useState } from 'react';

interface Park {
  id: string;
  name: string;
  location: string;
  coordinates?: { lat: number; lon: number };
}

interface ParkContextType {
  selectedPark: Park | null;
  setSelectedPark: (park: Park | null) => void;
}

const ParkContext = createContext<ParkContextType | undefined>(undefined);

export function ParkProvider({ children }: { children: ReactNode }) {
  const [selectedPark, setSelectedPark] = useState<Park | null>(null);

  return (
    <ParkContext.Provider value={{ selectedPark, setSelectedPark }}>
      {children}
    </ParkContext.Provider>
  );
}

export function usePark() {
  const context = useContext(ParkContext);
  if (context === undefined) {
    throw new Error('usePark must be used within a ParkProvider');
  }
  return context;
}