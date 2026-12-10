const opiskelija = require('../models/opiskelijaModel');

// Get all opiskelija
exports.getAllOpiskelija = function(request, response) {
    opiskelija.getAll(function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            console.log(dbResult);
            response.json(dbResult);
        }
    });
};

// Get one opiskelija by id
exports.getOneOpiskelija = function(request, response) {
    opiskelija.getOne(request.params.id, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Add new opiskelija
exports.addOpiskelija = function(request, response) {
    opiskelija.add(request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Delete opiskelija by id
exports.deleteOpiskelija = function(request, response) {
    opiskelija.delete(request.params.id, function(err, dbResult) {
        if (err) {
            if (err.errno === 1451) {
                return response.status(409).json({
                    error: 'Ei voi poistaa opiskelijaa kun sillä on arviointeja',
                    errno: err.errno
                });
            }
            return response.status(500).json(err);

        } else {
	    response.json({
              affectedRows: Number(dbResult.affectedRows),
              insertId: Number(dbResult.insertId)
            });        
         }
    });
};



// Update opiskelija by id
exports.updateOpiskelija = function(request, response) {
    opiskelija.update(request.params.id, request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};
