// ==================== CHAPTER 21 ====================

// q1
var firstName = prompt("Enter first name:") || "Muhammad";
var lastName = prompt("Enter last name:") || "Yousuf";
var fullName = firstName + " " + lastName;
console.log("Hello " + fullName);

// q2
var favMobile = prompt("Enter your favorite mobile phone model:");
console.log("My favorite phone is: " + favMobile);
console.log("Length of string: " + favMobile.length);

// q3
var wordPak = "Pakistani";
console.log("String: " + wordPak);
console.log("Index of 'n': " + wordPak.indexOf("n"));

// q4
var wordHello = "Hello World";
console.log("String: " + wordHello);
console.log("Last index of 'l': " + wordHello.lastIndexOf("l"));

// q5
console.log("String: " + wordPak);
console.log("Character at index 3: " + wordPak.charAt(3));

// q6
var fNameConcat = prompt("Enter first name:") || "Muhammad";
var lNameConcat = prompt("Enter last name:") || "Yousuf";
var fullConcat = fNameConcat.concat(" ", lNameConcat);
console.log("Hello " + fullConcat);

// q7
var cityHyd = "Hyderabad";
var cityIslam = cityHyd.replace("Hyder", "Islam");
console.log("City: " + cityHyd);
console.log("After replacement: " + cityIslam);

// q8
var msgAnd = "Ali and Sami are best friends. They play cricket and football together.";
var msgReplaced = msgAnd.replace(/and/g, "&");
console.log(msgReplaced);

// q9
var strNum = "472";
var convNum = Number(strNum);
console.log("Value: " + strNum);
console.log("Type: " + typeof strNum);
console.log("Value: " + convNum);
console.log("Type: " + typeof convNum);

// q10
var snackInput = prompt("Enter a word:");
console.log("User input: " + snackInput);
console.log("Upper case: " + snackInput.toUpperCase());

// q11
var titleInput = prompt("Enter text for title case:");
var titleCaseOut = titleInput.charAt(0).toUpperCase() + titleInput.slice(1).toLowerCase();
console.log("User input: " + titleInput);
console.log("Title case: " + titleCaseOut);

// q12
var numDot = 35.36;
var numStrNoDot = numDot.toString().replace(".", "");
console.log("Number: " + numDot);
console.log("Result: " + numStrNoDot);

// q13
var uNameCheck = prompt("Enter username:") || "Muhammad Yousuf";
var invalidChar = false;
for (var i = 0; i < uNameCheck.length; i++) {
  var code = uNameCheck.charCodeAt(i);
  if (code === 33 || code === 44 || code === 46 || code === 64) {
    invalidChar = true;
    break;
  }
}
if (invalidChar) {
  console.log("Please enter a valid username");
} else {
  console.log("Username saved: " + uNameCheck);
}

// q14
var bakeryList = ["cake", "apple pie", "cookie", "chips", "patties"];
var searchItem = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
var itemIndex = -1;
if (searchItem) {
  for (var i = 0; i < bakeryList.length; i++) {
    if (bakeryList[i].toLowerCase() === searchItem.toLowerCase()) {
      itemIndex = i;
      break;
    }
  }
}
if (itemIndex !== -1) {
  console.log(searchItem + " is available at index " + itemIndex + " in our bakery");
} else {
  console.log("We are sorry. " + searchItem + " is not available in our bakery");
}

// q15
var passInput = prompt("Enter your password:");
var hasLetter = false;
var hasNumber = false;
var startsWithNum = false;

if (passInput && passInput.length > 0) {
  var firstCode = passInput.charCodeAt(0);
  if (firstCode >= 48 && firstCode <= 57) {
    startsWithNum = true;
  }
  for (var i = 0; i < passInput.length; i++) {
    var c = passInput.charCodeAt(i);
    if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) {
      hasLetter = true;
    } else if (c >= 48 && c <= 57) {
      hasNumber = true;
    }
  }
}

if (!passInput || passInput.length < 6 || startsWithNum || !hasLetter || !hasNumber) {
  console.log("Please enter a valid password");
} else {
  console.log("Valid password");
}

// q16
var university = "University of Karachi";
var uniChars = university.split("");
for (var i = 0; i < uniChars.length; i++) {
  console.log(uniChars[i]);
}

// q17
var lastCharInput = prompt("Enter any text:") || "Muhammad Yousuf";
console.log("User input: " + lastCharInput);
console.log("Last character of input: " + lastCharInput.charAt(lastCharInput.length - 1));

// q18
var sentenceThe = "The quick brown fox jumps over the lazy dog";
var wordsArr = sentenceThe.toLowerCase().split(" ");
var theCount = 0;
for (var i = 0; i < wordsArr.length; i++) {
  if (wordsArr[i] === "the") {
    theCount++;
  }
}
console.log("Text: " + sentenceThe);
console.log("There are " + theCount + " occurrence(s) of word 'the'");


