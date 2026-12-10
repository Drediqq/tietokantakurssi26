const borrower = require('../models/borrower_model');

// Get all borrowers
exports.getAllBorrowers = function(request, response) {
    borrower.getAll(function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            console.log(dbResult);
            response.json(dbResult);
        }
    });
};

// Get one borrower by id
exports.getOneBorrower = function(request, response) {
    borrower.getOne(request.params.id, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Add new borrower
exports.addBorrower = function(request, response) {
    borrower.add(request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Delete borrower by id
exports.deleteBorrower = function(request, response) {
    borrower.delete(request.params.id, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};

// Update borrower by id
exports.updateBorrower = function(request, response) {
    borrower.update(request.params.id, request.body, function(err, dbResult) {
        if (err) {
            response.json(err);
        } else {
            response.json(dbResult);
        }
    });
};
