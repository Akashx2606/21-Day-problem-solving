// 1️⃣ Reverse a String (Manual Method Only)
// Input: "javascript"
// Output: "tpircsavaj" ✨ Use a loop — no .reverse().

//   let str = "javascript";
//   let nstr = "";
//   for(let i=str.length-1;i>=0;i--){
//       nstr += str[i]

//   }
//   console.log(nstr)


// 2️⃣ Check if a String is a Palindrome
// Input: "racecar"
// Output: Palindrome ✨ Compare characters from both ends using two-pointer logic.

//  let str = 'racecar';
// let first = 0;
// let last = str.length-1
// while(first<last){
//     if(str[first] !== str[last]){
//     console.log("not palindrome")
//     return;   
// }
// first++;
// last--
// }
// console.log("palindrome")



 

// 3️⃣ Count Frequency of Each Character
// Input: "banana"
// Output: { b:1, a:3, n:2 } ✨ Teaches hash maps / JS objects + iteration.

// function countFrequency(str){
//    const freq ={};
//    for(let i=0;i<str.length;i++){
//     let ch =str[i]
//     freq[ch] = (freq[ch] || 0) + 1;
//    }
//    return freq
// }
// console.log(countFrequency("banana"))



// function countFrequency(str){
//    const freq ={};
//    for(let i=0;i<str.length;i++){
//     let ch =str[i]
//     if(freq[ch]){
//         freq[ch]++
//     }
//     else{
//         freq[ch] = 1
//     }
//    }
//    return freq
// }
// console.log(countFrequency("banana"))


// 4️⃣ Find the Most Frequent Character in a String
// Input: "success"
// Output: Most frequent: s (3 times) ✨ Builds on frequency map — find maximum occurrence.
//   function mostFrequency(str){
//     const freq = {}
//     let count =0;
//     let maxchar = "";
//     for(let i=0;i<str.length;i++){
//        let ch = str[i]
//        if(freq[ch]){
//         freq[ch]++
//        }
//        else{
//         freq[ch]=1
//        }
//        if(freq[ch]>count){
//         count =freq[ch];
//         maxchar = ch

//        }
          
//     }
//     console.log(count)
//     return maxchar
    
//   }
//   console.log(mostFrequency("success"))
  

  

// 5️⃣ Check if Two Strings Are Anagrams (Without Sorting)
// Input: "listen", "silent"
// Output: Anagram ✨ Use character frequency comparison — no .sort().

// function anagram(str1, str2){
//     if(str1.length !== str2.length) return false;
//     const freq = {}
    
//     for(let i=0;i<str1.length;i++){
//          let ch = str1[i]
//          if(freq[ch]){
//             freq[ch]++;
//          }
//          else{
//             freq[ch] = 1
//          }
//     }
//     for(let i=0;i<str2.length;i++){
//         let char = str2[i]
//         if(!freq[char]){
//             return false
//         }
//         freq[char]--;
       
//     }
//     return true
    


// }
// console.log(anagram("listen" , "silent"))


// 6️⃣ Find the First Non-Repeating Character
// Input: "aabbcddeff"
// Output: c ✨ Requires 2-pass algorithm: first count → then find first unique.


// function firstNonRepeating(str){
//     let freq = {};
//     for(let i=0;i<str.length;i++){
//         let ch = str[i];
//         if(freq[ch]){
//             freq[ch]++
//         }
//         else{
//             freq[ch] = 1;
//         }    
//     }
//     for(let i=0;i<str.length;i++){
//         let ch = str[i];
//         if(freq[ch]===1){
//             console.log(ch)
//         }   
//     }    
// }
// firstNonRepeating("aabbccxdddffee")


// 🏠 Homework Questions (7 Challenging Problems)

// 1️⃣ Remove All Duplicate Characters (Keep First Occurrence)
// Input: "programming"
// Output: "progamin" ✨ Use a visited set + build new string.


// function removeduplicate(str){
//     let fact = {}
//     let result = "";
//     for(let i=0;i<str.length;i++){
//         let char = str[i]
//         if(!fact[char]){
//             fact[char] = true;
//             result +=char
//         }
//     }
//     return result
// }
// console.log(removeduplicate("programming"))










