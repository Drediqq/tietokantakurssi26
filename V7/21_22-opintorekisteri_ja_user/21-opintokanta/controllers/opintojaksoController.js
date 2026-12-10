const opintojakso = require('../models/opintojaksoModel');

// Get all opintojakso
exports.getAllOpintojakso = function(request, response) {
    opintojakso.getAll(function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            console.log(dbResult);
            response.json(dbResult);
        }
    });
};

// Get one opintojakso by id
exports.getOneOpintojakso = function(request, response) {
    opintojakso.getOne(request.params.id, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Add new opintojakso
exports.addOpintojakso = function(request, response) {
    opintojakso.add(request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Delete opintojakso by id
exports.deleteOpintojakso = function(request, response) {
    opintojakso.delete(request.params.id, function(err, dbResult) {
        if (err) {
            if (err.errno === 1451) {
                return response.status(409).json({
                    error: 'Ei voi poistaa opintojaksoa kun siellä on arviointeja',
                    errno: err.errno
                });
            }
            return response.status(500).json(err);
        }else {
           response.json({
		affectedRows: Number(dbResult.affectedRows),
		insertId: Number(dbResult.insertId)
	   });
    	}
    });
};
// Update opintojakso by id
exports.updateOpintojakso = function(request, response) {
    opintojakso.update(request.params.id, request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};
