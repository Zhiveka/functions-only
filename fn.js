// Write a fucntion that returns a square of a number passed as parameter/Сделайте функцию, которая возвращает квадрат числа. Число передается параметром

function square(num) {
    return num * num;
}

console.log("Task 1: Square of 5 is", square(12));


// Create a function sum that takes two numbers and returns their sum. Display the result of calling the function with arguments 3 and 7.

function sum (num) {
    return num + num;
}
console.log ("task 2: Sum of 3 then 7 is", sum(3));

 //Write a function that takes a number and return True if it is Even, and False if it is odd
 console.log("Task 3: Return True, if even, False, if odd-with number parameter");
    function isEvenNumber(num) {
    console.log("Number passed:", num);
    return num % 2 === 0;
  }
  
  console.log("4 is even:", isEvenNumber(4)); // should print: true
  console.log("7 is odd", isEvenNumber(7)); // should return: false
  
  //Another way with object parameter
  console.log("Task 3: Return True, if even, False, if odd- with object");
  function isEvenFromObject({num}) {
    return num % 2 === 0;
  }
  console.log(isEvenFromObject({num: 4}));//True
  console.log(isEvenFromObject({num: 7}));// False

// Return the maximum of two numbers.

console.log("Task 4: Return the maximum of two numbers");

function max(a, b) {
  return a > b ? a : b;
}

console.log("Max of 4 and 7:", max(4, 7));    // → 7
console.log("Max of 10 and 3:", max(10, 3));  // → 10

// Return the minimum of two numbers
console.log("Task 5: Return the minimum of two numbers");

function min(c ,e) {
    return c < e ? c : e;
}

console.log({c: 9, e:12});

//Task 6: Write a function that takes two numbers and returns the larger one.
function max({ a, b }) {
    return a > b ? a : b;
  }
  
  console.log(max({ a: 5, b: 9 })); // → 9

//Task 7: Write a function that takes a number and returns true if it is divisible by 3, and false otherwise.

function isDivisibleBy3(num) {
    return num % 3 === 0;
  }
  
  console.log("9 divisible by 3:", isDivisibleBy3(9)); // → true
  console.log("10 divisible by 3:", isDivisibleBy3(10)); // → false
  
  //Task 8: Write a function that takes two numbers and returns the greater one.
  function max(a, b) {
    return a > b ? a : b;
  }
  console.log("Max of 3 and 7 is", max(3, 7));  // 7
  console.log("Max of 10 and 4 is", max(10, 4)); // 10

//Task 9: Write a function that takes a string and returns true if it is empty "", and false if it is otherwise

function isEmpty(str) {
    return str === "";
  }
  
  console.log("Is '' empty?", isEmpty(""));        // true
  console.log("Is 'hello' empty?", isEmpty("hello"));  // false
  

//Write a function that takes a number and returns true if it’s positive (greater than 0), and false otherwise.

function ifPositive(num) {
    return num > 0;
}
  //Write a function that checks if a number is divisible by 3.
//If it is, return true

//If it’s not, return false
//But don’t use direct return num % 3 === 0; — instead, use if...else.

 function isDivisibleBy3 (num) {
    if (num % 3 === 0) {
        return true;
    }
       else {
        return false;
       }
    }
    isDivisibleBy3(9);   // → true
    isDivisibleBy3(10);  // → false

//Write a function absolute(num) that takes a number and returns its absolute value (i.e. the number without its sign).

function absolute (num) {
    if (num < 0) {
        return num * -1;
    } else {
        return num;
    }
}

function absolute(num) {
    return num < 0 ? -num : num;
}

console.log(absolute(5));    // 5
console.log(absolute(-8));   // 8
console.log(absolute(0));    // 0 

//Write a function that takes a number and returns true if it is divisible by both 3 and 5. Otherwise, return false.
console.log ("Task 10 _when divisible by 3 and 5")
function isMultipleOf3And5 (num) {
    return num % 3 === 0 && num % 5 === 0;
}

console.log("15",isMultipleOf3And5(15)); // true
console.log("-8", isMultipleOf3And5(9));  // false
console.log("0",isMultipleOf3And5(10)); // false
console.log("30",isMultipleOf3And5(30)); // true

//Task 11: Write a function that takes a number and returns true if it is a positive even number, otherwise false.

console.log ("Task 11 _Function that returns True if it is a positive and false if it is negative");

function isPositiveEven(num) {
    return num % 2 === 0 && num > 0;
}

console.log(isPositiveEven(4));  // true
console.log(isPositiveEven(2));  // true
console.log(isPositiveEven(-4)); // false
console.log(isPositiveEven(3));  // false


//function add(a, b) { /* returns a + b */ } function multiply(a, b) { /* returns a * b */ }

 function add(a,b) {
    return a+b;
}

function multiply (a, b) {
    return a*b;
}

const resultOfMultiplication = multiply (36325,9824);
console.log("Final result", add(777, resultOfMultiplication));