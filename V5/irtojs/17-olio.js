// taulukko
const book = {
	bookArray:[
 		{ id_book: 1, name: "Kalaretket", author: "Jorma Jormanen", isbn: "123-3211123" },
 		{ id_book: 2, name: "Se lepÃÃ", author: "Teemu Teemunen", isbn: "999-999999" },
		{ id_book: 3, name: "Jabbascripts", author: "Luke Skywalker", isbn: "777-777777777" }
	],

	getAllBooks() {
   		console.log(this.bookArray);
  	},

	getOneBook(x) {
		if (x >= 0 && x < this.bookArray.length) {
      			console.log(this.bookArray[x]);
    		} else {
      			console.log(`Kirjaa indeksillÃ¤ ${x} ei lÃ¶ytynyt.`);
   	 	}
  	},

	addBook(id_book, name, author, isbn) {
		this.bookArray.push({
			id_book: id_book,
      			name: name,
      			author: author,
      			isbn: isbn
    		});
  	}
};

// testit
console.log("getAllBooks():");
book.getAllBooks();

console.log("\ngetOneBook():");
book.getOneBook(1);

console.log("\naddBook():");
book.addBook(4, "Portinvartija", "Jesse Jessenen", "123-3213123333333");

console.log("\n getAllBooks() uudestaan");
book.getAllBooks();

