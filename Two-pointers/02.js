// Problema 2 — Valid Palindrome
// Descripción

// Se te da un string s.

// Debes determinar si es un palíndromo, considerando solo caracteres alfanuméricos e ignorando mayúsculas y minúsculas.

// Un palíndromo es una cadena que se lee igual de izquierda a derecha que de derecha a izquierda.

// Ejemplo 1
// Input:
// s = "A man, a plan, a canal: Panama"
// Output:
// true
// Explicación:
// "amanaplanacanalpanama" → es igual al revés

// Ejemplo 2
// Input:
// s = "race a car"
// Output:
// false

// Ejemplo 3
// Input:
// s = " "
// Output:
// true
// Explicación:
// string vacío → se considera palíndromo

// Restricciones:
// 1 ≤ s.length ≤ 2 * 10^5
// s contiene caracteres ASCII

function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    // ignorar caracteres no alfanuméricos
    while (left < right && !isAlphaNumeric(s[left])) {
      left++;
    }

    while (left < right && !isAlphaNumeric(s[right])) {
      right--;
    }

    // comparar ignorando mayúsculas
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

function isAlphaNumeric(char) {
  return /^[a-z0-9]$/i.test(char);
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));
console.log(isPalindrome("race a car"));
console.log(isPalindrome(" "));
console.log(isPalindrome("12321"));
