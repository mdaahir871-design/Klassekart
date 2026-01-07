import { useState } from "react";
import "./App.css";
import { generateNewSeating } from "../src/Utils/seatingLogic";

const students = [
  "Ola","Kari","Per","Anne","Ali","Sara","Emma","Jonas",
  "Nora","Isak","Lina","Mohamed","Mia","Elias","Thea","Sander",
  "Ida","Leo","Sofia","Mats","Ella","Noah","Olivia","Filip",
  "Emilie","Jakob","Ingrid","Martin"
];

export default function App() {
  const [previousSeats, setPreviousSeats] = useState([]);
  const [seats, setSeats] = useState([]);

  function lagNyttKlassekart() {
    const nyttKart = generateNewSeating(students, previousSeats);
    setSeats(nyttKart);
    setPreviousSeats(nyttKart);
  }

  return (
    <div className="app">
      <h1>Klassekart</h1>

      <div className="klassekart">
        {seats.map((pult, index) => (
          <div key={index} className="pult">
            <div className="elev">{pult[0]}</div>
            <div className="elev">{pult[1]}</div>
          </div>
        ))}
      </div>

      <button className="generer-btn" onClick={lagNyttKlassekart}>
        Generer nytt klassekart
      </button>
    </div>
  );
}
