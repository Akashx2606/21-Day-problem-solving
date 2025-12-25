// Day 3 – Loops & Patterns
// 🧩 Core Concept Focus
// Nested Loops
// Pattern Printing with Logic and Symmetry
// Understanding iteration depth for shapes and designs
// 🧠 Questions List

// 1. Print Right-Angled Star Triangle

// Input: Rows = 5

// Output:

// *
// **
// ***
// ****
// *****
// ✨ Teaches nested loops and increasing sequence printing.

//    let n= 5;
//     for(let i=1;i<=n;i++){
//       let bag = "";
//       for(let j=1;j<=i;j++){
//         bag = bag+"*";
//       } 
//     console.log(bag)
//  }





// 2. Print Inverted Right-Angled Triangle

// Input: Rows = 5

// Output:

// *****
// ****
// ***
// **
// *
// ✨ Reinforces decreasing nested loop structure.

// let n = 5;
// for(let i=n; i>=1; i--){
//     let bag = '';
//     for(let j=1; j<=i;j++){
//         bag += "*"
//     }
//     console.log(bag)
// }




// 3. Print Pyramid Pattern

// Input: Rows = 5

// Output:

//     *
//    ***
//   *****
//  *******
// *********
// ✨ Teaches alignment using spaces and nested loops.

// let n =10;
// for(let i=1;i<=2*n-1;i=i+2){
//     let bag = "";
//     let space = n-(i+1)/2;

//     for(let j=1;j<=n+(i-1)/2;j++){
//         if(j<= space){
//             bag += " "
//         }
//         else{
//             bag += "*"
//         }
//     }
//     console.log(bag)
// }


// function pyd(n){
//   for(let i=1;i<=n;i++){
//     let store = "";
//     for(let j=1;j<=n-i;j++){
//       store += " ";
//     }
//     for(let k=1;k<=2*i-1;k++){
//       store +="*"
//     }
//     console.log(store)
//   }
// }
// pyd(5)





// 4. Print Inverted Pyramid Pattern

// Input: Rows = 5

// Output:

// *********
//  *******
//   *****
//    ***
//     *
// ✨ Teaches reverse space-star pattern alignment.
    //   let n = 5;
    //   for(let i=2*n-1; i>=1;i-=2){
    //     let bag = "";
    //   for(let j=1; j<=n+(i-1)/2;j++){
    //        if(j<=n-(i+1)/2){
    //         bag += " ";
    //        }
    //        else{
    //         bag +="*"
    //        }
    //   }
    //   console.log(bag)
    //   }






// 5. Print Hollow Square Pattern

// Input: Rows = 5

// Output:

// *****
// *   *
// *   *
// *   *
// *****
// ✨ Practices conditional printing within nested loops.

//   let n = 8;
//   for(let i=1;i<=n;i++){
//     let bag = "";
//     for(let j=1; j<=n;j++){
//         if(i===1 || i===n || j===1 || j===n){
//             bag +='*';
//         }
//         else{
//             bag +=" "
//         }    
//     } 
//     console.log(bag)
//   }
 

// 6. Print Hollow Pyramid Pattern

// Input: Rows = 5

// Output:

//     *
//    * *
//   *   *
//  *     *
// *********
// ✨ Combines conditionals and symmetrical logic in loops.

//   let n = 5;
//   for(let i=1;i<=2*n-1 ; i+=2){
//     let str = "";
//     let current = (i+1)/2;
//     for(let j=1;j<=n+(i-1)/2;j++){
//          if(j<=n-current || j>n-current+1 && j<n+current-1 && i!==2*n-1){
//             str += " "
//          }
//          else{
//             str +="*"
//          }
//     }
//     console.log(str)
//   }
  //////////////  second
// let n= 5;
// for(let i=1;i<=n;i++){
//     let spc ="";
//     for(let j=1;j<=n-i;j++){
//         spc += " ";
//     }
//     let str = "";
//     for(let k=1;k<=2*i-1;k++){
//         if(i===1 || i===n || k===1 || k===2*i-1){
//             str+= "*"
//         }
//         else{
//             str+=" "
//         }
//     }
//     console.log(spc + str)
// }




// 7. Print Alternating Binary Triangle

// Input: Rows = 5

// Output:

// 1
// 0 1
// 1 0 1
// 0 1 0 1
// 1 0 1 0 1
// ✨ Combines parity logic with nested loops.

// let n = 5;
// for(let i=1;i<=n;i++){
//     let bag = "";
//     for(let j=1;j<=i;j++){
//          bag += (i%2 ===1? j%2 : (j+1)%2)    
//         }
//         console.log(bag)
//     }
    