// ==================== CHAPTER 22 ====================

// string length and slice practice
var sample22 = "Muhammad Yousuf";
console.log(sample22.length);
console.log(sample22.slice(0, 8));


// ==================== CHAPTER 23 ====================

// indexOf and lastIndexOf practice
var sample23 = "Karachi";
console.log(sample23.indexOf("a"));
console.log(sample23.lastIndexOf("a"));


// ==================== CHAPTER 24 ====================

// charAt practice
var sample24 = "JavaScript";
console.log(sample24.charAt(4));


// ==================== CHAPTER 25 ====================

// replace practice
var sample25 = "Hello World";
console.log(sample25.replace("World", "JS"));


// ==================== CHAPTER 26 ====================

// q1
var posFloat = Number(prompt("Enter a positive number:")) || 3.45214;
console.log("number: " + posFloat);
console.log("round off value: " + Math.round(posFloat));
console.log("floor value: " + Math.floor(posFloat));
console.log("ceil value: " + Math.ceil(posFloat));

// q2
var negFloat = Number(prompt("Enter a negative floating point number:")) || -2.673;
console.log("number: " + negFloat);
console.log("round off value: " + Math.round(negFloat));
console.log("floor value: " + Math.floor(negFloat));
console.log("ceil value: " + Math.ceil(negFloat));

// q3
var absValNum = -4;
console.log("The absolute value of " + absValNum + " is " + Math.abs(absValNum));

// q4
var diceVal = Math.floor(Math.random() * 6) + 1;
console.log("random dice value: " + diceVal);

// q5
var coinNum = Math.floor(Math.random() * 2) + 1;
var coinSide = coinNum === 1 ? "Heads" : "Tails";
console.log(coinNum);
console.log("random coin value: " + coinSide);

// q6
var rand100 = Math.floor(Math.random() * 100) + 1;
console.log("random number between 1 and 100: " + rand100);

// q7
var weightInput = prompt("Enter your weight in kilograms:") || "50kgs";
var parsedWeight = parseFloat(weightInput);
console.log("The weight of user is " + parsedWeight + " kilograms");

// q8
var secretRand = Math.floor(Math.random() * 10) + 1;
var userGuessNum = Number(prompt("Enter a number between 1 and 10:"));
if (userGuessNum === secretRand) {
  console.log("Congratulations! You guessed the right number");
} else {
  console.log("Try again!");
}


// ==================== CHAPTER 27 ====================

// Math.random dice check
var dice27 = Math.floor(Math.random() * 6) + 1;
console.log(dice27);


// ==================== CHAPTER 28 ====================

// parseInt and parseFloat check
console.log(parseInt("22"));
console.log(parseFloat("22.5kg"));


// ==================== CHAPTER 29 ====================

// string to number and number to string check
var n29 = 22;
console.log(n29.toString());
console.log(Number("22"));


// ==================== CHAPTER 30 ====================

// toFixed check
var price30 = 49.9876;
console.log(price30.toFixed(2));


// ==================== CHAPTER 31 ====================

// q1
var nowDate = new Date();
console.log(nowDate);

// q2
var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
console.log("Current month: " + monthNames[nowDate.getMonth()]);

// q3
var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
console.log("Today is " + dayNames[nowDate.getDay()]);

// q4
var currentDay = nowDate.getDay();
if (currentDay === 0 || currentDay === 6) {
  console.log("It's Fun day");
}

// q5
var dateOfMonth = nowDate.getDate();
if (dateOfMonth < 16) {
  console.log("First fifteen days of the month");
} else {
  console.log("Last days of the month");
}

// q6
var msSince1970 = nowDate.getTime();
minsSince1970 = msSince1970 / (1000 * 60);
console.log("Current Date: " + nowDate);
console.log("Elapsed milliseconds since January 1, 1970: " + msSince1970);
console.log("Elapsed minutes since January 1, 1970: " + minsSince1970);

// q7
var currHour = nowDate.getHours();
if (currHour < 12) {
  console.log("Its AM");
} else {
  console.log("Its PM");
}

// q8
var laterDate = new Date(2020, 11, 31);
console.log("Later date: " + laterDate);

// q9
var ramadanStart = new Date(2015, 5, 18);
var diffRamadanMs = nowDate.getTime() - ramadanStart.getTime();
var daysPassedRamadan = Math.floor(diffRamadanMs / (1000 * 60 * 60 * 24));
console.log(daysPassedRamadan + " days have passed since 1st Ramadan, 2015");

// q10
var start2015 = new Date(2015, 0, 1);
var secsPassed2015 = Math.floor((nowDate.getTime() - start2015.getTime()) / 1000);
console.log("On reference date " + nowDate + ", " + secsPassed2015 + " seconds had passed since beginning of 2015");

