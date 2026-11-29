// Wait until the page is fully loaded before attaching delete confirmation listeners
document.addEventListener('DOMContentLoaded', function () {
  var deleteForms = document.querySelectorAll('.delete-form');

  // Loop through every delete form in the directory table
  for (var i = 0; i < deleteForms.length; i++) {
    deleteForms[i].addEventListener('submit', function (e) {
      // Ask the user to confirm before deleting the record from MongoDB
      var confirmed = confirm('Are you sure you want to delete this assignment?');
      if (!confirmed) {
        e.preventDefault();
      }
    });
  }
});