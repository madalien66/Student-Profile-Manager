//1. Creating a global array to store student profiles
let students = [];



//  Defining the addProfile function
function addProfile() {
  // Ask the user for name and course
  let name = prompt("Enter student's name:");
  let course = prompt("Enter student's course:");




  // Checking if both inputs are not empty
  if (name !== "" && course !== "") {
    // Create a new student object
    let studentInfo = {
      name: name,
      course: course
    };




    // Adding the object to the students array
    students.push(studentInfo);



    // Refreshing the list to show the new student and delete button
    displayProfiles();


    // Showing success message in the console
    console.log("Student added:", studentInfo);
    console.log("All students:", students);
  } else {
    // Showing an error message
    alert("Please fill in both name and course!");
  }
}



// Adding click event listener to the button
const addButton = document.querySelector("#addProfile");
addButton.addEventListener("click", addProfile);



//  A function to display profiles on the page
function displayProfiles() {
  const profilesList = document.querySelector("#profiles");
  profilesList.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    let li = document.createElement("li");
    li.innerHTML = `
      ${students[i].name} - ${students[i].course}
      <button onclick="deleteProfile(${i})">Delete</button>
    `;


    //  Adding some background styling
    li.style.backgroundColor = "#e8f0fe";  
    li.style.padding = "8px";
    li.style.margin = "5px 0";
    li.style.borderRadius = "5px";
    li.style.listStyle = "none";


    profilesList.appendChild(li);
  }
}

// A function to delete a profile by index
function deleteProfile(index) {
  students.splice(index, 1);
  displayProfiles();
}


//  A function to clear all the student profiles
function clearAllProfiles() {
  students = [];           // reset the array to empty
  displayProfiles();       // refresh the list (it will be empty now)
}



// Adding a 'click' event listener to the clear all button
const clearButton = document.querySelector("#clearAll");
clearButton.addEventListener("click", clearAllProfiles);