// q11
var hourResetDate = new Date();
var hrNow = hourResetDate.getHours();
hourResetDate.setHours(hrNow + 1);
console.log("current date: " + nowDate);
console.log("1 hour ahead, it is " + hourResetDate);

// q12
var hundredYrsBack = new Date();
hundredYrsBack.setFullYear(hundredYrsBack.getFullYear() - 100);
console.log("current date: " + nowDate);
console.log("100 years back, it was " + hundredYrsBack);

// q13
var userAgeInput = Number(prompt("Enter your age:")) || 22;
var calcBirthYear = nowDate.getFullYear() - userAgeInput;
console.log("Your age is " + userAgeInput);
console.log("Your birth year is " + calcBirthYear);

// q14
var custName = "Muhammad Yousuf";
var billMonth = monthNames[nowDate.getMonth()];
var unitsUsed = 410;
var unitCharge = 16;
var netAmount = Number((unitsUsed * unitCharge).toFixed(2));
var lateSurcharge = 350.00;
var grossAmount = Number((netAmount + lateSurcharge).toFixed(2));
console.log("K-Electric Bill");
console.log("Customer Name: " + custName);
console.log("Month: " + billMonth);
console.log("Number of units: " + unitsUsed);
console.log("Charges per unit: " + unitCharge);
console.log("Net Amount Payable (within Due Date): " + netAmount.toFixed(2));
console.log("Late payment surcharge: " + lateSurcharge.toFixed(2));
console.log("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2));


// ==================== CHAPTER 32 ====================

// getFullYear and getMonth check
var d32 = new Date();
console.log(d32.getFullYear());
console.log(d32.getMonth() + 1);


// ==================== CHAPTER 33 ====================

// getHours and getMinutes check
var d33 = new Date();
console.log(d33.getHours(), d33.getMinutes());


// ==================== CHAPTER 34 ====================

// setFullYear check
var d34 = new Date();
d34.setFullYear(2024);
console.log(d34.getFullYear());


// ==================== CHAPTER 35 ====================

// q1
function showCurrentDateTime() {
  console.log(new Date());
}
showCurrentDateTime();

// q2
function greetUserFull(first, last) {
  console.log("Hello " + first + " " + last);
}
greetUserFull("Muhammad", "Yousuf");

// q3
function addTwoNums() {
  var n1 = Number(prompt("Enter first number:")) || 0;
  var n2 = Number(prompt("Enter second number:")) || 0;
  return n1 + n2;
}
console.log(addTwoNums());

// q4
function calcOperation(numA, numB, oper) {
  if (oper === "+") return numA + numB;
  if (oper === "-") return numA - numB;
  if (oper === "*") return numA * numB;
  if (oper === "/") return numA / numB;
  return 0;
}
console.log(calcOperation(10, 5, "+"));

// q5
function squareNum(x) {
  return x * x;
}
console.log(squareNum(6));

// q6
function factorialNum(n) {
  var fact = 1;
  for (var i = 1; i <= n; i++) {
    fact = fact * i;
  }
  return fact;
}
console.log(factorialNum(5));

// q7
function showCounting(startN, endN) {
  for (var i = startN; i <= endN; i++) {
    console.log(i);
  }
}
showCounting(1, 5);

// q8
function calculateHypotenuse(baseVal, perpVal) {
  function calculateSquare(num) {
    return num * num;
  }
  var hypSq = calculateSquare(baseVal) + calculateSquare(perpVal);
  return Math.sqrt(hypSq);
}
console.log(calculateHypotenuse(3, 4));

// q9
function calcAreaRect(w, h) {
  return w * h;
}
console.log(calcAreaRect(5, 10));
var rectW = 7;
var rectH = 4;
console.log(calcAreaRect(rectW, rectH));

// q10
function isPalindrome(str) {
  var clean = str.toLowerCase();
  var rev = clean.split("").reverse().join("");
  return clean === rev;
}
console.log(isPalindrome("madam"));

// q11
function capitalizeWords(str) {
  var parts = str.split(" ");
  for (var i = 0; i < parts.length; i++) {
    parts[i] = parts[i].charAt(0).toUpperCase() + parts[i].slice(1);
  }
  return parts.join(" ");
}
console.log(capitalizeWords("the quick brown fox"));

// q12
function findLongestWord(str) {
  var words = str.split(" ");
  var longest = words[0];
  for (var i = 1; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}
console.log(findLongestWord("Web Development Tutorial"));

// q13
function countLetter(str, letter) {
  var count = 0;
  for (var i = 0; i < str.length; i++) {
    if (str[i] === letter) {
      count++;
    }
  }
  return count;
}
console.log(countLetter("JSResourceS.com", "o"));

// q14
function calcCircumference(rad) {
  var circ = 2 * 3.142 * rad;
  console.log("The circumference is " + circ);
}
function calcArea(rad) {
  var aCircle = 3.142 * rad * rad;
  console.log("The area is " + aCircle);
}
calcCircumference(10);
calcArea(10);


// ==================== CHAPTER 36 ====================

// function return value check
function doubleValue(val) {
  return val * 2;
}
console.log(doubleValue(11));


// ==================== CHAPTER 37 ====================

// function parameter check
function printGreeting(user) {
  console.log("Welcome " + user);
}
printGreeting("yousufkhatri444@gmail.com");


// ==================== CHAPTER 38 ====================

// q1
function power(a, b) {
  var ans = 1;
  for (var i = 1; i <= b; i++) {
    ans = ans * a;
  }
  return ans;
}
console.log(power(2, 4));

// q2
function checkLeapYear(yr) {
  if ((yr % 4 === 0 && yr % 100 !== 0) || yr % 400 === 0) {
    console.log(yr + " is a leap year");
  } else {
    console.log(yr + " is not a leap year");
  }
}
checkLeapYear(2020);

// q3
function calcSemiPerimeter(a, b, c) {
  return (a + b + c) / 2;
}
function calcTriangleArea(a, b, c) {
  var s = calcSemiPerimeter(a, b, c);
  return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}
console.log(calcTriangleArea(3, 4, 5));

// q4
function calcAvg(m1, m2, m3) {
  return (m1 + m2 + m3) / 3;
}
function calcPct(m1, m2, m3) {
  return ((m1 + m2 + m3) / 300) * 100;
}
function mainFunction(m1, m2, m3) {
  console.log("Average: " + calcAvg(m1, m2, m3));
  console.log("Percentage: " + calcPct(m1, m2, m3) + "%");
}
mainFunction(80, 75, 90);

// q5
function customIndexOf(str, ch) {
  for (var i = 0; i < str.length; i++) {
    if (str[i] === ch) {
      return i;
    }
  }
  return -1;
}
console.log(customIndexOf("Karachi", "c"));

// q6
function removeVowels(sentence) {
  var res = "";
  for (var i = 0; i < sentence.length; i++) {
    var ch = sentence[i].toLowerCase();
    if (ch !== "a" && ch !== "e" && ch !== "i" && ch !== "o" && ch !== "u") {
      res += sentence[i];
    }
  }
  return res;
}
console.log(removeVowels("Hello world"));

// q7
function countSuccessiveVowels(text) {
  var count = 0;
  var lowerText = text.toLowerCase();
  for (var i = 0; i < lowerText.length - 1; i++) {
    var pair = lowerText[i] + lowerText[i + 1];
    switch (pair) {
      case "aa": case "ae": case "ai": case "ao": case "au":
      case "ea": case "ee": case "ei": case "eo": case "eu":
      case "ia": case "ie": case "ii": case "io": case "iu":
      case "oa": case "oe": case "oi": case "oo": case "ou":
      case "ua": case "ue": case "ui": case "uo": case "uu":
        count++;
        break;
    }
  }
  return count;
}
console.log(countSuccessiveVowels("Pleases read this application and give me gratuity"));

// q8
var distKm = Number(prompt("Enter distance between two cities in km:")) || 100;
function toMeters(km) {
  console.log("Meters: " + (km * 1000));
}
function toFeet(km) {
  console.log("Feet: " + (km * 3280.84));
}
function toInches(km) {
  console.log("Inches: " + (km * 39370.1));
}
function toCentimeters(km) {
  console.log("Centimeters: " + (km * 100000));
}
toMeters(distKm);
toFeet(distKm);
toInches(distKm);
toCentimeters(distKm);

// q9
var hoursWorked = Number(prompt("Enter total hours worked:")) || 45;
var overtimePay = 0;
if (hoursWorked > 40) {
  overtimePay = (hoursWorked - 40) * 12;
}
console.log("Overtime pay: Rs. " + overtimePay);

// q10
var withdrawAmt = Number(prompt("Enter amount to withdraw!!")) || 470;
var hundreds = Math.floor(withdrawAmt / 100);
var remAfter100 = withdrawAmt % 100;
var fifties = Math.floor(remAfter100 / 50);
var remAfter50 = remAfter100 % 50;
var tens = Math.floor(remAfter50 / 10);
console.log("you will have " + hundreds + " hundred notes " + fifties + " fifty notes " + tens + " ten notes.");


// ==================== CHAPTER 39 ====================

// switch statement check
var dayNum39 = 2;
switch (dayNum39) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  default:
    console.log("Other day");
}


// ==================== CHAPTER 40 ====================

// switch with default check
var grade40 = "A";
switch (grade40) {
  case "A":
    console.log("Good");
    break;
  case "B":
    console.log("Fair");
    break;
  default:
    console.log("Keep trying");
}
