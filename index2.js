// // // if statement
// // let stock = 4;

// // if (stock<=5){
// //     console.log("Stock is low, please restock your inventory.");
// // }

// // // if else statement

// // let orderAmount = 650;

// // if(orderAmount >=500){
// //     console.log("You are eligible for free shipping.");
// // }
// // else{
// //     console.log("You are not eligible for free shipping.");
// // }

// // //else if statement

// // let speed = 80;

// // if(speed>=100){
// //     console.log("You are exceeding the speed limit, please slow down.");
// // }
// // else if(speed>=80){
// //     console.log("You are driving at a safe speed.");
// // }
// // else{
// //     console.log("You are driving below the speed limit.");
// // }

// // //nested if statement

// // let temperature = 30;
// // let humidity = 80;

// // if(temperature > 25){
// //     if(humidity > 70){
// //         console.log("It's hot and humid.");
// //     }
// //     else{
// //         console.log("It's hot but not humid.");
// //     }
// // }
// // else{
// //     console.log("It's not hot.");
// // }

// // //Ternary Operator

// // let age = 20;

// // let canVote = (age >= 18) ? "You are eligible to vote." : "You are not eligible to vote.";

// // console.log(canVote);

// // //switch statement

// // let page = "about";

// // switch(page){
// //     case "home":
// //         console.log("You are on the home page.");
// //         break;
// //     case "about":
// //         console.log("You are on the about page.");
// //         break;
// //     case "contact":
// //         console.log("You are on the contact page.");
// //         break;
// //     default:
// //         console.log("Page not found.");
// // }

// // for loop

// // for(let i=1; i<=5; i++){
// //     console.log("Iteration number: " + i);
// // }

// // for(let i=1 ; i<=10; i++){
// //     console.log("5 x",i,"=",5*i);
// // }

// // //while loop

// // let j = 3;

// // while(j<=30){
// //     console.log(j);
// //     j+=3;
// // }

// // //do while loop

// // let k = 1;
// // do {
// //     console.log(k);
// //     k+=3;
// // } while(k<=30);

// // let number=10;

// // do{
// //     console.log("Hello World");
// //     number++;
// // }while(number<=5);

// // //break statement

// // for(let i=1; i<=10; i++){
// //     if(i===5){
// //         break;
// //     }   
// //     console.log(i);
// // }

// // //continue statement

// // for(let i=1; i<=10; i++){
// //     if(i===5){
// //         continue;
// //     }
// //     console.log(i);
// // }

// //using normal function
// let addition1=function(a,b){
//     return a+b;
// }

// let subraction1=function(a,b){
//     return a-b;
// }

// let multiplication1=function(a,b){
//     return a*b;
// }

// let division1=function(a,b){
//     return a/b;
// }

// console.log("Addition: ",addition1(10,6));
// console.log("Subraction: ",subraction1(10,6));
// console.log("Multiplication: ",multiplication1(10,6));
// console.log("Division: ",division1(10,6));


// //using arrow function

// // addition

// let addition=(a,b)=>{
//     return a+b;
// }

// //subraction

// let subraction=(a,b)=>{
//     return a-b;
// }

// //multiplication

// let multiplication=(a,b)=>{
//     return a*b;
// }

// //division

// let division=(a,b)=>{
//     return a/b;
// }

// //function call

// console.log("Addition: ",addition(10,5));
// console.log("Subraction: ",subraction(10,5));
// console.log("Multiplication: ",multiplication(10,5));
// console.log("Division: ",division(10,5));

// //shorter version of arrow function

// //addition
// let addition2=(a,b)=>a+b;

// //subraction
// let subraction2=(a,b)=>a-b;

// //multiplication
// let multiplication2=(a,b)=>a*b;

// //division
// let division2=(a,b)=>a/b;

// console.log("Addition: ",addition2(10,7));
// console.log("Subraction: ",subraction2(10,7));
// console.log("Multiplication: ",multiplication2(10,7));
// console.log("Division: ",division2(10,7));


// map()

let numbers=[10,20,30,40,50];

let newNumbers=numbers.map((number)=>{
    return number+10;
})

//filter()

let filteredNumbers=numbers.filter((number)=>{
    return number>30;
})

//find()

let foundNumber=numbers.find((number)=>{
    return number>30;
})  

//findIndex()

let foundIndex=numbers.findIndex((number)=>{
    return number>30;
})

//some()

let hasNumberGreaterThan30=numbers.some((number)=>{
    return number>30;
})

//every()

let allNumbersGreaterThan5=numbers.every((number)=>{
    return number>5;
})

//reduce()

let sum=numbers.reduce((accumulator,number)=>{
    return accumulator+number;
},0)

console.log("New Numbers: ",newNumbers);
console.log("Filtered Numbers: ",filteredNumbers);
console.log("Found Number: ",foundNumber);
console.log("Found Index: ",foundIndex);
console.log("Has Number Greater Than 30: ",hasNumberGreaterThan30);
console.log("All Numbers Greater Than 5: ",allNumbersGreaterThan5);
console.log("Sum: ",sum);

//template literals

let name="HARI";
let age=21;

let message=`My name is ${name} and I am ${age} years old.`;

console.log(message);

//destructuring

let person={
    firstName:"SRI",
    lastName:"RAM",
    age:30
}

let {firstName, lastName} = person;

console.log(firstName);
console.log(lastName);