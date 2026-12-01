var express = require('express');
var router = express.Router();
var Assignment = require('../models/assignment');

// check if user is logged in before allowing create, update, or delete
function requireAuth(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/auth/login');
}

/* READ - Display public directory listing of all assignments from MongoDB */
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

/* CREATE (Form) - Render the page to add a new assignment */
router.get('/add', requireAuth, function(req, res, next) {
  res.render('assignments/add', {
    title: 'Add Assignment'
  });
});
/* CREATE (Submit) - Save new assignment document into MongoDB Atlas */
router.post('/add', requireAuth, function(req, res, next) {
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
/* UPDATE (Form) - Find existing assignment by ID and display pre-filled edit form */
router.get('/edit/:id', requireAuth, function(req, res, next) {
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
/* UPDATE (Submit) - Save edited assignment fields back to MongoDB */
router.post('/edit/:id', requireAuth, function(req, res, next) {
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
/* DELETE - Remove selected assignment document by ID from MongoDB */
router.post('/delete/:id', requireAuth, function(req, res, next) {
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