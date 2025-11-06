//Multiplication Table
let y = 5;
for (let i = 1; i <= 10; i++) {
  console.log(`${y} x ${i} = ${y * i}`);
}

//Factorial of a Number
let n = 4;
let fact = 2;
for (let i = 1; i <= n; i++) {
    fact *= i;
}
console.log(`Factorial of ${n} is ${fact}`);

//Sum of Natural Numbers
let n = 10;
let sum = 0;
for (let i = 1; i <= n; i++) {
  sum += i;
}
console.log(`Sum of first ${n} natural numbers is ${sum}`);

//Reverse a Number
let num = 665778;
let rev = 0;
while (num > 0) {
  let digit = num % 10;
  rev = rev * 10 + digit;
  num = Math.floor(num / 10);
}
console.log(`Reversed number is ${rev}`);

//Even Numbers
for (let i = 1; i <= 100; i++) {
    if (i % 2===0) {
        console.log(i);
    }
}

//Count Digits in a Number
let num = 987654;
let count = 0;
while (num > 0) {
  count++;
  num = Math.floor(num / 10);
}
console.log(`Number of digits: ${count}`);

//Fibonacci Series
let n = 10;
let a = 0, b = 1;
console.log(a);
console.log(b);
for (let i = 3; i <= n; i++) {
  let next = a + b;
  console.log(next);
  a = b;
  b = next;
}

//Sum of Digits
let num = 1234;
let sum = 0;
while (num > 0) {
  sum += num % 10;
  num = Math.floor(num / 10);
}
console.log(`${sum}`);

//Pattern Printing
let n = 5;
for (let i = 1; i <= n; i++) {
  let space = ' '.repeat(n - i);
  let stars = '* '.repeat(i);
  console.log(space + stars);
}

--------------------

//Odd Even
let num = 4;

if (num % 2 === 0) {
  console.log(`${num} is even`);
} else {
  console.log(`${num} is odd`);
}

//Marks calculator
let marks = 63;

if (marks >= 90 && marks <= 100) {
  console.log("A");
} else if (marks >= 80) {
  console.log("B");
} else if (marks >= 70) {
  console.log("C");
} else if (marks >= 60) {
  console.log("D");
} else {
  console.log("F");
}

//Maximum of Three Numbers
let a = 15, b = 25, c = 20;

if (a >= b && a >= c) {
  console.log(`${a} is the largest`);
} else if (b >= a && b >= c) {
  console.log(`${b} is the largest`);
} else {
  console.log(`${c} is the largest`);
}

//Positive Negative Zero
let num = 0;

if (num > 0) {
  console.log("Positive number");
} else if (num < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
}

//Eligible to Vote or Not
let age = 25;

if (age >= 18) {
  console.log("Can vote");
} else {
  console.log("Cannot vote");
}
