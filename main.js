// String Manipulation Functions

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}


console.log(reverseString("hello")); // "olleh"


//  Array Functions

function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

// اختبار
console.log(findMax([2, 5, 1, 9])); // 9



// Mathematical Functions
function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// اختبار
console.log(factorial(5)); // 120