// let n = 5;

// for(let i=1; i<=n; i++){
//     let bag = "";
//     for(let j=1; j<=i; j++){
//         bag += (i + j+1) % 2;
//     }
//     console.log(bag);
// }
 





// 🏠 Homework / Practice Challenge
//1. Print Hollow Inverted Pyramid

// Input: Rows = 5

// Output:

// *********
//  *     *
//   *   *
//    * *
//     *
// ✨ Focuses on conditionally printing edges and spaces.

// let n = 5;
// for(let i=n;i>=1;i--){
//     let spc = "";
//     for(let j=0;j<n-i;j++){
//         spc += " ";
//     }
//     let str = "";
//     for(let k=2*i-1;k>=1; k--){
//         if(i===1 || i===n || k===1 || k===2*i-1){
//             str+= "*"
//         }
//         else{
//             str+=" "
//         }

//     }
//     console.log(spc + str)
// }



// 2. Print Butterfly Pattern

// Input: Rows = 5

// Output:

// *       *
// **     **
// ***   ***
// **** ****
// *********
// **** ****
// ***   ***
// **     **
// *       *
// ✨ Combines multiple sections with symmetry logic.

// let n = 5;
// for(let i=1; i<=2*n-1;i++){
//   let spc = '';
//   for(let j=2*n-2;j>=2;j=j-2){
//     spc +=" ";
//   }
//   let str ="";
//   for(let k=1;k<=2*n-1;k++){
//      str +="*"
//   }
//   console.log(str)
// }

// 3. Print Diamond Pattern

// Input: Rows = 3

// Output:

//     *
//    ***
//   *****
//    ***
//     *
// ✨ Combines upper and lower pyramid logic for symmetry.

// let n = 3;
// for(let i=1;i<=n;i++){
//   let spc = '';
//  // let sp = n-(i-1)/2
//   for(let j=1;j<=n-i;j++){
//         spc += " ";
//   }
//   let str = "";
//   for(let k=1;k<=2*n-1;k++){
//       if(i===)
//   }
//   console.log(spc + str)
// }



// 4. Print Hourglass Pattern

// Input: Rows = 5

// Output:

// *********
//  *******
//   *****
//    ***
//     *
//    ***
//   *****
//  *******
// *********
// ✨ Practices combining inverse loops and symmetrical shapes.

// let n = 10;

// for (let i = n; i >=1; i--) {
//     let str = "";

//     for (let k = 1; k <= 2*n - 1; k++) {
//         if (k >= n - i + 1 && k <= n + i - 1) {
//             str += "*";
//         } else {
//             str += " ";
//         }
//     }

//     console.log(str);
// }
// for (let i = 2; i <=n; i++) {
//     let str = "";

//     for (let k = 1; k <= 2*n - 1; k++) {
//         if (k >= n - i + 1 && k <= n + i - 1) {
//             str += "*";
//         } else {
//             str += " ";
//         }
//     }

//     console.log(str);
// }







// 5. Print Hollow Diamond Pattern

// Input: Rows = 3

// Output:

//     *
//    * *
//   *   *
//    * *
//     *
// ✨ Teaches combining upward and downward hollow pyramids.

// 6. Print Rhombus Pattern

// Input: Rows = 5

// Output:

//     *****
//    *****
//   *****
//  *****
// *****
// ✨ Practices offset alignment for uniform patterns.
 
   //let n = 5;
  // for(let i=1;i<=n;i++){
  //   let str = '';
  //   for(let j=1;j<=2*n-i;j++){
  //     if(j>=n-i+1 ){
  //       str += "*"
  //     }
  //     else{
  //       str +=" ";
  //     }
  //   }
  //   console.log(str)
  // }

  // let n = 5;
  // for(let i=1;i<=n;i++){
  //   let spc="";
  //   for(let j=n-i;j>=1;j--){
  //     spc+=" ";
  //   }
  //   let str = ""
  //   for(let k=1;k<=n;k++){
  //     str +="*"
  //   }
  //   console.log(spc + str)
  // }



// 7.
// Print Multiplication Table (Single and Upto N)

// Input 1: Number = 5

// Output:

// 5 x 1 = 5
// 5 x 2 = 10
// ...
// 5 x 10 = 50
// Input 2: Upto = 3

// Output:

// Table of 1
// 1 x 1 = 1
// ...
// Table of 3
// 3 x 10 = 30
// ✨ Practices simple and nested loops for repetitive operations.

// let n = 5;
// for(let i=1;i<=10;i++){
//   console.log(n+" x "+i+' = '+n*i)
// }


