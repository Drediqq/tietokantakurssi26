const db = require('../db');

const arviointi = {
  getAll: function(callback) {
    db.query('SELECT * FROM arviointi')
      .then(rows => callback(null, rows))
      .catch(err => callback(err, null));
  },

  getOne: function(id, callback) {
    db.query('SELECT * FROM arviointi WHERE idArviointi = ?', [id])
      .then(rows => callback(null, rows[0] || null))
      .catch(err => callback(err, null));
  },

  add: function(arviointiData, callback) {
    db.query(
      'INSERT INTO arviointi (paivamaara, arvosana, idOpiskelija, idOpintojakso) VALUES (?, ?, ?, ?)',
      [arviointiData.paivamaara, arviointiData.arvosana, arviointiData.idOpiskelija, arviointiData.idOpintojakso]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  update: function(id, arviointiData, callback) {
    db.query(
      'UPDATE arviointi SET paivamaara = ?, arvosana = ?, idOpiskelija = ?, idOpintojakso = ? WHERE idArviointi = ?',
      [arviointiData.paivamaara, arviointiData.arvosana, arviointiData.idOpiskelija, arviointiData.idOpintojakso, id]
    )
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  },

  delete: function(id, callback) {
    db.query('DELETE FROM arviointi WHERE idArviointi = ?', [id])
      .then(result => callback(null, result))
      .catch(err => callback(err, null));
  }
};

module.exports = arviointi;
