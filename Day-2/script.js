// 🎯 Day 2 – Conditions & Logic
// 🧩 Core Concept Focus
// Conditional statements (if, else if, else)
// Comparison and logical operators
// Decision making based on different inputs
// Strengthening flow-of-control understanding
// 🧠 Questions List


//1 Find the Maximum of Three Numbers

// Input: 10 20 5
// Output: 20
// ✨ Teaches nested or chained conditional logic and comparative reasoning.

// let a=10;
// let b=20;
// let c=5;
// if(a>b){
//     console.log(a)
// }
// else if( b>c){
//     console.log(b)
// }
// else{
//     console.log(c)
// }


// 2. Check if a Number is Positive, Negative, or Zero

// Input: -9
// Output: Negative
// ✨ Practices multi-branch conditions and comparison operators.
// let n = 0;
// if(n<0){
//     console.log("Negative")
// }
// else if(n===0){
//     console.log("zero")
// }
// else{
//     console.log("positive")
// }


// 3. Calculate Electricity Bill
// Input: Units = 230

// Output: Total Bill = ₹1500

// ✨ Applies multiple ranges using chained else if and cumulative logic.

// Example Logic:

// 0–100 units → ₹5 per unit
// 101–200 units → ₹7 per unit
// 201–300 units → ₹10 per unit
// Above 300 units → ₹12 per unit
// 🔍 Teaches: cumulative calculation + condition chaining.

// function billCalculator(units){
//     let total = 0;
//     if(units <= 100){
//         total =  units*5
//     }
//     else if(units <= 200){
//         total = (100)*5 + (units-100)*7
//     }
//     else if( units <= 300){
//         total = (100*5) + (200-100)*7 + (units-200)*10
//     }
//     else {
//         total = (100*5) + (200-100)*7 + (300-200)*10 + (units-300)*12
//     }
//     return total
// }
//   console.log(billCalculator(350))
 
 

// 4. Check if a Character is a Vowel or Consonant

// Input: e
// Output: Vowel
// ✨ Combines logical OR (||) operator and string comparisons.

// let v = "o";
// v = v.toLowerCase()
// if(v =="a" || v == "e" || v =='i'|| v =="o" || v=="u"){
//     console.log("Vowel")
// }
// else{
//     console.log("consonent")
// }


// 5. Check if a Year is a Leap Year

// Input: 2024
// Output: Leap Year
// ✨ Builds compound condition logic using multiple if statements (%4, %100, %400).

// let year = 1900;
// if((year%4 === 0 && year%100 !== 0 )|| (year%400 === 0)){
//     console.log("Leap year")
// }
// else{
//     console.log("not a leap year")
// }



// Homework / Practice Challenge
// 6. Check if a Character is Uppercase, Lowercase, Digit, or Special Character

// Input: A
// Output: Uppercase Letter
// ✨ Teaches use of character code ranges (charCodeAt) and compound logical conditions.
// 🔍 Concepts: ASCII range checks, compound && and || operators.

// let i = "9";
// const a = i.charCodeAt()
// console.log(a)
// if((a > 64) && (a<91) ){
//     console.log("upper Case")
// }
// else if((a > 96) && (a < 123)){
//     console.log("lower case")
// }
// else if((a > 47) && (a < 58)){
//     console.log("digit")
// }
// else if((a > 32) && (a < 47)){
//     console.log("special Charactor")
// }




// 7. Check Triangle Type Using Sides and Angles
// Input: Sides = 3, 4, 5

// Output: Right-Angled Triangle

// ✨ Combines geometric reasoning + Pythagoras theorem check.

// Example Logic:

// If a² + b² = c² → Right-angled
// Else if all sides equal → Equilateral
// Else if any two equal → Isosceles
// Else → Scalene

let a = 4;
let b=3;
let c=5;

if((a*a +b*b) === c*c || (a*a + c*c) === b*b  || (b*b + c*c)=== a*a) {
    console.log("Right angle"); 
}
 else if(a === b && a===c){
    console.log('Equilateral')
 }
 else if(a === b  || b===c || c===a ){
    console.log("Isosceles")
 }
 else{
    console.log("Scalene")
}



// 8. Calculate Income Tax Based on Slabs
// Input: Income = ₹7,50,000

// Output: Tax = ₹62,500

// ✨ Applies progressive slab logic similar to electricity bill but with financial context.

// Example Logic (example slabs):

// Up to ₹2,50,000 → No tax
// ₹2,50,001 – ₹5,00,000 → 5%
// ₹5,00,001 – ₹10,00,000 → 20%
// Above ₹10,00,000 → 30%
// 🔍 Requires cumulative calculation using nested if–else or multiple slab loops.

// function taxCalculator(income){
//     let total = 0;
//      if(income<=250000){
//         console.log("no Tax")
//      }
//      else if(income <= 500000){
//         total = (income-250000)/5
//      }
//      else if(income <= 1000000){
//         total = (500000-250000)/5 + (income-500000)/20
//      }
//      else if(income > 1000000){
//         total = (500000-250000)/5 + (1000000-500000)/20 + (income-1000000)/30
//      }
     
//      return total
     
// }
//  console.log(taxCalculator(750000))




