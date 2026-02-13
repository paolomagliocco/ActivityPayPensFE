$(document).ready(function() {

  spinnerShowOn = function() {
   var selectorSpinner = document.querySelector("#spinner");
    selectorSpinner.classList.remove("d-none");
  }

  spinnerShowOff = function() {
   var selectorSpinner = document.querySelector("#spinner");
       selectorSpinner.classList.add("d-none");
  }

});