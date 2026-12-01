//import dependencies
import { loginUser } from "./auth.js";

//declare variables for html elements
const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const button = document.getElementById("loginButton");

//create event listener for login form submission
form.addEventListener("submit", async (event) => {
  //prevent the default form submission
  event.preventDefault();

  //clear any previous messages
  message.textContent = "";

  //retrieve email and password from input fields
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  //disable login button to prevent multiple submissions
  button.disabled = true;

  //attempt to login the user
  try {
    //authenticate user using email and password
    await loginUser(email, password);

    //redirect user to the main page if login is successful
    window.location.replace("index.html");
  } catch (error) {
    //display error message if login fails
    message.textContent = "Login failed: " + error.message;

    //display error in the console
    console.error("Login error:", error);

    //enable login button to allow user to try again
    button.disabled = false;
  }
});//end event listener
