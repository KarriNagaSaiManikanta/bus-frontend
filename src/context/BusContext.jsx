import {
  createContext,
  useContext,
  useState
} from "react";

const BusContext =
  createContext();

export function BusProvider({
  children
}) {
  const [selectedBus,
    setSelectedBus] =
    useState(null);

  const [selectedSeats,
    setSelectedSeats] =
    useState([]);

  return (
    <BusContext.Provider
      value={{
        selectedBus,
        setSelectedBus,
        selectedSeats,
        setSelectedSeats
      }}
    >
      {children}
    </BusContext.Provider>
  );
}

export function useBus() {
  return useContext(
    BusContext
  );
}