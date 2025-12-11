import axios from "axios";
import { useEffect, useState } from "react";
import Card from "../components/Card";

export default function Characters() {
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
      <div className="container py-5">
        <section>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
            {personaggi.map((personaggio) => (
              <div className="col" key={personaggio.id}>
                <Card personaggio={personaggio} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
