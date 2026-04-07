// Problema 4 — Remove Duplicates from Sorted Array
// Descripción

// Se te da un array de enteros nums ordenado en orden ascendente.

// Debes eliminar los duplicados en el mismo array de forma que cada elemento único aparezca solo una vez.

// El orden relativo de los elementos debe mantenerse.

// Debes hacerlo in-place, es decir, sin usar memoria extra significativa.

// La función debe devolver: la cantidad de elementos únicos

// Ejemplo 1:
// Input: nums = [1,1,2]
// Output: 2
// El array después del proceso: [1,2,_]
// Los valores después del índice k no importan.

// Ejemplo 2:
// Input: nums = [0,0,1,1,1,2,2,3,3,4]
// Output: 5
// Array modificado: [0,1,2,3,4,_,_,_,_,_]

// Restricciones:
// 1 ≤ nums.length ≤ 30000
// -100 ≤ nums[i] ≤ 100
// nums está ordenado

function removeDuplicates(arr) {
  let slow = 0;

  for (let fast = 1; fast < arr.length; fast++) {
    if (arr[fast] !== arr[slow]) {
      slow++;
      arr[slow] = arr[fast];
    }
  }

  return slow + 1;
}

console.log(removeDuplicates([1, 1, 2]));
console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));
