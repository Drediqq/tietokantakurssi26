const db = require('../db');

const opintojakso = {
  getAll: function(callback) {
    db.query('SELECT * FROM opintojakso')
      .then(rows => callback(null, rows))
      .catch(err => callback(err, null));
  },

  getOne: function(id, callback) {
    db.query('SELECT * FROM opintojakso WHERE idOpintojakso = ?', [id])
      .then(rows => callback(null, rows[0] || null))
      .catch(err => callback(err, null));
  },

  add: function(opintojaksoData, callback) {
    db.query(
      'INSERT INTO opintojakso (koodi, laajuus, nimi) VALUES (?, ?, ?)',
      [opintojaksoData.koodi, opintojaksoData.laajuus, opintojaksoData.nimi]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  update: function(id, opintojaksoData, callback) {
    db.query(
      'UPDATE opintojakso SET koodi = ?, laajuus = ?, nimi = ? WHERE idOpintojakso = ?',
      [opintojaksoData.koodi, opintojaksoData.laajuus, opintojaksoData.nimi, id]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  delete: function(id, callback) {
    db.query('DELETE FROM opintojakso WHERE idOpintojakso = ?', [id])
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  }
};

module.exports = opintojakso;
