const form = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");
const confirmBox = document.querySelector("#confirmBox");

const fields = [firstName, email, message, consent];


// Show an error message
function showError(input, text) {
  input.classList.add("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = text;
}

// Clear the error
function clearError(input) {
  input.classList.remove("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}



// Check each field
function checkField(input) {
  clearError(input);

  if (input === firstName && input.validity.valueMissing) {
    showError(input, "Please enter your first name.");
    return false;
  }

  
  if (input === email) {
    if (input.validity.valueMissing) {
      showError(input, "Please enter your email.");
      return false;
    } else if (input.validity.typeMismatch) {
      showError(input, "Enter a valid email address.");
      return false;
    }
    
  }


  if (input === message && input.value.length < 10) {
    showError(input, "Please enter at least 10 characters.");
    return false;
  }

  if (input === consent && !input.checked) {
    showError(input, "Please agree to be contacted.");
    return false;
  }

  return true;
}




// Check the form on submit
form.addEventListener("submit", event => {
  event.preventDefault();
  confirmBox.classList.add("d-none");

  let firstInvalid = null;

  for (const input of fields) {
    if (!checkField(input)) {
      if (firstInvalid === null) {
        firstInvalid = input;
      }
    }
  }



if (firstInvalid !== null) {
    firstInvalid.focus();
    return;
  }

  confirmBox.textContent = `Thanks, ${firstName.value}! Your form is complete.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});


// Clear errors as the visitor corrects a field
for (const input of fields) {
  input.addEventListener("input", () => {
    if (input.classList.contains("is-invalid")) {
      checkField(input);
    }
  });
}