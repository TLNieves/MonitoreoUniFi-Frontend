import { createContext, useContext, useState } from 'react';

const HandheldContext = createContext();
export const useHandheld = () => useContext(HandheldContext);

export const HandheldProvider = ({ children }) => {
  const [handheldId, setHandheldId] = useState(null);
  return (
    <HandheldContext.Provider value={{ handheldId, setHandheldId }}>
      {children}
    </HandheldContext.Provider>
  );
}; 