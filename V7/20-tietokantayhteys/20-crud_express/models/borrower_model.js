const db = require('../db');

const borrower = {
  getAll: function(callback) {
    db.query('SELECT * FROM borrower')
      .then(rows => callback(null, rows))
      .catch(err => callback(err, null));
  },

  getOne: function(id, callback) {
    db.query('SELECT * FROM borrower WHERE id_borrower = ?', [id])
      .then(rows => callback(null, rows[0] || null))
      .catch(err => callback(err, null));
  },

  add: function(borrowerData, callback) {
    db.query(
      'INSERT INTO borrower (fname, lname, streetaddress) VALUES (?, ?, ?)',
      [borrowerData.fname, borrowerData.lname, borrowerData.streetaddress]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  update: function(id, borrowerData, callback) {
    db.query(
      'UPDATE borrower SET fname = ?, lname = ?, streetaddress = ? WHERE id_borrower = ?',
      [borrowerData.fname, borrowerData.lname, borrowerData.streetaddress, id]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  delete: function(id, callback) {
    db.query('DELETE FROM borrower WHERE id_borrower = ?', [id])
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  }
};

module.exports = borrower;
