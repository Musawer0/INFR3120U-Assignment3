var mongoose = require('mongoose');

var assignmentSchema = new mongoose.Schema({   // assignment schema
  courseCode: String,
  title: String,
  dueDate: String,
  priority: String,
  status: String,
  notes: String
});
module.exports = mongoose.model('Assignment', assignmentSchema);