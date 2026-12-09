import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type { Vehicle } from '../types';
import { VEHICLES } from '../data/vehicles';

type VehicleStatus = Vehicle['status'];

interface VehicleContextValue {
  vehicles: Vehicle[];
  get: (id: string) => Vehicle | undefined;
  forOwner: (ownerId: string) => Vehicle[];
  add: (input: Omit<Vehicle, 'id' | 'rating' | 'reviewCount' | 'documents' | 'distanceKm'>) => Vehicle;
  update: (id: string, patch: Partial<Vehicle>) => void;
  remove: (id: string) => void;
  setStatus: (id: string, status: VehicleStatus) => void;
}

const VehicleContext = createContext<VehicleContextValue | null>(null);

export function VehicleProvider({ children }: { children: ReactNode }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(VEHICLES);

  const get = useCallback(
    (id: string) => vehicles.find((v) => v.id === id),
    [vehicles]
  );

  const forOwner = useCallback(
    (ownerId: string) => vehicles.filter((v) => v.ownerId === ownerId),
    [vehicles]
  );

  const add = useCallback(
    (input: Omit<
      Vehicle,
      'id' | 'rating' | 'reviewCount' | 'documents' | 'distanceKm'
    >) => {
      const vehicle: Vehicle = {
        ...input,
        id: `v-${Date.now()}`,
        rating: 0,
        reviewCount: 0,
        documents: [
          {
            id: 'd-new',
            type: 'RC',
            status: 'pending',
            submittedAt: new Date().toISOString().slice(0, 10),
          },
        ],
        distanceKm: 10,
      };
      setVehicles((prev) => [vehicle, ...prev]);
      return vehicle;
    },
    []
  );

  const update = useCallback((id: string, patch: Partial<Vehicle>) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...patch, id: v.id } : v))
    );
  }, []);

  const remove = useCallback((id: string) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const setStatus = useCallback(
    (id: string, status: VehicleStatus) => {
      setVehicles((prev) =>
        prev.map((v) => (v.id === id ? { ...v, status } : v))
      );
    },
    []
  );

  return (
    <VehicleContext.Provider
      value={{ vehicles, get, forOwner, add, update, remove, setStatus }}
    >
      {children}
    </VehicleContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useVehicles() {
  const ctx = useContext(VehicleContext);
  if (!ctx)
    throw new Error('useVehicles must be used within a VehicleProvider');
  return ctx;
}
