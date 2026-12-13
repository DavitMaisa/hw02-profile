//მოგიყვებით მოკლედ ჩემს შესახებ.
const firstName = "David";
const surName = "Maisuradze";
const homeCity = "Tbilisi";


let age = 37;
let myStatus = "married";
let iLoveMyJob = "websiteDevelopment";
let homeWork = 1;
let firstSessionDone = true;
console.log(`My name is ${firstName} ${surName}. I am ${age} years old. I live in ${homeCity}.  I am ${myStatus}. I love my job as a ${iLoveMyJob}. I have done my ${homeWork} homework. First session done: ${firstSessionDone}`);

homeWork = homeWork + 1;

console.log(`My name is ${firstName} ${surName}. I am ${age} years old. I live in ${homeCity}. I have done my ${homeWork} homework. First session done: ${firstSessionDone}. After my first homework, I have done my second homework: ${homeWork}.`);
console.log(`typeof age: ${typeof age}`);
console.log(`typeof myStatus: ${typeof myStatus}`);
console.log(`typeof iLoveMyJob: ${typeof iLoveMyJob}`);
console.log(`typeof homeWork: ${typeof homeWork}`);
console.log(`typeof firstSessionDone: ${typeof firstSessionDone}`);