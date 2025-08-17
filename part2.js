// Q1:
/* Task | Please refer to two example above and write your first JS function.
mission 1: use keyword function to define your function, function name should be helloWorld(don't forget the () and {})
mission 2: use keyword var (or let or const) to define a variable str, value of str should be a string: "Hello World!"(don't forget the =).
mission 3: type the console.log() in the next line (don't forget to put the str in the parentheses). */

function helloWorld () {
  let str = "Hello World!"
  console.log(str);
};

// This was a simple problem, but it helped me understand the basics.


//Q2:
/* Task | I've written five function equal1,equal2,equal3,equal4,equal5, 
defines six global variables v1 v2 v3 v4 v5 v6, 
every function has two local variables a,b, 
please set the appropriate value for the two variables(select from v1--v6), making these function return value equal to 100. 
The function equal1 is completed, please refer to this example to complete the following functions. */

let v1 = 50,
    v2 = 100,
    v3 = 150,
    v4 = 200,
    v5 = 2,
    v6 = 250;

function equal1(){
  let a = v1,   
      b = v1;   
  return a + b;
}

//Please refer to the example above to complete the following functions
function equal2(){
  let a =  v3, //set number value to a
      b =  v1; //set number value to b
  return a - b;
}

function equal3(){
  let a =  v1, //set number value to a
      b =  v5; //set number value to b
  return a * b;
}

function equal4(){
  let a =  v4, //set number value to a
      b =  v5; //set number value to b
  return a / b;
}

function equal5(){
  let a =  v6, //set number value to a
      b =  v3; //set number value to b
  return a % b;
}

// This was a simple problem, but it helped me understand the mathematical operators that are used.

//Q3:
/* Task | misson 1: I've create three function, and defined some global variables, please select some variables that can make up the name of the function, and return them(Please note the uppercase and lowercase letters are different).
When you have finished the work, click "Run Tests" to see if your code is working properly.
misson 2: After misson 1 finished. you should click "Attempt" to see my three questions, and write the answer in function answer1, answer2,answer3 */

var a1="A",a2="a",b1="B",b2="b",c1="C",c2="c",d1="D",d2="d",e1="E",e2="e",n1="N",n2="n"
function Dad(){
  //select some variable to combine "Dad"
  return d1+a2+d2;
}
function Bee(){
  //select some variable to combine "Bee"
  return b1+e2+e2;
}
function banana(){
  //select some variable to combine "banana"
  return b2+a2+n2+a2+n2+a2;
}

//answer some questions if you finished works above
function answer1(){
  //the answer should be "yes" or "no"
  return "no";
}
function answer2(){
  //the answer should be "yes" or "no"
  return "no";
}
function answer3(){
  //the answer should be "yes" or "no"
  return "yes";
}

// This was a simple problem, but it helped me understand concatenating strings.


//Q4:
/* Task | I've written five functions. Each function receives a parameter arr which is an array. Complete the functions using arr inside the function bodies.

    1. getLength(arr)    should return length of arr
    2. getFirst(arr)     should return the first element of arr
    3. getLast(arr)      should return the last element of arr
    4. pushElement(arr)  should push an element to arr, and then return arr
    5. popElement(arr)   should pop an element from arr, and then return arr */

function getLength(arr){
  //return length of arr
  return arr.length;
}
function getFirst(arr){
  //return the first element of arr
  return arr[0];
}
function getLast(arr){
  //return the last element of arr
  return arr[arr.length-1]
}
function pushElement(arr){
  var el=1;
  //push el to arr
  arr.push(el)
  return arr
}
function popElement(arr){
  //pop an element from arr
  arr.pop()
  return arr;
}

// This was a simple problem, but it helped me understand different ways to work with arrays.

//Q5:
/* Task | Give you a function animal, accept 1 parameter:obj like this:
{name:"dog",legs:4,color:"white"}

and return a string like this:
"This white dog has 4 legs." */

function animal(obj){
  return ("This " + obj.color + " " + obj.name + " has " + obj.legs + " legs.");

}

// This was a simple problem, however I got stuck on it for a while because I thought I had to define the object attributes.

//Q6:
/* Task | A pangram is a sentence that contains every single letter of the alphabet at least once. 
For example, the sentence "The quick brown fox jumps over the lazy dog" is a pangram, because it uses the letters A-Z at least once (case is irrelevant).
Given a string, detect whether or not it is a pangram. Return True if it is, False if not. Ignore numbers and punctuation. */

function isPangram(string){
  //...
   let pangram = string.toLowerCase();
    let letters = "abcdefghijklmnopqrstuvwxyz";
    for (let i = 0; i < 26; i++)
        if (pangram.indexOf(letters.charAt(i)) == -1)
            return false;
    return true;
}

// This was a challenging problem for me, but I remembered the problems we did prior and took a similar approach.

//Q7:
/* Task | Create a function that returns the sum of the two lowest positive numbers given an array of minimum 4 positive integers. 
No floats or non-positive integers will be passed.
For example, when an array is passed like [19, 5, 42, 2, 77], the output should be 7. */

function sumTwoSmallestNumbers(numbers) {  
  // Code here
  numbers.sort((a, b) => a - b);  
  return numbers[0] + numbers[1]  
}

// This was a fair problem, it required me to think about what I learned in learn JS and apply it here.

//Q8:
/* Task | Write a function, persistence, that takes in a positive parameter num and returns its multiplicative persistence, which is the number of times you must multiply the digits in num until you reach a single digit.
For example (Input --> Output):
39 --> 3 (because 3*9 = 27, 2*7 = 14, 1*4 = 4 and 4 has only one digit, there are 3 multiplications)
999 --> 4 (because 9*9*9 = 729, 7*2*9 = 126, 1*2*6 = 12, and finally 1*2 = 2, there are 4 multiplications)
4 --> 0 (because 4 is already a one-digit number, there is no multiplication) */

function persistence(num) {
   //code me
  let count = 0;
  while (num.length > 1) {
     times++;
     num = num.split('').map(Number).reduce((a, b) => a * b).toString();
   }
  return count;
};

// This was a challenging problem for me, but I am starting to get more comfortable with strings. I still need to work on this a lot more.
