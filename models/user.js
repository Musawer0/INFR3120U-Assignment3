var mongoose = require('mongoose');

// user schema for google and github logins
var userSchema = new mongoose.Schema({
  provider: String,
  providerId: String,
  displayName: String,
  email: String
});
module.exports = mongoose.model('User', userSchema);