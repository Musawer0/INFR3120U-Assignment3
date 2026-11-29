var express = require('express');
var router = express.Router();
var Assignment = require('../models/assignment');

// show all assignments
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
// show add form
router.get('/add', function(req, res, next) {
  res.render('assignments/add', {
    title: 'Add Assignment'
  });
});
// save new assignment
router.post('/add', function(req, res, next) {
  var newAssignment = new Assignment({
    courseCode: req.body.courseCode,
    title: req.body.title,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status,
    notes: req.body.notes
  });
  newAssignment.save()
    .then(function() {
      res.redirect('/assignments');
    })
    .catch(function(err) {
      console.log(err);
      next(err);
    });
});
// show edit form
router.get('/edit/:id', function(req, res, next) {
  var id = req.params.id;
  Assignment.findById(id)
    .then(function(assignmentToEdit) {
      res.render('assignments/edit', {
        title: 'Edit Assignment',
        assignment: assignmentToEdit
      });
    })
    .catch(function(err) {
      console.log(err);
      next(err);
    });
});
// update assignment
router.post('/edit/:id', function(req, res, next) {
  var id = req.params.id;
  Assignment.findByIdAndUpdate(id, {
    courseCode: req.body.courseCode,
    title: req.body.title,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status,
    notes: req.body.notes
  })
    .then(function() {
      res.redirect('/assignments');
    })
    .catch(function(err) {
      console.log(err);
      next(err);
    });
});
// delete assignment
router.post('/delete/:id', function(req, res, next) {
  var id = req.params.id;
  Assignment.findByIdAndDelete(id)
    .then(function() {
      res.redirect('/assignments');
    })
    .catch(function(err) {
      console.log(err);
      next(err);
    });
});
module.exports = router;