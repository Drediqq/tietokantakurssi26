const db = require('../db');

const opiskelija = {
  getAll: function(callback) {
    db.query('SELECT * FROM opiskelija')
      .then(rows => callback(null, rows))
      .catch(err => callback(err, null));
  },

  getOne: function(id, callback) {
    db.query('SELECT * FROM opiskelija WHERE idOpiskelija = ?', [id])
      .then(rows => callback(null, rows[0] || null))
      .catch(err => callback(err, null));
  },

  add: function(opiskelijaData, callback) {
    db.query(
      'INSERT INTO opiskelija (etunimi, sukunimi, osoite, luokkatunnus) VALUES (?, ?, ?, ?)',
      [opiskelijaData.etunimi, opiskelijaData.sukunimi, opiskelijaData.osoite, opiskelijaData.luokkatunnus]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  update: function(id, opiskelijaData, callback) {
    db.query(
      'UPDATE opiskelija SET etunimi = ?, sukunimi = ?, osoite = ?, luokkatunnus = ? WHERE idOpiskelija = ?',
      [opiskelijaData.etunimi, opiskelijaData.sukunimi, opiskelijaData.osoite, opiskelijaData.luokkatunnus, id]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  delete: function(id, callback) {
    db.query('DELETE FROM opiskelija WHERE idOpiskelija = ?', [id])
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  }
};

module.exports = opiskelija;
