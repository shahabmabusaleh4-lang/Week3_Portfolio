function displayStudentDetails(fullName, studentId, labGroup) {
  console.log("Student Name: " + fullName);
  console.log("Student ID: " + studentId);
  console.log("Lab Group: " + labGroup);
}

//Arrow function that displays your favourite programming language
const showFavouriteLanguage = (language) => {
  console.log("Favourite Programming Language: " + language);
};

//Sum the last 4 digits of your Student ID
const calculateVerificationNumber = (studentId) => {
  const lastFourDigits = studentId.trim().slice(-4);
  let sum = 0;

  for (let i = 0; i < lastFourDigits.length; i++) {
    sum += Number(lastFourDigits[i]);
  }

  return sum;
};


const fullName = "Shah Saleh";
const studentId = "U2967914";
const labGroup = "Group 18";
const favouriteLanguage = "JavaScript";

displayStudentDetails(fullName, studentId, labGroup);

//Display current date and time (DD/MM/YYYY HH:MM:SS)
const currentDateTime = new Date();
const formattedDateTime = currentDateTime
  .toLocaleString("en-GB", { hour12: false })
  .replace(",", "");

console.log("Current Date and Time:");
console.log(formattedDateTime);

showFavouriteLanguage(favouriteLanguage);

const verificationNumber = calculateVerificationNumber(studentId);
console.log("Verification Number: " + verificationNumber);