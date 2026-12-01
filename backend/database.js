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

//create reference to the volunteers in the database
const volunteersRef = ref(db, "volunteers");

//create function to add a new volunteer
export async function addVolunteer(volunteer) {
  //create a new volunteer reference with a unique key
  const newVolunteerRef = push(volunteersRef);

  //save volunteer information to the database
  await set(newVolunteerRef, volunteer);

  //return the unique key of the new volunteer
  return newVolunteerRef.key;
}//end function

//create function to update an existing volunteer using their id
export function updateVolunteer(volunteerId, volunteer) {
  return update(ref(db, `volunteers/${volunteerId}`), volunteer);
}//end function

//create function to delete a volunteer using their id
export function deleteVolunteer(volunteerId) {
  return remove(ref(db, `volunteers/${volunteerId}`));
}//end function

//create function to monitor changes to volunteers in the database
export function watchVolunteers(callback, onError) {
  return onValue(
    volunteersRef,
    (snapshot) => {
      //return volunteer data or an empty object if no data exists
      callback(snapshot.val() || {});
    },
    //handle errors when retrieving volunteer data
    onError,
  );
}//end function
