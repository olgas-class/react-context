import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import DefaultLayout from "./layouts/DefaultLayout";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import SingleCharacter from "./pages/SingleCharacter";
import NotFound from "./pages/NotFound";
import { PreferitiProvider } from "./context/PreferitiContext";
import PreferitiPage from "./pages/PreferitiPage";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [personaggi, setPersonaggi] = useState([]);

  useEffect(() => {
    fetchPersonaggi();
  }, []);

  function fetchPersonaggi() {
    axios.get(`https://rickandmortyapi.com/api/character/`).then((resp) => {
      setPersonaggi(resp.data.results);
    });
  }

  return (
    <>
      <PreferitiProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<DefaultLayout />}>
              <Route path="/" element={<Home />} />
              <Route
                path="/personaggi"
                element={<Characters personaggi={personaggi} />}
              />
              <Route path="/personaggi/:id" element={<SingleCharacter />} />
              <Route
                path="/personaggi/preferiti"
                element={<PreferitiPage personaggi={personaggi} />}
              />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </PreferitiProvider>
    </>
  );
}

export default App;
