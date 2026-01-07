// Stokker liste tilfeldig
function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

// Lager nytt klassekart
// Ingen elever sitter ved siden av noen de har sittet ved siden av før
export function generateNewSeating(students, previousSeats) {
  let newSeats = [];
  let attempts = 0;
  let hasOldPair = false;

  do {
    const shuffled = shuffle(students);
    newSeats = [];
    hasOldPair = false;

    for (let i = 0; i < shuffled.length; i += 2) {
      newSeats.push([shuffled[i], shuffled[i + 1]]);
    }

    // Sjekk om noen par har sittet sammen før
    previousSeats.forEach(prev => {
      newSeats.forEach(pair => {
        if (prev.includes(pair[0]) && prev.includes(pair[1])) {
          hasOldPair = true;
          console.log(
            "❌ Gammelt par funnet:",
            pair[0],
            "og",
            pair[1]
          );
        }
      });
    });

    attempts++;
  } while (hasOldPair && attempts < 100);

  return newSeats;
}
