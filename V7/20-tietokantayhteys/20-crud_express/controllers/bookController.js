const book = require('../models/book_model');

// Get all books
exports.getAllBooks = function(request, response) {
    book.getAll(function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            console.log(dbResult);
            response.json(dbResult);
        }
    });
};

// Get one book by id
exports.getOneBook = function(request, response) {
    book.getOne(request.params.id, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Add new book
exports.addBook = function(request, response) {
    book.add(request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Delete book by id
exports.deleteBook = function(request, response) {
    book.delete(request.params.id, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Update book by id
exports.updateBook = function(request, response) {
    book.update(request.params.id, request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};
