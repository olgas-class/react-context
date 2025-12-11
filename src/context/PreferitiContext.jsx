import { createContext, useContext, useState } from "react";

const PreferitiContext = createContext();

// Creo il provider
function PreferitiProvider({ children }) {
  const [preferiti, setPreferiti] = useState([]);

  function isPreferito(id) {
    return preferiti.includes(id);
  }

  function addPreferito(id) {
    setPreferiti((current) => [...current, id]);
  }

  function removePreferito(id) {
    setPreferiti((current) => current.filter((prefId) => id !== prefId));
  }

  const contextValue = {
    preferiti,
    isPreferito,
    addPreferito,
    removePreferito,
  };

  return (
    <PreferitiContext.Provider value={contextValue}>
      {children}
    </PreferitiContext.Provider>
  );
}
// creo il hook per il consumer
function usePreferiti() {
  const value = useContext(PreferitiContext);
  return value;
}

export { PreferitiProvider, usePreferiti };
