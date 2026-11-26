
// 1. Multiply three numbers
function multiply(num1, num2, num3) {
    return num1 * num2 * num3;
}

console.log(multiply(2, 3, 4));


// 2. Convert minutes to seconds
const convertToSeconds = function(minutes) {
    return minutes * 60;
};

console.log(convertToSeconds(5));


// 3. Fahrenheit to Celsius
function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

console.log(fahrenheitToCelsius(68));


// 4. Reverse a string
function reverseString(word) {
    return word.split("").reverse().join("");
}

console.log(reverseString("Javascript"));


// 5. Count vowels in a string
function countVowels(sentence) {
    let count = 0;
    const vowels = "aeiou";

    for (let letter of sentence.toLowerCase()) {
        if (vowels.includes(letter)) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("Javascript"));


// 6. Check if a number is prime
function isPrime(number) {
    if (number <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}

// Test isPrime with 4 different numbers
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false
console.log(isPrime(13)); // true
console.log(isPrime(15)); // false
