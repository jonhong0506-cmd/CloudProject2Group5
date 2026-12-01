//import dependencies
import { registerUser } from "./auth.js";

//declare variables for html elements
const form = document.getElementById("registerForm");
const message = document.getElementById("message");
const button = document.getElementById("registerButton");

//create event listener for registration form submission
form.addEventListener("submit", async (event) => {
  //prevent the default form submission
  event.preventDefault();

  //clear any previous messages
  message.textContent = "";

  //retrieve email, password and confirm password from input fields
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;

  //validate that password contains at least 6 characters
  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    return;
  }

  //validate that both passwords match
  if (password !== confirm) {
    message.textContent = "Passwords do not match.";
    return;
  }

  //disable register button to prevent multiple submissions
  button.disabled = true;

  //attempt to register the user
  try {
    //register new user using email and password
    await registerUser(email, password);

    //redirect user to the main page if registration is successful
    window.location.replace("index.html");
  } catch (error) {
    //display error message if registration fails
    message.textContent = "Registration failed: " + error.message;

    //enable register button to allow user to try again
    button.disabled = false;
  }
});//end event listener
