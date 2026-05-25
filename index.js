//function expression
//1) Named function:

//check whether a number is a palindrome using a named function expression.
let checkPalindrome = function palindrome(num) {
    let original = num;
    let reversed = 0;

    while (num > 0) {
        let digit = num % 10;
        reversed = reversed * 10 + digit;
        num = Math.floor(num / 10);
    }

    if (original === reversed) {
        console.log(original + " is a Palindrome");
    } else {
        console.log(original + " is Not a Palindrome");
    }
};

checkPalindrome(141);
checkPalindrome(123);


// 2)Anonymous function expression:

//count how many times a character appears in a string.
//Input: "programming", "g"
let countCharacter = function(str, char) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      count++;
    }
  }
  return count;
};
console.log(countCharacter("programming", "g"));


// 3)Arrow Function expression:

//calculate the sum of all odd numbers in an array [1,2,3,4,5].

let sumOddNumbers = (arr) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      sum += arr[i];
    }
  }
  return sum;
};
console.log(sumOddNumbers([1, 2, 3, 4, 5]));