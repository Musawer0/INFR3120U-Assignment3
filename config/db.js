var mongoose = require('mongoose');

// connect to mongodb
function connectDB() {
  mongoose.connect(process.env.MONGODB_URI)
    .then(function () {
      console.log('Connected to MongoDB Atlas');
    })
    .catch(function (err) {
      console.log('MongoDB connection error:', err);
    });
}

module.exports = connectDB;