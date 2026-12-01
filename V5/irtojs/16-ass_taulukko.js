// taulukko
const bookArray = [
  { id_book: 1, name: "Kalaretket", author: "Jorma Jormanen", isbn: "978-3213213213" },
  { id_book: 2, name: "Se lep��", author: "Teemu Teemunen", isbn: "978-9999999999" },
  { id_book: 3, name: "Jabbascripts", author: "Luke Skywalker", isbn: "978-7777777777" }
];

// taulukon tietotyyppi
console.log("2. typeof bookArray:", typeof bookArray);
// Vinkki: Array.isArray(bookArray) kertoo tarkemmin, onko kyseessä taulukko (true)

// koko sisält
console.log("3. Koko taulukko:", bookArray);

// eka
console.log("4. Ensimmäinen rivi:", bookArray[0]);

console.log("5. Ensimmäisen kirjan nimi:", bookArray[0].name);

// rivim��rä
console.log("6. Rivien määrä:", bookArray.length);

// kaikkien kirjojen nimet
console.log("7. Kaikkien kirjojen nimet:");
bookArray.forEach((book) => {
  console.log(book.name);
});
