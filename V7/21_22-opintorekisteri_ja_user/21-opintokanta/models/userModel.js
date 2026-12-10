const db = require('../db');
const bcrypt = require('bcryptjs');

const SALTS = 10;

const user = {
  getAll: function(callback) {
    db.query('SELECT username, fname, password FROM `user`')
      .then(rows => callback(null, rows))
      .catch(err => callback(err, null));
  },

  getOne: function(uname, callback) {
    db.query('SELECT username, fname, password FROM `user` WHERE username = ?', [uname])
      .then(rows => callback(null, rows[0] || null))
      .catch(err => callback(err, null));
  },

  add: function(userData, callback) {
    bcrypt.hash(userData.password, SALTS)
      .then(hashedPassword => {
        return db.query(
          'INSERT INTO `user` (username, fname, password) VALUES (?, ?, ?)',
          [userData.username, userData.fname, hashedPassword]
        );
      })
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  update: function(uname, userData, callback) {
    const newUsername = userData.username || uname;
    bcrypt.hash(userData.password || '', SALTS)
      .then(hashedPassword => {
        return db.query(
          'UPDATE `user` SET username = ?, fname = ?, password = ? WHERE username = ?',
          [newUsername, userData.fname, hashedPassword, uname]
        );
      })
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  delete: function(uname, callback) {
    db.query('DELETE FROM `user` WHERE username = ?', [uname])
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  }
};

module.exports = user;
