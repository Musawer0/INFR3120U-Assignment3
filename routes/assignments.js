var express = require('express');
var router = express.Router();
var Assignment = require('../models/assignment');

// get all assignments
router.get('/', function(req, res, next) {
  Assignment.find()
    .then(function(assignmentList) {
      res.render('assignments/list', {
        title: 'Assignment Directory',
        assignments: assignmentList
      });
    })
    .catch(function(err) {
      console.log(err);
      next(err);
    });
});
module.exports = router;