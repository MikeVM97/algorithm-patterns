// Problema 1 — Two Sum II (Array Ordenado)
// Descripción

// Se te da un array de enteros ordenado en orden ascendente llamado numbers y un entero target.

// Debes encontrar dos números distintos dentro del array cuya suma sea exactamente igual a target.

// Debes devolver los índices de esos dos números.

// Condiciones
// El array está ordenado
// Cada input tiene exactamente una solución
// No puedes usar el mismo elemento dos veces
// Debes usar solo memoria constante extra

// Ejemplo 1
// Input: numbers = [2,7,11,15], target = 9
// Output: [0,1]
// Explicación: El número en el índice 0 es 2 y el número en el índice 1 es 7. Su suma es 9. Por lo tanto, devolvemos [0, 1].

// Ejemplo 2
// Input:
// numbers = [1,2,3,4,6]
// target = 6

// Restricciones
// 2 ≤ numbers.length ≤ 10⁴
// -1000 ≤ numbers[i] ≤ 1000
// numbers está ordenado

function twoSum(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      return [left, right];
    }

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
}

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([1, 2, 3, 4, 5, 6], 6));
console.log(twoSum([-2, 7, 11, 15], 9));
