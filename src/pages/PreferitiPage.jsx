import { Link } from "react-router-dom";
import { usePreferiti } from "../context/PreferitiContext";

export default function PreferitiPage({ personaggi }) {
  const { preferiti, removePreferito } = usePreferiti();

  const personaggiPreferiti = personaggi.filter((p) =>
    preferiti.includes(p.id)
  );

  return (
    <div className="container">
      <h1>Lista di preferiti</h1>
      <ul>
        {personaggiPreferiti.map((personaggio) => (
          <li key={personaggio.id}>
            <Link to={`/personaggi/${personaggio.id}`}>{personaggio.name}</Link>
            <button
              className="btn btn-danger"
              onClick={() => removePreferito(personaggio.id)}
            >
              Rimuovi
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
