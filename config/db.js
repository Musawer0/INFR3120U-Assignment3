var mongoose = require('mongoose');

// Connect to MongoDB Atlas using the connection string stored in .env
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