//import dependencies
import { auth } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

//create function to register a new user using email and password
export function registerUser(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}//end function

//create function to login an existing user using email and password
export function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}//end function

//create function to logout the current user
export function logoutUser() {
  return signOut(auth);
}//end function

//create function to monitor changes in the user's authentication state
export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}//end function
