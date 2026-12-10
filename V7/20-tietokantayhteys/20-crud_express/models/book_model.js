const db = require('../db');

const book = {
  getAll: function(callback) {
    db.query('SELECT * FROM book')
      .then(rows => callback(null, rows))
      .catch(err => callback(err, null));
  },

  getOne: function(id, callback) {
    db.query('SELECT * FROM book WHERE id_book = ?', [id])
      .then(rows => callback(null, rows[0] || null))
      .catch(err => callback(err, null));
  },

  add: function(bookData, callback) {
    db.query(
      'INSERT INTO book (name, author, isbn) VALUES (?, ?, ?)',
      [bookData.name, bookData.author, bookData.isbn]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  update: function(id, bookData, callback) {
    db.query(
      'UPDATE book SET name = ?, author = ?, isbn = ? WHERE id_book = ?',
      [bookData.name, bookData.author, bookData.isbn, id]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  delete: function(id, callback) {
    db.query('DELETE FROM book WHERE id_book = ?', [id])
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  }
};

module.exports = book;
