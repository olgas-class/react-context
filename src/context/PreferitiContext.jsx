import { createContext, useContext, useState } from "react";

const PreferitiContext = createContext();

function PreferitiProvider({ children }) {
  const [preferiti, setPreferiti] = useState([1]);

  function isPreferito(idPersonaggio) {
    return preferiti.includes(idPersonaggio);
  }

  function addPreferito(idPersonaggio) {
    setPreferiti((current) => [...current, idPersonaggio]);
  }

  function removePreferito(idPersonaggio) {
    setPreferiti((current) => current.filter((id) => id !== idPersonaggio));
  }
  const contextValue = {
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

function usePreferiti() {
  const value = useContext(PreferitiContext);
  return value;
}

export { PreferitiContext, PreferitiProvider, usePreferiti };
