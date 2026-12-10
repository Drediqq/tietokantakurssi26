const arviointi = require('../models/arviointiModel');

// Get all arviointi
exports.getAllArviointi = function(request, response) {
    arviointi.getAll(function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            console.log(dbResult);
            response.json(dbResult);
        }
    });
};

// Get one arviointi by id
exports.getOneArviointi = function(request, response) {
    arviointi.getOne(request.params.id, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Add new arviointi
exports.addArviointi = function(request, response) {
    arviointi.add(request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Delete arviointi by id
exports.deleteArviointi = function(request, response) {
    arviointi.delete(request.params.id, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Update arviointi by id
exports.updateArviointi = function(request, response) {
    arviointi.update(request.params.id, request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};
