import { useState } from "react";
import "./App.css";

const students = [
  "Ola",
  "Kari",
  "Per",
  "Anne",
  "Ali",
  "Sara",
  "Emma",
  "Jonas",
  "Nora",
  "Isak",
  "Lina",
  "Mohamed",
  "Mia",
  "Elias",
  "Thea",
  "Sander",
  "Ida",
  "Leo",
  "Sofia",
  "Mats",
  "Ella",
  "Noah",
  "Olivia",
  "Filip",
  "Emilie",
  "Jakob",
  "Ingrid",
  "Martin"
];

// Stokker liste tilfeldig
function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

// Lager nytt klassekart
// Ingen sitter med samme person som sist
function generateNewSeating(students, previousSeats) {
  let newSeats = [];
  let attempts = 0;

  do {
    const shuffled = shuffle(students);
    newSeats = [];

    for (let i = 0; i < shuffled.length; i += 2) {
      newSeats.push([shuffled[i], shuffled[i + 1]]);
    }

    attempts++;
  } while (
    previousSeats.some(prev =>
      newSeats.some(
        pair =>
          prev.includes(pair[0]) && prev.includes(pair[1])
      )
    ) &&
    attempts < 100
  );

  return newSeats;
}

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

        <button className="generer-btn" onClick={lagNyttKlassekart}>
          Generer nytt klassekart
        </button>
      </div>
    </div>
  );
}



