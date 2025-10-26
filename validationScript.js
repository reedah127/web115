/*
note: this is what was written on the form html

form id = myForm

input id = inputField 

USE THIS
*/

// JavaScript code for form validation
// Prevent form from submitting
// Retrieve the input field value
const myForm = document.getElementById('myForm');
const inputField = document.getElementById('inputField');

//event listener
myForm.addEventListener('submit', function(event){
  event.preventDefault();

  //inout value

  const inputValue = inputField.value;

  // Regular expression pattern for alphanumeric input
  //????????? i think this is right 
  const alphanumericInput = /^[a-zA-Z0-9]*$/;

  // Check if the input value matches the pattern
  //somthing is wrong here?
  //test NOT text duh
  if(alphanumericInput.test(inputValue)){
    // Valid input: display confirmation and submit the form
    alert('Form is Sumbitted!')
  }
  // Invalid input: display error message
  else{
    alert("Error: Must be letters and numbers only")
  }

});

