//import dependencies
import {
  ref,
  push,
  set,
  update,
  remove,
  onValue,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";
import { db } from "./firebase-config.js";

//create reference to volunteers in the database
const volunteersRef = ref(db, "volunteers");

//create function to add a new volunteer
export async function addVolunteer(volunteer) {
  //generate a unique reference for the new volunteer
  const newVolunteerRef = push(volunteersRef);

  //save volunteer to the database
  await set(newVolunteerRef, volunteer);

  //return the unique key of the volunteer
  return newVolunteerRef.key;
}//end function

//create function to update a volunteer using their id
export function updateVolunteer(volunteerId, volunteer) {
  return update(ref(db, `volunteers/${volunteerId}`), volunteer);
}//end function

//create function to delete a volunteer using their id
export function deleteVolunteer(volunteerId) {
  return remove(ref(db, `volunteers/${volunteerId}`));
}//end function

//create function to listen for changes in the volunteers database
export function watchVolunteers(callback, onError) {
  return onValue(
    volunteersRef,
    (snapshot) => {
      //pass volunteer data to callback or use an empty object if no data exists
      callback(snapshot.val() || {});
    },
    //handle any errors
    onError,
  );
}//end function
