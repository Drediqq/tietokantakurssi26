var express = require('express');
var router = express.Router();

//middleware
router.use(function(req, res, next) {
  console.log('Middleware.. route: ', req.originalUrl);
  next(); 
});

//get
router.get('/example', function(req, res) {
  res.send('tämä on GET /users/example');
});

//get 1 para
router.get('/example/:name', function(req, res) {
  res.send('Iltaa ' + req.params.name);
});

//get 2 para
router.get('/example2/:firstName/:lastName', function(req, res) {
  res.send('Huomenta ' + req.params.firstName + ' ' + req.params.lastName);
});

//post
router.post('/', function(req, res) {
  res.send(req.body);
});

module.exports = router;
